const GTA_URL = 'https://www.goldtraders.or.th/';
const GTA_CLASSIC_URL = 'https://classic.goldtraders.or.th/';
const GTA_CHNWT_URL = 'https://api.chnwt.dev/thai-gold-api/latest';
const THAIGOLD_FEED_URL = 'https://www.thaigold.info/RealTimeDataV2/gtdata_.txt';
const GOLD_API_URL = 'https://api.gold-api.com/price/XAU';
const ECB_FX_URL = 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml';
const ECB_DOCS_URL =
  'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html';

const TROY_OZ_GRAMS = 31.1034768;
const BAHT_WEIGHT_GRAMS = 15.244;
const PURITY_965 = 0.965;
const SPOT_FRESH_MS = 30 * 60 * 1000;

const FALLBACK_SNAPSHOT = {
  quote: {
    at: '2026-12-20T02:31:00.000Z',
    no: 1,
    buy: 59200,
    sell: 59400,
    ornBuy: 58017.32,
    ornSell: 60200,
    change: 0,
  },
  world: {
    usdPerTroyOunce: 3657.75,
    spotAt: '2026-12-20T20:17:02.000Z',
    spotFresh: false,
    thbPerUsd: 34.20029895366218,
    fxDate: '2026-12-18',
    indicativeThbPerBahtWeight: 59164.505206634225,
    spotSource: 'https://gold-api.com/',
    fxSource: ECB_DOCS_URL,
  },
};

export function bangkokDay(value) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Bangkok',
    dateStyle: 'short',
  }).format(new Date(value));
}

export function formatBangkokTime(value) {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Bangkok',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

export function formatPrice(value) {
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
        });
      }
    } catch {
      // Skip malformed fragments
    }
  }

  if (rows.length > 0) {
    rows.sort((a, b) => b.atMs - a.atMs || b.no - a.no || b.id - a.id);
    const { id: _id, atMs: _atMs, ...latest } = rows[0];
    return latest;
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
  if (!response.ok) throw new Error(`HTTP ${response.status} from ${url}`);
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
    change,
  };
}

async function fetchGtaQuote() {
  const [directRes, chnwtRes, classicRes] = await Promise.allSettled([
    fetchText(GTA_URL, 4500).then(parseGtaHtml),
    fetchChnwtGta(),
    fetchText(GTA_CLASSIC_URL, 4500).then(parseClassicGtaHtml),
  ]);

  if (directRes.status === 'fulfilled') return directRes.value;
  if (chnwtRes.status === 'fulfilled') return chnwtRes.value;
  if (classicRes.status === 'fulfilled') return classicRes.value;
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

export async function getLiveQuotesPayload() {
  const [gtaRes, spotRes, fxRes] = await Promise.allSettled([
    fetchGtaQuote(),
    fetchGoldSpot(),
    fetchEcbFx(),
  ]);

  const retrievedAt = new Date().toISOString();
  const liveQuote = gtaRes.status === 'fulfilled' ? gtaRes.value : null;
  const quote = liveQuote ?? FALLBACK_SNAPSHOT.quote;

  const freshness = liveQuote
    ? bangkokDay(liveQuote.at) === bangkokDay(Date.now())
      ? 'announced_today'
      : 'earlier_announcement'
    : 'saved_snapshot';

  const spot = spotRes.status === 'fulfilled' ? spotRes.value : null;
  const fx = fxRes.status === 'fulfilled' ? fxRes.value : null;

  const usdPerTroyOunce = spot?.usdPerTroyOunce ?? FALLBACK_SNAPSHOT.world.usdPerTroyOunce;
  const spotAt = spot?.spotAt ?? FALLBACK_SNAPSHOT.world.spotAt;
  const spotFresh = spot ? spot.spotFresh : false;
  const thbPerUsd = fx?.thbPerUsd ?? FALLBACK_SNAPSHOT.world.thbPerUsd;
  const fxDate = fx?.fxDate ?? FALLBACK_SNAPSHOT.world.fxDate;

  const indicativeThbPerBahtWeight =
    Number.isFinite(usdPerTroyOunce) && Number.isFinite(thbPerUsd)
      ? usdPerTroyOunce * thbPerUsd * (BAHT_WEIGHT_GRAMS / TROY_OZ_GRAMS) * PURITY_965
      : null;

  return {
    quote,
    world: {
      usdPerTroyOunce,
      spotAt,
      spotFresh,
      thbPerUsd,
      fxDate,
      indicativeThbPerBahtWeight,
      spotSource: 'https://gold-api.com/',
      fxSource: ECB_DOCS_URL,
    },
    source: GTA_URL,
    retrievedAt,
    unit: 'THB per baht-weight',
    freshness,
  };
}
