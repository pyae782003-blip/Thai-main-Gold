import { getLiveQuotesPayload, formatBangkokTime, formatPrice } from '../netlify/functions/_shared.mjs';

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

export default async function handler(req, res) {
  const url = new URL(req.url || '/ai', `https://${req.headers.host || 'localhost'}`);
  const isEn = url.searchParams.get('lang') === 'en';
  const payload = await getLiveQuotesPayload();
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

  const html = `<!doctype html>
<html lang="${isEn ? 'en' : 'my'}" data-festival="${escapeHtml(fest.key)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <link rel="icon" type="image/png" href="/logo.png">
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
          <div><dt>${escapeHtml(shopBuy)}</dt><dd class="mono">${escapeHtml(formatPrice(q?.buy))}</dd></div>
          <div><dt>${escapeHtml(shopSell)}</dt><dd class="mono gold-text">${escapeHtml(formatPrice(q?.sell))}</dd></div>
        </dl>
      </section>
      <section class="quick-product">
        <div class="quick-product-head"><h2>${escapeHtml(ornTitle)}</h2></div>
        <dl class="quick-dl">
          <div><dt>${escapeHtml(shopBuy)} <span class="muted">(${escapeHtml(taxBasis)})</span></dt><dd class="mono">${escapeHtml(formatPrice(q?.ornBuy))}</dd></div>
          <div><dt>${escapeHtml(shopSell)}</dt><dd class="mono">${escapeHtml(formatPrice(q?.ornSell))}</dd></div>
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
        <a href="https://www.goldtraders.or.th/" target="_blank" rel="noopener">${escapeHtml(gtaLabel)} ↗</a>
      </div>
    </article>
  </main>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.status(200).send(html);
}
