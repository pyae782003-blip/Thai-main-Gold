const GTA_URL = 'https://www.goldtraders.or.th/';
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
  const num = (key) => {
    const match = html.match(new RegExp(`\\\\?"${key}\\\\?"\\s*:\\s*(-?\\d+(?:\\.\\d+)?)`));
    return match ? Number(match[1]) : NaN;
  };
  const str = (key) => {
    const match = html.match(new RegExp(`\\\\?"${key}\\\\?"\\s*:\\s*\\\\?"([^"\\\\]+)\\\\?"`));
    return match ? match[1] : null;
  };

  const buy = num('bL_BuyPrice');
  const sell = num('bL_SellPrice');
  const ornBuy = num('oM965_BuyPrice');
  const ornSell = num('oM965_SellPrice');
  const changeRaw = num('priceChangeFromPrevRow');
  const seqRaw = num('priceSeq');
  const seqFallback = num('seq');
  const at = parseBangkokLocalIso(str('asTime'));

  if (!at || !Number.isFinite(buy) || !Number.isFinite(sell) || buy <= 0 || sell < buy) {
    throw new Error('Could not parse GTA gold price payload');
  }

  return {
    at,
    no: Number.isFinite(seqRaw) ? seqRaw : Number.isFinite(seqFallback) ? seqFallback : 1,
    buy,
    sell,
    ornBuy: Number.isFinite(ornBuy) ? ornBuy : null,
    ornSell: Number.isFinite(ornSell) ? ornSell : null,
    change: Number.isFinite(changeRaw) ? changeRaw : null,
  };
}

async function fetchText(url, timeoutMs = 8000) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(timeoutMs),
    headers: {
      'user-agent': 'ThaiGoldDesk/1.0 (+https://www.goldtraders.or.th/)',
      accept: 'text/html,application/xml,application/json;q=0.9,*/*;q=0.8',
    },
  });
  if (!response.ok) throw new Error(`HTTP ${response.status} from ${url}`);
  return response.text();
}

async function fetchGtaQuote() {
  const html = await fetchText(GTA_URL, 9000);
  return parseGtaHtml(html);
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
