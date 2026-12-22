import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const SNAPSHOT_PATH = path.join(__dirname, '..', 'data', 'snapshot.json');

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '127.0.0.1';

const GTA_URL = 'https://www.goldtraders.or.th/';
const GTA_CLASSIC_URL = 'https://classic.goldtraders.or.th/';
const GTA_HSH_URL = 'https://apicheckpricev3.huasengheng.com/api/Values/GetPrice/';
const GTA_CHNWT_URL = 'https://api.chnwt.dev/thai-gold-api/latest';
const THAIGOLD_FEED_URL = 'https://www.thaigold.info/RealTimeDataV2/gtdata_.txt';
const GOLD_API_URL = 'https://api.gold-api.com/price/XAU';
const ECB_FX_URL = 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml';
const ECB_DOCS_URL =
  'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html';

const TROY_OZ_GRAMS = 31.1034768;
const BAHT_WEIGHT_GRAMS = 15.244;
const PURITY_965 = 0.965;
const CACHE_TTL_MS = 10_000;
const SPOT_FRESH_MS = 30 * 60 * 1000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

let cache = null;
let cacheAt = 0;
let inFlight = null;

function bangkokDay(value) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Bangkok',
    dateStyle: 'short',
  }).format(new Date(value));
}

function formatBangkokTime(value) {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Bangkok',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

function formatPrice(value) {
  return Number.isFinite(value)
    ? new Intl.NumberFormat('en-TH', { maximumFractionDigits: 2 }).format(value)
    : '—';
}

function parseBangkokLocalIso(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  const hasOffset = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(trimmed);
  const isoCandidate = hasOffset ? trimmed : `${trimmed}+07:00`;
  const parsed = Date.parse(isoCandidate);
  return Number.isFinite(parsed) ? new Date(parsed).toISOString() : null;
}

function parseGtaHtml(html) {
  const unesc = html.replace(/\\"/g, '"');
  const rows = [];

  for (const m of unesc.matchAll(/\{"goldPriceID":\d+[^}]+\}/g)) {
    try {
      const o = JSON.parse(m[0]);
      const at = parseBangkokLocalIso(o.asTime);
      const buy = Number(o.bL_BuyPrice);
      const sell = Number(o.bL_SellPrice);
      const ornBuy = Number(o.oM965_BuyPrice);
      const ornSell = Number(o.oM965_SellPrice);
      const changeRaw = Number(o.priceChangeFromPrevRow);
      const dayChangeRaw = Number(o.priceChangeFromPrevDayLast);
      const seqRaw = Number(o.priceSeq ?? o.seq);
      const id = Number(o.goldPriceID) || 0;

      if (at && Number.isFinite(buy) && Number.isFinite(sell) && buy > 0 && sell >= buy) {
        rows.push({
          id,
          at,
          atMs: Date.parse(at),
          no: Number.isFinite(seqRaw) ? seqRaw : 1,
          buy,
          sell,
          ornBuy: Number.isFinite(ornBuy) ? ornBuy : null,
          ornSell: Number.isFinite(ornSell) ? ornSell : null,
          change: Number.isFinite(changeRaw) ? changeRaw : null,
          dayChange: Number.isFinite(dayChangeRaw) ? dayChangeRaw : null,
        });
      }
    } catch {
      // Skip malformed fragments
    }
  }

  if (rows.length > 0) {
    rows.sort((a, b) => b.atMs - a.atMs || b.no - a.no || b.id - a.id);
    const { id: _id, atMs: _atMs, ...latest } = rows[0];
    const prev = rows[1];
    const ornChange =
      prev && Number.isFinite(latest.ornSell) && Number.isFinite(prev.ornSell)
        ? Math.round((latest.ornSell - prev.ornSell) * 100) / 100
        : latest.change;
    return { ...latest, ornChange, ornDayChange: latest.dayChange };
  }

  throw new Error('Could not parse GTA gold price payload');
}

function parseClassicGtaHtml(html) {
  const extract = (key) => {
    const m = html.match(new RegExp(`id="[^"]*${key}[^"]*"[^>]*>(.*?)</(?:span|b|font)`, 'i'));
    return m ? m[1].replace(/<[^>]+>/g, '').trim() : '';
  };
  const toNum = (s) => {
    const cleaned = String(s || '').replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
    return cleaned ? Number(cleaned[0]) : NaN;
  };

  const timeRaw = extract('lblAsTime');
  const buy = toNum(extract('lblBLBuy'));
  const sell = toNum(extract('lblBLSell'));
  const ornBuy = toNum(extract('lblOMBuy'));
  const ornSell = toNum(extract('lblOMSell'));

  // e.g. "21/12/2569 เวลา 12:41 น. (ครั้งที่ 12)"
  const tm = timeRaw.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})[^\d]+(\d{1,2}):(\d{2})/);
  if (!tm || !Number.isFinite(buy) || !Number.isFinite(sell) || buy <= 0 || sell < buy) {
    throw new Error('Could not parse classic GTA HTML');
  }

  const dd = tm[1].padStart(2, '0');
  const mm = tm[2].padStart(2, '0');
  const rawYear = Number(tm[3]);
  const yyyy = rawYear > 2400 ? rawYear - 543 : rawYear;
  const hh = tm[4].padStart(2, '0');
  const min = tm[5].padStart(2, '0');
  const at = parseBangkokLocalIso(`${yyyy}-${mm}-${dd}T${hh}:${min}:00`);
  const seqMatch = timeRaw.match(/ครั้งที่\s*(\d+)/);
  const no = seqMatch ? Number(seqMatch[1]) : 1;

  if (!at) throw new Error('Invalid classic GTA timestamp');

  return {
    at,
    no,
    buy,
    sell,
    ornBuy: Number.isFinite(ornBuy) ? ornBuy : null,
    ornSell: Number.isFinite(ornSell) ? ornSell : null,
    change: null,
  };
}

async function fetchText(url, timeoutMs = 8500) {
  const response = await fetch(url, {
    cache: 'no-store',
    signal: AbortSignal.timeout(timeoutMs),
    headers: {
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      accept: 'text/html,application/xml,application/json;q=0.9,*/*;q=0.8',
      'cache-control': 'no-cache',
      pragma: 'no-cache',
    },
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} from ${url}`);
  }
  return response.text();
}

const THAI_MONTHS = {
  'มกราคม': 1,
  'กุมภาพันธ์': 2,
  'มีนาคม': 3,
  'เมษายน': 4,
  'พฤษภาคม': 5,
  'มิถุนายน': 6,
  'กรกฎาคม': 7,
  'สิงหาคม': 8,
  'กันยายน': 9,
  'ตุลาคม': 10,
  'พฤศจิกายน': 11,
  'ธันวาคม': 12,
};

function parseThaiDateAndTime(dateStr, timeStr) {
  let dd = null;
  let mm = null;
  let yyyy = null;

  const numDate = String(dateStr || '').match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (numDate) {
    dd = Number(numDate[1]);
    mm = Number(numDate[2]);
    yyyy = Number(numDate[3]);
  } else {
    const thDate = String(dateStr || '').match(/(\d{1,2})\s+([^\s\d]+)\s+(\d{4})/);
    if (thDate && THAI_MONTHS[thDate[2]]) {
      dd = Number(thDate[1]);
      mm = THAI_MONTHS[thDate[2]];
      yyyy = Number(thDate[3]);
    }
  }

  const tm = String(timeStr || '').match(/(\d{1,2}):(\d{2})/);
  if (!dd || !mm || !yyyy || !tm) return null;
  const ceYear = yyyy > 2400 ? yyyy - 543 : yyyy;
  const iso = `${ceYear}-${String(mm).padStart(2, '0')}-${String(dd).padStart(2, '0')}T${tm[1].padStart(2, '0')}:${tm[2]}:00`;
  return parseBangkokLocalIso(iso);
}

async function fetchChnwtGta() {
  const [chnwtRes, feedRes] = await Promise.allSettled([
    fetchText(GTA_CHNWT_URL, 5000),
    fetchText(THAIGOLD_FEED_URL, 3500),
  ]);
  if (chnwtRes.status !== 'fulfilled') throw new Error('CHNWT GTA API failed');
  const json = JSON.parse(chnwtRes.value);
  const resp = json?.response;
  const toNum = (s) => {
    const m = String(s ?? '').replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
    return m ? Number(m[0]) : NaN;
  };
  const buy = toNum(resp?.price?.gold_bar?.buy);
  const sell = toNum(resp?.price?.gold_bar?.sell);
  const ornBuy = toNum(resp?.price?.gold?.buy);
  const ornSell = toNum(resp?.price?.gold?.sell);
  const at = parseThaiDateAndTime(resp?.update_date, resp?.update_time);
  const seqMatch = String(resp?.update_time || '').match(/ครั้งที่\s*(\d+)/);
  const no = seqMatch ? Number(seqMatch[1]) : 1;

  if (!at || !Number.isFinite(buy) || !Number.isFinite(sell) || buy <= 0 || sell < buy) {
    throw new Error('Invalid CHNWT GTA payload');
  }

  let change = null;
  if (feedRes.status === 'fulfilled') {
    try {
      const feed = JSON.parse(feedRes.value);
      const gtaItem = Array.isArray(feed) ? feed.find((x) => x?.name === 'สมาคมฯ') : null;
      const diff = Number(gtaItem?.diff);
      if (Number.isFinite(diff)) change = diff;
    } catch {}
  }

  return {
    at,
    no,
    buy,
    sell,
    ornBuy: Number.isFinite(ornBuy) ? ornBuy : null,
    ornSell: Number.isFinite(ornSell) ? ornSell : null,
    change: null,
    dayChange: change,
    ornDayChange: change,
  };
}

async function fetchHshGta() {
  const text = await fetchText(GTA_HSH_URL, 4500);
  const arr = JSON.parse(text);
  if (!Array.isArray(arr)) throw new Error('Invalid HSH JSON');
  const ref = arr.find((x) => x?.GoldType === 'REF' && String(x?.GoldCode || '').includes('96.5'));
  const jewel = arr.find((x) => x?.GoldType === 'JEWEL' && String(x?.GoldCode || '').includes('96.5'));
  if (!ref) throw new Error('Missing HSH REF');
  const toNum = (s) => {
    const m = String(s ?? '').replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
    return m ? Number(m[0]) : NaN;
  };
  const buy = toNum(ref.Buy);
  const sell = toNum(ref.Sell);
  const ornBuy = toNum(jewel?.Buy);
  const ornSell = toNum(jewel?.Sell);
  const at = parseBangkokLocalIso(ref.TimeUpdate);
  const changeRaw = Number(ref.SellChange ?? ref.BuyChange);
  if (!at || !Number.isFinite(buy) || !Number.isFinite(sell) || buy <= 0 || sell < buy) {
    throw new Error('Invalid HSH REF values');
  }
  return {
    at,
    no: null,
    buy,
    sell,
    ornBuy: Number.isFinite(ornBuy) ? ornBuy : Math.round(buy * 0.980004 * 100) / 100,
    ornSell: Number.isFinite(ornSell) ? ornSell : sell + 800,
    change: Number.isFinite(changeRaw) ? changeRaw : null,
  };
}

async function fetchGtaQuote() {
  const [directRes, hshRes, chnwtRes, classicRes] = await Promise.allSettled([
    fetchText(GTA_URL, 4500).then(parseGtaHtml),
    fetchHshGta(),
    fetchChnwtGta(),
    fetchText(GTA_CLASSIC_URL, 4500).then(parseClassicGtaHtml),
  ]);

  const fallbackDayChange = chnwtRes.status === 'fulfilled' ? chnwtRes.value.dayChange : null;

  if (directRes.status === 'fulfilled') {
    const q = { ...directRes.value };
    if (!Number.isFinite(q.dayChange) && Number.isFinite(fallbackDayChange)) {
      q.dayChange = fallbackDayChange;
      q.ornDayChange = fallbackDayChange;
    }
    return q;
  }
  if (hshRes.status === 'fulfilled') {
    const q = { ...hshRes.value };
    if (chnwtRes.status === 'fulfilled' && chnwtRes.value.no) q.no = chnwtRes.value.no;
    if (Number.isFinite(fallbackDayChange)) {
      q.dayChange = fallbackDayChange;
      q.ornDayChange = fallbackDayChange;
    }
    return q;
  }
  if (chnwtRes.status === 'fulfilled') return chnwtRes.value;
  if (classicRes.status === 'fulfilled') {
    const q = { ...classicRes.value };
    if (Number.isFinite(fallbackDayChange)) {
      q.dayChange = fallbackDayChange;
      q.ornDayChange = fallbackDayChange;
    }
    return q;
  }
  throw new Error('All GTA upstream sources failed');
}

async function fetchGoldSpot() {
  const text = await fetchText(GOLD_API_URL, 7000);
  const json = JSON.parse(text);
  const price = Number(json.price);
  const spotAtMs = Date.parse(json.updatedAt);
  if (!Number.isFinite(price) || price <= 0 || !Number.isFinite(spotAtMs)) {
    throw new Error('Invalid Gold API response');
  }
  return {
    usdPerTroyOunce: price,
    spotAt: new Date(spotAtMs).toISOString(),
    spotFresh: Math.abs(Date.now() - spotAtMs) <= SPOT_FRESH_MS,
  };
}

async function fetchEcbFx() {
  const xml = await fetchText(ECB_FX_URL, 7000);
  const dateMatch = xml.match(/<Cube\s+time=['"]([^'"]+)['"]/i);
  const usdMatch = xml.match(/currency=['"]USD['"]\s+rate=['"]([0-9.]+)['"]/i);
  const thbMatch = xml.match(/currency=['"]THB['"]\s+rate=['"]([0-9.]+)['"]/i);
  const usd = usdMatch ? Number(usdMatch[1]) : NaN;
  const thb = thbMatch ? Number(thbMatch[1]) : NaN;
  if (!Number.isFinite(usd) || !Number.isFinite(thb) || usd <= 0 || thb <= 0) {
    throw new Error('Invalid ECB FX XML');
  }
  return {
    thbPerUsd: thb / usd,
    fxDate: dateMatch ? dateMatch[1] : null,
  };
}

async function loadSavedSnapshot() {
  try {
    const raw = await fs.readFile(SNAPSHOT_PATH, 'utf8');
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function saveSnapshot(snapshot) {
  try {
    await fs.mkdir(path.dirname(SNAPSHOT_PATH), { recursive: true });
    await fs.writeFile(SNAPSHOT_PATH, JSON.stringify(snapshot, null, 2), 'utf8');
  } catch {
    // Non-fatal if filesystem is read-only
  }
}

function mergeHistory(existingHistory, quote) {
  const list = Array.isArray(existingHistory) ? existingHistory.slice() : [];
  if (quote?.at) {
    const key = `${quote.at}|${quote.no ?? ''}`;
    const filtered = list.filter((item) => `${item?.at}|${item?.no ?? ''}` !== key);
    filtered.unshift(quote);
    return filtered.slice(0, 60);
  }
  return list.slice(0, 60);
}

async function buildQuotesPayload(forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && cache && now - cacheAt < CACHE_TTL_MS) {
    return cache;
  }
  if (inFlight) return inFlight;

  inFlight = (async () => {
    const saved = await loadSavedSnapshot();
    const [gtaRes, spotRes, fxRes] = await Promise.allSettled([
      fetchGtaQuote(),
      fetchGoldSpot(),
      fetchEcbFx(),
    ]);

    const retrievedAt = new Date().toISOString();
    const liveQuote = gtaRes.status === 'fulfilled' ? gtaRes.value : null;
    const quote = liveQuote ?? saved?.quote ?? null;

    let freshness = 'unavailable';
    if (liveQuote) {
      freshness =
        bangkokDay(liveQuote.at) === bangkokDay(Date.now())
          ? 'announced_today'
          : 'earlier_announcement';
    } else if (saved?.quote) {
      freshness = 'saved_snapshot';
    }

    const spot = spotRes.status === 'fulfilled' ? spotRes.value : null;
    const fx = fxRes.status === 'fulfilled' ? fxRes.value : null;

    const usdPerTroyOunce = spot?.usdPerTroyOunce ?? saved?.world?.usdPerTroyOunce ?? null;
    const spotAt = spot?.spotAt ?? saved?.world?.spotAt ?? null;
    const spotFresh = spot
      ? spot.spotFresh
      : Boolean(spotAt && Math.abs(Date.now() - Date.parse(spotAt)) <= SPOT_FRESH_MS);
    const thbPerUsd = fx?.thbPerUsd ?? saved?.world?.thbPerUsd ?? null;
    const fxDate = fx?.fxDate ?? saved?.world?.fxDate ?? null;

    const indicativeThbPerBahtWeight =
      Number.isFinite(usdPerTroyOunce) && Number.isFinite(thbPerUsd)
        ? usdPerTroyOunce * thbPerUsd * (BAHT_WEIGHT_GRAMS / TROY_OZ_GRAMS) * PURITY_965
        : null;

    const world =
      Number.isFinite(usdPerTroyOunce) && spotAt
        ? {
            usdPerTroyOunce,
            spotAt,
            spotFresh,
            thbPerUsd,
            fxDate,
            indicativeThbPerBahtWeight,
            spotSource: 'https://gold-api.com/',
            fxSource: ECB_DOCS_URL,
          }
        : null;

    const history = mergeHistory(saved?.history, liveQuote ?? quote);

    const payload = {
      quote,
      world,
      source: GTA_URL,
      retrievedAt,
      unit: 'THB per baht-weight',
      freshness,
    };

    if (liveQuote || spot || fx) {
      await saveSnapshot({
        ...payload,
        history,
      });
    }

    cache = { ...payload, _history: history };
    cacheAt = Date.now();
    return cache;
  })();

  try {
    return await inFlight;
  } finally {
    inFlight = null;
  }
}

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function getBangkokFestivalMeta(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Bangkok',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    weekday: 'short',
  }).formatToParts(now);
  const get = (type) => parts.find((p) => p.type === type)?.value || '';
  const year = Number(get('year'));
  const month = Number(get('month'));
  const day = Number(get('day'));
  const dateLabel = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Bangkok',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(now);

  let key = 'season-cool';
  let labelEn = 'Thailand Cool Season';
  let labelMy = 'ထိုင်း ဆောင်းရာသီ';

  if ((month === 12 && day >= 20) || (month === 1 && day <= 5)) {
    key = 'new-year';
    labelEn = 'Happy New Year · Thailand';
    labelMy = 'နှစ်သစ်ကူး ပွဲတော် · ထိုင်းနိုင်ငံ';
  } else if ((month === 1 && day >= 20) || (month === 2 && day <= 20)) {
    key = 'chinese-new-year';
    labelEn = 'Chinese New Year · Yaowarat';
    labelMy = 'တရုတ်နှစ်သစ်ကူး ပွဲတော်';
  } else if (month === 4 && day >= 10 && day <= 18) {
    key = 'songkran';
    labelEn = 'Happy Songkran Festival';
    labelMy = 'ထိုင်း သင်္ကြန် နှစ်သစ်ကူး ပွဲတော်';
  } else if (month === 8 && day >= 10 && day <= 14) {
    key = 'mothers-day';
    labelEn = "Thai Mother's Day";
    labelMy = 'ထိုင်း အမေများနေ့ ပွဲတော်';
  } else if (month === 11 && day >= 1 && day <= 28) {
    key = 'loy-krathong';
    labelEn = 'Loy Krathong Festival';
    labelMy = 'လွိုင်ကထုံး မီးမျှောပွဲတော်';
  } else if (month === 12 && day >= 1 && day <= 8) {
    key = 'fathers-day';
    labelEn = "Thailand National & Father's Day";
    labelMy = 'ထိုင်း အမျိုးသားနေ့ နှင့် အဖေများနေ့';
  } else if (month >= 3 && month <= 5) {
    key = 'season-hot';
    labelEn = 'Thailand Hot Season';
    labelMy = 'ထိုင်း နွေရာသီ';
  } else if (month >= 6 && month <= 10) {
    key = 'season-rainy';
    labelEn = 'Thailand Rainy Season';
    labelMy = 'ထိုင်း မိုးရာသီ';
  }

  return { key, year, beYear: year + 543, dateLabel, labelEn, labelMy };
}

function renderAiPage(payload, lang) {
  const isEn = lang === 'en';
  const q = payload?.quote;
  const w = payload?.world;
  const fest = getBangkokFestivalMeta();
  const spread = q ? q.sell - q.buy : null;
  const title = isEn ? 'Daily Thai Gold Prices | Thai Gold Desk' : 'နေ့စဉ် ထိုင်းရွှေဈေး | Thai Gold Desk';
  const heading = isEn ? 'Daily Thai Gold Prices' : 'နေ့စဉ် ထိုင်းရွှေဈေး';
  const sub = isEn ? 'THB per 1 baht-weight · 96.5% Purity' : 'ရွှေအလေးချိန် ၁ ဘတ်လျှင် (THB) · 96.5%';
  const ctaText = isEn ? 'Open Full Bullion Desk' : 'ရွှေဈေး စာမျက်နှာအပြည့် ကြည့်ရန်';
  const switchHref = isEn ? '/ai' : '/ai?lang=en';
  const switchLabel = isEn ? 'မြန်မာ' : 'EN';
  const barTitle = isEn ? 'Gold Bar · 96.5%' : 'ရွှေတုံး · 96.5%';
  const ornTitle = isEn ? 'Jewelry · 96.5%' : 'ရွှေထည် · 96.5%';
  const shopBuy = isEn ? 'Shop buys' : 'ဆိုင်ဝယ်ဈေး';
  const shopSell = isEn ? 'Shop sells' : 'ဆိုင်ရောင်းဈေး';
  const taxBasis = isEn ? 'Tax basis' : 'အခွန်တွက်အခြေခံ';
  const spreadLabel = isEn ? 'Bar spread' : 'ဝယ်/ရောင်း ကွာဟချက်';
  const statusLabel =
    payload?.freshness === 'announced_today'
      ? isEn
        ? 'Announced today'
        : 'ယနေ့ ထုတ်ပြန်ချက်'
      : payload?.freshness === 'saved_snapshot'
        ? isEn
          ? 'Saved snapshot'
          : 'သိမ်းထားသောဈေး'
        : isEn
          ? 'Earlier announcement'
          : 'ယခင်ထုတ်ပြန်ချက်';
  const gtaLabel = isEn ? 'Gold Traders Association' : 'ထိုင်းရွှေကုန်သည်များအသင်း';
  const timeText = q?.at ? `${formatBangkokTime(q.at)} ICT` : '—';

  return `<!doctype html>
<html lang="${isEn ? 'en' : 'my'}" data-festival="${escapeHtml(fest.key)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <link rel="icon" type="image/png" href="/logo.png">
  <meta name="description" content="Thai Gold Traders Association daily gold bar and jewelry quotes with official announcement time.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Montserrat:wght@700;800;900&family=Noto+Sans+Myanmar:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/style.css">
  <link rel="alternate" type="application/json" href="/api/quotes?days=7">
</head>
<body class="quick-body">
  <div class="ambient-bg" aria-hidden="true">
    <span class="halftone halftone-tr"></span>
    <span class="halftone halftone-bl"></span>
    <span class="orb orb-1"></span>
    <span class="orb orb-2"></span>
  </div>
  <main class="quick-entry">
    <a class="quick-cta" href="${isEn ? '/?lang=en' : '/'}">
      <img src="/logo.png" alt="" class="brand-mark-img" width="42" height="42">
      <span>${escapeHtml(ctaText)}</span>
      <span class="cta-arrow" aria-hidden="true">›</span>
    </a>

    <article aria-labelledby="entry-quotes" class="quick-quotes glass-panel">
      <div class="quick-festival-bar">
        <span>${escapeHtml(isEn ? fest.labelEn : fest.labelMy)}</span>
        <span class="mono">${escapeHtml(fest.dateLabel)} · BE ${fest.beYear}</span>
      </div>

      <div class="quick-head">
        <div>
          <span class="eyebrow">THAILAND · 96.5% · THB · ${fest.year}</span>
          <h1 id="entry-quotes">${escapeHtml(heading)}</h1>
          <p class="muted">${escapeHtml(sub)}</p>
        </div>
        <a class="lang-pill-link" href="${switchHref}" hreflang="${isEn ? 'my' : 'en'}" lang="${isEn ? 'my' : 'en'}">${escapeHtml(switchLabel)}</a>
      </div>

      <section class="quick-product">
        <div class="quick-product-head">
          <h2>${escapeHtml(barTitle)}</h2>
          ${Number.isFinite(spread) ? `<span class="chip chip-gold">${escapeHtml(spreadLabel)}: ${escapeHtml(formatPrice(spread))} THB</span>` : ''}
        </div>
        <dl class="quick-dl">
          <div>
            <dt>${escapeHtml(shopBuy)}</dt>
            <dd class="mono">${escapeHtml(formatPrice(q?.buy))}</dd>
          </div>
          <div>
            <dt>${escapeHtml(shopSell)}</dt>
            <dd class="mono gold-text">${escapeHtml(formatPrice(q?.sell))}</dd>
          </div>
        </dl>
      </section>

      <section class="quick-product">
        <div class="quick-product-head">
          <h2>${escapeHtml(ornTitle)}</h2>
        </div>
        <dl class="quick-dl">
          <div>
            <dt>${escapeHtml(shopBuy)} <span class="muted">(${escapeHtml(taxBasis)})</span></dt>
            <dd class="mono">${escapeHtml(formatPrice(q?.ornBuy))}</dd>
          </div>
          <div>
            <dt>${escapeHtml(shopSell)}</dt>
            <dd class="mono">${escapeHtml(formatPrice(q?.ornSell))}</dd>
          </div>
        </dl>
      </section>

      ${
        w
          ? `<div class="quick-world-strip">
        <span>XAU Spot: <strong class="mono">${escapeHtml(formatPrice(w.usdPerTroyOunce))} USD/oz</strong></span>
        <span>USD/THB: <strong class="mono">${Number.isFinite(w.thbPerUsd) ? w.thbPerUsd.toFixed(2) : '—'}</strong></span>
        <span>96.5% Parity: <strong class="mono">${escapeHtml(formatPrice(w.indicativeThbPerBahtWeight))} THB</strong></span>
      </div>`
          : ''
      }

      <div class="quick-meta">
        <time datetime="${escapeHtml(q?.at ?? '')}">${escapeHtml(timeText)}</time>
        <span class="chip chip-status">${escapeHtml(statusLabel)}</span>
        <a href="${GTA_URL}" target="_blank" rel="noopener">${escapeHtml(gtaLabel)} ↗</a>
      </div>
    </article>
  </main>
</body>
</html>`;
}

async function serveStatic(res, relPath) {
  const safePath = path.normalize(relPath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(PUBLIC_DIR, safePath);
  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }
  try {
    const content = await fs.readFile(fullPath);
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      'content-type': MIME_TYPES[ext] || 'application/octet-stream',
      'cache-control': 'no-cache',
    });
    res.end(content);
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || `${HOST}:${PORT}`}`);
  const pathname = url.pathname;

  res.setHeader('x-content-type-options', 'nosniff');

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  if (pathname === '/api/quotes') {
    try {
      const force = url.searchParams.get('fresh') === '1';
      const data = await buildQuotesPayload(force);
      const { _history, ...publicPayload } = data;
      const daysParam = Number(url.searchParams.get('days'));
      const body =
        Number.isFinite(daysParam) && daysParam > 0
          ? {
              ...publicPayload,
              history: (_history || []).filter((item) => {
                const ms = Date.parse(item?.at);
                return Number.isFinite(ms) && Date.now() - ms <= daysParam * 86_400_000;
              }),
            }
          : publicPayload;

      res.writeHead(200, {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store',
      });
      res.end(JSON.stringify(body));
    } catch (err) {
      res.writeHead(502, { 'content-type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Upstream unavailable', detail: err?.message || 'Unknown error' }));
    }
    return;
  }

  if (pathname === '/ai') {
    const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'my';
    const data = await buildQuotesPayload(false);
    const html = renderAiPage(data, lang);
    res.writeHead(200, {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-cache',
    });
    res.end(html);
    return;
  }

  if (pathname === '/' || pathname === '/index.html') {
    await serveStatic(res, 'index.html');
    return;
  }

  await serveStatic(res, pathname.slice(1));
});

server.listen(PORT, HOST, () => {
  console.log(`Thai Gold Desk listening on http://${HOST}:${PORT}`);
});
