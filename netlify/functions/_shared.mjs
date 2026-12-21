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
const SPOT_FRESH_MS = 30 * 60 * 1000;
const MEM_CACHE_MS = 12_000;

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

let lastLiveQuote = null;
let lastLiveQuoteAt = 0;
let lastWorld = null;
let lastPayload = null;
let lastPayloadAt = 0;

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

function toNum(s) {
  const m = String(s ?? '').replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
  return m ? Number(m[0]) : NaN;
}

function parseBangkokLocalIso(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  const hasOffset = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(trimmed);
  const isoCandidate = hasOffset ? trimmed : `${trimmed}+07:00`;
  const parsed = Date.parse(isoCandidate);
  return Number.isFinite(parsed) ? new Date(parsed).toISOString() : null;
}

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

async function fetchText(url, timeoutMs = 4500) {
  const response = await fetch(url, {
    cache: 'no-store',
    signal: AbortSignal.timeout(timeoutMs),
    headers: {
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      accept: 'application/json,text/html,application/xml;q=0.9,*/*;q=0.8',
      'cache-control': 'no-cache',
      pragma: 'no-cache',
    },
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.text();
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
    } catch {}
  }

  if (!rows.length) throw new Error('No GTA rows');
  rows.sort((a, b) => b.atMs - a.atMs || b.no - a.no || b.id - a.id);
  const { id: _id, atMs: _atMs, ...latest } = rows[0];
  const prev = rows[1];
  const ornChange =
    prev && Number.isFinite(latest.ornSell) && Number.isFinite(prev.ornSell)
      ? Math.round((latest.ornSell - prev.ornSell) * 100) / 100
      : latest.change;
  return { ...latest, ornChange, ornDayChange: latest.dayChange };
}

async function fetchHshGta() {
  const text = await fetchText(GTA_HSH_URL, 4500);
  const arr = JSON.parse(text);
  if (!Array.isArray(arr)) throw new Error('Invalid HSH JSON');
  const ref = arr.find((x) => x?.GoldType === 'REF' && String(x?.GoldCode || '').includes('96.5'));
  const jewel = arr.find((x) => x?.GoldType === 'JEWEL' && String(x?.GoldCode || '').includes('96.5'));
  if (!ref) throw new Error('Missing HSH REF');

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

async function fetchChnwtGta() {
  const text = await fetchText(GTA_CHNWT_URL, 4500);
  const json = JSON.parse(text);
  const resp = json?.response;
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

async function fetchThaigoldFeed() {
  const text = await fetchText(THAIGOLD_FEED_URL, 4000);
  const feed = JSON.parse(text);
  if (!Array.isArray(feed)) throw new Error('Invalid thaigold feed');
  const gta = feed.find((x) => x?.name === 'สมาคมฯ');
  const upd = feed.find((x) => x?.name === 'Update');
  const buy = toNum(gta?.bid);
  const sell = toNum(gta?.ask);
  const diff = Number(gta?.diff);
  if (!Number.isFinite(buy) || !Number.isFinite(sell) || buy <= 0 || sell < buy) {
    throw new Error('Invalid thaigold GTA entry');
  }
  const unixSec = Number(upd?.bid);
  const at =
    Number.isFinite(unixSec) && unixSec > 1_000_000_000
      ? new Date(unixSec * 1000).toISOString()
      : new Date().toISOString();

  return {
    at,
    no: null,
    buy,
    sell,
    ornBuy: Math.round(buy * 0.980004 * 100) / 100,
    ornSell: sell + 800,
    change: null,
    dayChange: Number.isFinite(diff) ? diff : null,
    ornDayChange: Number.isFinite(diff) ? diff : null,
  };
}

function parseClassicGtaHtml(html) {
  const extract = (key) => {
    const m = html.match(new RegExp(`id="[^"]*${key}[^"]*"[^>]*>(.*?)</(?:span|b|font)`, 'i'));
    return m ? m[1].replace(/<[^>]+>/g, '').trim() : '';
  };
  const timeRaw = extract('lblAsTime');
  const buy = toNum(extract('lblBLBuy'));
  const sell = toNum(extract('lblBLSell'));
  const ornBuy = toNum(extract('lblOMBuy'));
  const ornSell = toNum(extract('lblOMSell'));
  const at = parseThaiDateAndTime(timeRaw, timeRaw);
  const seqMatch = timeRaw.match(/ครั้งที่\s*(\d+)/);
  const no = seqMatch ? Number(seqMatch[1]) : 1;

  if (!at || !Number.isFinite(buy) || !Number.isFinite(sell) || buy <= 0 || sell < buy) {
    throw new Error('Could not parse classic GTA HTML');
  }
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

async function fetchGtaQuote(debugInfo) {
  const [hshRes, directRes, chnwtRes, feedRes, classicRes] = await Promise.allSettled([
    fetchHshGta(),
    fetchText(GTA_URL, 3500).then(parseGtaHtml),
    fetchChnwtGta(),
    fetchThaigoldFeed(),
    fetchText(GTA_CLASSIC_URL, 3500).then(parseClassicGtaHtml),
  ]);

  if (debugInfo) {
    debugInfo.gta = {
      hsh: hshRes.status === 'fulfilled' ? 'ok' : hshRes.reason?.message,
      direct: directRes.status === 'fulfilled' ? 'ok' : directRes.reason?.message,
      chnwt: chnwtRes.status === 'fulfilled' ? 'ok' : chnwtRes.reason?.message,
      feed: feedRes.status === 'fulfilled' ? 'ok' : feedRes.reason?.message,
      classic: classicRes.status === 'fulfilled' ? 'ok' : classicRes.reason?.message,
    };
  }

  const feedDayChange = feedRes.status === 'fulfilled' ? feedRes.value.dayChange : null;

  // Prefer direct GTA (has exact seq + exact per-announcement & vs-yesterday change)
  if (directRes.status === 'fulfilled') {
    const q = { ...directRes.value };
    if (!Number.isFinite(q.dayChange) && Number.isFinite(feedDayChange)) {
      q.dayChange = feedDayChange;
      q.ornDayChange = feedDayChange;
    }
    return q;
  }

  // Next prefer HSH official REF + JEWEL (exact GTA prices, timestamp, per-announcement change) + feed dayChange (-200)
  if (hshRes.status === 'fulfilled') {
    const q = { ...hshRes.value };
    if (chnwtRes.status === 'fulfilled' && chnwtRes.value.no) q.no = chnwtRes.value.no;
    else if (classicRes.status === 'fulfilled' && classicRes.value.no) q.no = classicRes.value.no;
    if (Number.isFinite(feedDayChange)) {
      q.dayChange = feedDayChange;
      q.ornDayChange = feedDayChange;
    }
    return q;
  }

  // Next prefer CHNWT GTA JSON (enriched with dayChange from feed)
  if (chnwtRes.status === 'fulfilled') {
    const q = { ...chnwtRes.value };
    if (Number.isFinite(feedDayChange)) {
      q.dayChange = feedDayChange;
      q.ornDayChange = feedDayChange;
    }
    return q;
  }

  if (classicRes.status === 'fulfilled') {
    const q = { ...classicRes.value };
    if (Number.isFinite(feedDayChange)) {
      q.dayChange = feedDayChange;
      q.ornDayChange = feedDayChange;
    }
    return q;
  }

  if (feedRes.status === 'fulfilled') return feedRes.value;

  throw new Error('All GTA upstream sources failed');
}

async function fetchGoldSpot() {
  const text = await fetchText(GOLD_API_URL, 4500);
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
  const xml = await fetchText(ECB_FX_URL, 4500);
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

export async function getLiveQuotesPayload(options = {}) {
  const now = Date.now();
  const debug = Boolean(options.debug);
  if (!debug && !options.force && lastPayload && now - lastPayloadAt < MEM_CACHE_MS) {
    return lastPayload;
  }

  const debugInfo = debug ? {} : null;
  const [gtaRes, spotRes, fxRes] = await Promise.allSettled([
    fetchGtaQuote(debugInfo),
    fetchGoldSpot(),
    fetchEcbFx(),
  ]);

  const retrievedAt = new Date().toISOString();
  let liveQuote = gtaRes.status === 'fulfilled' ? gtaRes.value : null;
  if (liveQuote) {
    lastLiveQuote = liveQuote;
    lastLiveQuoteAt = now;
  } else if (lastLiveQuote && now - lastLiveQuoteAt <= 10 * 60 * 1000) {
    // Reuse recent warm live quote for up to 10 min on transient upstream hiccup
    liveQuote = lastLiveQuote;
  }

  const quote = liveQuote;
  const freshness = liveQuote
    ? bangkokDay(liveQuote.at) === bangkokDay(Date.now())
      ? 'announced_today'
      : 'earlier_announcement'
    : 'unavailable';

  const spot = spotRes.status === 'fulfilled' ? spotRes.value : null;
  const fx = fxRes.status === 'fulfilled' ? fxRes.value : null;

  const usdPerTroyOunce = spot?.usdPerTroyOunce ?? lastWorld?.usdPerTroyOunce ?? null;
  const spotAt = spot?.spotAt ?? lastWorld?.spotAt ?? null;
  const spotFresh = spot
    ? spot.spotFresh
    : Boolean(spotAt && Math.abs(now - Date.parse(spotAt)) <= SPOT_FRESH_MS);
  const thbPerUsd = fx?.thbPerUsd ?? lastWorld?.thbPerUsd ?? null;
  const fxDate = fx?.fxDate ?? lastWorld?.fxDate ?? null;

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

  if (world) lastWorld = world;

  const payload = {
    quote,
    world,
    source: GTA_URL,
    retrievedAt,
    unit: 'THB per baht-weight',
    freshness,
  };

  if (liveQuote) {
    lastPayload = payload;
    lastPayloadAt = now;
  }

  return debug ? { ...payload, _debug: debugInfo } : payload;
}
