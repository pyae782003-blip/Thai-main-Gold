const L = {
  en: {
    title: 'Thai gold, at a glance',
    sub: 'Check the latest Thai gold announcement, see what changed, and work out what a trade would cost before you decide.',
    refresh: 'Refresh prices',
    source: 'Official daily price board',
    quotes: 'Latest quotes',
    unit: 'THB per 1 baht-weight',
    perspective: 'Quotes are from the shop’s perspective: the shop sells to you and buys back from you.',
    bar: 'Gold bar · 96.5%',
    orn: 'Jewelry · 96.5%',
    shopBuys: 'Shop buys · you sell',
    shopSells: 'Shop sells · you buy',
    ornBuy: 'Shop buys · tax basis',
    decision: 'Gold trading decision',
    decisionDesc: 'Gold bars · 96.5%',
    spread: 'Gold-bar spread',
    marketDirection: 'vs previous announcement',
    barDirection: 'Gold bar · vs yesterday',
    ornDirection: 'Jewelry · vs yesterday',
    risk: 'A signal uses the prices shown, before extra shop fees. It does not predict where gold goes next.',
    calc: 'Gold-bar trade calculator',
    calcDesc: 'Enter your entry price, proposed resale quote and total fees. Values are illustrative, not a forecast.',
    qty: 'Quantity (baht-weight)',
    cost: 'Purchase price per baht-weight',
    exit: 'Shop buyback per baht-weight',
    fees: 'Total fees (THB)',
    useQuote: 'Fill from these quotes',
    breakeven: 'Break-even buyback per baht-weight',
    net: 'Estimated net P/L (THB)',
    chat: 'Ask an AI',
    chatDesc: 'Copy the price details and paste them into your preferred AI.',
    copy: 'Copy to ask AI',
    manual: 'Enter a gold-bar quote manually',
    manualDesc: 'Use a quote you verified, in THB per baht-weight. It will be labeled manual and won’t change the official chart.',
    apply: 'Use manual quote',
    footer: 'Market information and scenario math only. Not personalized financial advice. Prices can change between announcement and trade.',
    loading: 'Checking the official data source…',
    unavailable: 'Latest official quote unavailable. Open the official board or enter a shop quote manually.',
    manualLabel: 'Manual quote · not verified by the app',
    quoteAsOf: 'GTA announcement · Bangkok',
    old: 'Earlier announcement — verify before trading',
    up: 'Up',
    down: 'Down',
    flat: 'Unchanged',
    bad: 'Enter two positive prices; the shop selling price must be at least its buyback price.',
    copied: 'Copied. Paste the details into your preferred AI.',
    errCopy: 'Copy failed. Select the text below and copy it.',
    noQuote: 'No verified current quote. Do not invent a price.',
    asOf: 'as of',
    tradeHead: 'Trade tracker',
    tradeBuy: 'I bought',
    tradeSell: 'I sold',
    tradeSellHit: 'Consider selling',
    tradeBuyHit: 'Consider buying',
    tradeSaved: 'Recorded at the displayed official quote.',
    tradeVolatile: 'This browser blocked storage. The trade is saved only until you leave this page.',
    tradeHistory: 'Recent trades',
    tradeSafety: 'Based on the displayed gold-bar quote, before extra shop fees. This is not a forecast.',
    tradeLatest: 'Current relevant shop quote',
    tradeEmpty: 'No trades recorded.',
    tradeNoQuote: 'No official quote is available to record.',
    tradeChecking: 'Checking today’s official quote…',
    tradeDifference: 'Price difference per baht-weight',
    tradeSoundBlocked: 'This browser has blocked the alarm sound.',
    signalWait: 'Do not buy yet',
    signalStale: 'The latest quote is not recent enough for a new trade signal.',
    signalNew: 'No newer official quote since you recorded this trade.',
    signalNoHistory: 'There’s no earlier quote to compare.',
    signalNoDrop: 'The drop since the previous quote does not exceed the shop’s buy–sell spread.',
    signalDrop: 'The shop’s selling price fell {x} THB since the previous quote, more than the {y} THB spread.',
    signalSellReason: 'The shop would pay {x} THB more than your recorded buy price per baht-weight, before extra fees.',
    signalBuyReason: 'Buying back costs {x} THB less per baht-weight than your recorded sale.',
    signalHoldReason: 'The shop’s buyback quote isn’t above your recorded purchase price.',
    signalRebuyReason: 'The shop’s selling price isn’t below your recorded sale price.',
    signalRecord: 'Record a buy or sale',
    signalHold: 'Do not sell yet',
    tradePriceTime: 'Quote issued',
    worldTitle: 'World gold & exchange rate',
    worldSpot: 'World spot',
    worldRate: 'USD/THB reference',
    worldValue: 'Estimated metal value',
    worldMethod: '96.5% gold bar · THB per baht-weight before shop costs. Not a shop quote.',
    worldOld: 'Latest available spot quote; not fresh enough for a new buy signal.',
    worldNA: 'World reference unavailable.',
    worldPremium: 'The local selling price is above the world reference by more than the shop spread.',
    worldBuyReason: 'The local price is lower and within the world reference plus the shop spread.',
    worldDeltaLabel: 'Local vs world metal value',
    quickViewLink: 'Quick snapshot',
    parityGaugeTitle: 'Local sell vs world parity ceiling',
    parityCheap: 'Cheap',
    parityFair: 'Fair range',
    parityHigh: 'Above limit',
    parityWorldCol: 'World metal value',
    parityLocalCol: 'Current Thai shop sell',
    parityLimitCol: 'Fair max limit',
    parityStatusCheap: 'Below world value',
    parityStatusFair: 'Within fair range',
    parityStatusHigh: 'Above fair limit',
    parityExpCheap: 'Thai shop sell ({local}) is {gap} THB below the world metal value ({world}) — attractive value zone.',
    parityExpFair: 'Thai shop sell ({local}) is within the fair range ({world} to {limit} THB including shop spread).',
    parityExpHigh: 'Thai shop sell ({local}) is {gap} THB above world value ({world}), exceeding the fair limit ({limit}) by {over} THB.',
    audioStandby: 'Alert standby',
    audioArmed: 'Sound armed',
    engineLive: 'Always Active',
    navHome: 'Home',
    navGuide: 'Guide',
    guideEyebrow: 'BEGINNER & MARKET GUIDE',
    guideTitle: 'How to use every function & understand the Thai gold market',
    guideTabFuncs: 'App Functions',
    guideTabMarket: 'Thai Gold Market',
    guideHide: 'Hide',
    guideShow: 'Show',
    gFunc1Title: 'Live Quotes & Refresh',
    gFunc1Desc: 'View official GTA 96.5% gold bar and jewelry prices per 1 baht-weight. Click Refresh anytime to fetch the latest announcement.',
    gFunc2Title: 'Decision Radar & Tracker',
    gFunc2Desc: 'Record when you buy or sell. The radar compares newer official quotes and world spot parity, and plays an alert chime when a threshold hits.',
    gFunc3Title: 'Gold-Bar P/L Calculator',
    gFunc3Desc: 'Enter quantity, entry price, buyback quote, and fees — or click Fill from these quotes — to see your exact break-even price and net P/L.',
    gFunc4Title: 'Ask AI & Manual Quote',
    gFunc4Desc: 'Copy a structured market summary in one click for any AI assistant, or test your own verified shop quote using Manual Override.',
    gMkt1Title: '96.5% Purity & 1 Baht-Weight',
    gMkt1Desc: 'Standard Thai physical gold is 96.5% pure (~23.16K). One baht-weight equals 15.244 g for gold bars and 15.16 g for jewelry (4 salung = 1 baht).',
    gMkt2Title: 'Gold Bar vs Jewelry',
    gMkt2Desc: 'Gold bars have a tight buy–sell spread and suit saving or trading. Jewelry adds workmanship fees (kamnet) and uses a tax-basis buyback quote.',
    gMkt3Title: 'How GTA Sets Daily Prices',
    gMkt3Desc: 'The Gold Traders Association updates prices throughout the day based on global XAU/USD spot gold, the USD/THB exchange rate, and local demand.',
    gMkt4Title: 'Shop Perspective & Spread',
    gMkt4Desc: 'Prices are always quoted from the shop’s view: Shop Sells is what you pay to buy, and Shop Buys is what you receive when selling back.',
  },
  my: {
    title: 'ထိုင်းရွှေဈေးကို တစ်နေရာတည်းမှာ ကြည့်ပါ',
    sub: 'နောက်ဆုံး ရွှေဈေးကြေညာချက်၊ ဈေးအတက်အကျနဲ့ အဝယ်အရောင်းမလုပ်ခင် ကုန်ကျမယ့်ပမာဏကို ကြည့်နိုင်တယ်။',
    refresh: 'ဈေးနှုန်း ပြန်စစ်မယ်',
    source: 'အသင်းရဲ့ နေ့စဉ်ဈေးစာမျက်နှာ',
    quotes: 'နောက်ဆုံး ဈေးနှုန်းများ',
    unit: 'ရွှေအလေးချိန် ၁ ဘတ်အတွက် ထိုင်းဘတ်',
    perspective: 'ဈေးနှုန်းတွေက ဆိုင်ဘက်က သတ်မှတ်တာပါ။ ဆိုင်ရောင်းဈေးက ကိုယ်ဝယ်ရမယ့်ဈေး၊ ဆိုင်ဝယ်ဈေးက ကိုယ်ပြန်ရောင်းရမယ့်ဈေးပါ။',
    bar: 'ရွှေတုံး · 96.5%',
    orn: 'ရွှေထည် · 96.5%',
    shopBuys: 'ဆိုင်ဝယ်ဈေး · ကိုယ်ရောင်း',
    shopSells: 'ဆိုင်ရောင်းဈေး · ကိုယ်ဝယ်',
    ornBuy: 'ဆိုင်ဝယ်ဈေး · အခွန်တွက်အခြေခံ',
    decision: 'ရွှေ အဝယ်/အရောင်း ဆုံးဖြတ်ချက်',
    decisionDesc: 'ရွှေတုံး 96.5%',
    spread: 'ရွှေတုံး ဝယ်/ရောင်းဈေးကွာဟချက်',
    marketDirection: 'အရင်ကြေညာချက်နဲ့ နှိုင်းယှဉ်',
    barDirection: 'ရွှေတုံးဈေး · မနေ့ကဈေးနဲ့ နှိုင်းယှဉ်',
    ornDirection: 'ရွှေထည်ဈေး · မနေ့ကဈေးနဲ့ နှိုင်းယှဉ်',
    risk: 'ပြထားတဲ့ဈေးနဲ့ တွက်ထားတာပါ။ ဆိုင်ရဲ့ အပိုအခကြေးငွေ မပါသေးသလို နောက်ဈေးကိုလည်း အာမမခံပါဘူး။',
    calc: 'ရွှေတုံး အမြတ်/အရှုံး တွက်ရန်',
    calcDesc: 'ကိုယ်ဝယ်ခဲ့တဲ့ဈေး၊ ပြန်ရောင်းမယ့်ဈေးနဲ့ စုစုပေါင်း အခကြေးငွေ ထည့်ပါ။ ခန့်မှန်းဈေး မဟုတ်ပါဘူး။',
    qty: 'ရွှေအလေးချိန် (ဘတ်)',
    cost: 'ကိုယ်ဝယ်ခဲ့တဲ့ဈေး (ရွှေ ၁ ဘတ်လျှင်)',
    exit: 'ဆိုင်ပြန်ဝယ်မယ့်ဈေး (ရွှေ ၁ ဘတ်လျှင်)',
    fees: 'စုစုပေါင်း အခကြေးငွေ (ထိုင်းဘတ်)',
    useQuote: 'အပေါ်က ဈေးနှုန်းထည့်မယ်',
    breakeven: 'အရင်းကျေဖို့ ဆိုင်ပြန်ဝယ်ရမယ့်ဈေး (၁ ဘတ်လျှင်)',
    net: 'ခန့်မှန်း အသားတင် အမြတ်/အရှုံး (ထိုင်းဘတ်)',
    chat: 'AI မှာ ဆက်မေးရန်',
    chatDesc: 'ဈေးအချက်အလက်ကို ကူးပြီး ကိုယ်သုံးနေတဲ့ AI မှာ ထည့်မေးပါ။',
    copy: 'AI တွေဆက်မေးဖို့ ကူးရန်',
    manual: 'ရွှေတုံးဈေး ကိုယ်တိုင်ထည့်ရန်',
    manualDesc: 'စစ်ထားတဲ့ဈေးကို ရွှေအလေးချိန် ၁ ဘတ်အတွက် ထိုင်းဘတ်နဲ့ ထည့်ပါ။ ကိုယ်တိုင်ထည့်ထားတဲ့ဈေးလို့ ပြထားမယ်၊ တရားဝင်ဂရပ် မပြောင်းပါဘူး။',
    apply: 'ထည့်ထားတဲ့ဈေးကို သုံးမယ်',
    footer: 'ဈေးကွက်အချက်အလက်နဲ့ တွက်ချက်မှုသာ ဖြစ်ပါတယ်။ ကိုယ်ရေးကိုယ်တာ ရင်းနှီးမြှုပ်နှံမှု အကြံပေးချက် မဟုတ်ပါ။ အရောင်းအဝယ်မလုပ်ခင် ဈေးပြောင်းနိုင်ပါတယ်။',
    loading: 'မူရင်းရင်းမြစ်က ဈေးနှုန်းကို စစ်နေပါတယ်…',
    unavailable: 'တရားဝင် နောက်ဆုံးဈေးကို မရသေးပါ။ မူရင်းစာမျက်နှာမှာ ကြည့်ပါ၊ ဒါမှမဟုတ် စစ်ထားတဲ့ ဆိုင်ဈေး ထည့်ပါ။',
    manualLabel: 'ကိုယ်တိုင်ထည့်ထားတဲ့ဈေး · App က အတည်မပြုထားပါ',
    quoteAsOf: 'ရွှေကုန်သည်များအသင်း ကြေညာချက် · ထိုင်းစံတော်ချိန်',
    old: 'ယခင် ကြေညာချက်ဖြစ်ပါတယ်။ မဝယ်မရောင်းခင် ပြန်စစ်ပါ။',
    up: 'တက်',
    down: 'ကျ',
    flat: 'မပြောင်း',
    bad: 'အပေါင်းတန်ဖိုးနှစ်ခု ထည့်ပါ။ ဆိုင်ရောင်းဈေးက ဆိုင်ဝယ်ဈေးထက် မနည်းရပါ။',
    copied: 'ကူးပြီးပါပြီ။ ကိုယ်သုံးနေတဲ့ AI မှာ ထည့်မေးနိုင်ပါတယ်။',
    errCopy: 'ကူးလို့မရပါ။ အောက်က စာကို ရွေးပြီး ကူးနိုင်ပါတယ်။',
    noQuote: 'အတည်ပြုထားတဲ့ လက်ရှိဈေး မရှိပါ။ ဈေးနှုန်းကို မခန့်မှန်းပါနဲ့။',
    asOf: 'ရက်စွဲ',
    tradeHead: 'အဝယ်/အရောင်း မှတ်တမ်း',
    tradeBuy: 'ဝယ်သည်',
    tradeSell: 'ရောင်းသည်',
    tradeSellHit: 'ရောင်းသင့်သည်',
    tradeBuyHit: 'ဝယ်သင့်',
    tradeSaved: 'ပြထားတဲ့ အသင်းထုတ်ဈေးနဲ့ မှတ်ထားပြီးပါပြီ။',
    tradeVolatile: 'ဘရောက်ဇာက မှတ်တမ်းသိမ်းခွင့်မပေးလို့ ဒီစာမျက်နှာဖွင့်ထားချိန်အတွင်းပဲ မှတ်ထားနိုင်မယ်။',
    tradeHistory: 'နောက်ဆုံး အဝယ်/အရောင်း မှတ်တမ်းများ',
    tradeSafety: 'ပြထားတဲ့ ရွှေတုံးဈေးနဲ့ တွက်ထားတာပါ။ ဆိုင်ရဲ့ အပိုအခကြေးငွေ မပါသေးပါ။',
    tradeLatest: 'နှိုင်းယှဉ်ထားတဲ့ ဆိုင်ဈေး',
    tradeEmpty: 'အဝယ်/အရောင်း မမှတ်ထားသေးပါ။',
    tradeNoQuote: 'မှတ်လို့ရမယ့် အသင်းထုတ်ဈေး မရှိသေးပါ။',
    tradeChecking: 'ဒီနေ့ အသင်းထုတ်ဈေးကို စစ်နေပါတယ်…',
    tradeDifference: 'ရွှေ ၁ ဘတ်လျှင် ဈေးကွာဟချက်',
    tradeSoundBlocked: 'ဒီဘရောက်ဇာက သတိပေးအသံကို ပိတ်ထားပါတယ်။',
    signalWait: 'မဝယ်သင့်သေး',
    signalStale: 'နောက်ဆုံးရထားတဲ့ဈေးနဲ့ အဝယ်/အရောင်းအသစ် မဆုံးဖြတ်သေးပါ။',
    signalNew: 'မှတ်ထားတဲ့ အဝယ်/အရောင်းနောက်ပိုင်း အသင်းထုတ်ဈေးအသစ် မရှိသေးပါ။',
    signalNoHistory: 'နှိုင်းယှဉ်ဖို့ အရင်ဈေး မရသေးပါ။',
    signalNoDrop: 'အရင်ကြေညာချက်ထက် ဈေးကျသလောက်က ဆိုင်ဝယ်/ရောင်းဈေး ကွာဟချက်ထက် မပိုသေးပါ။',
    signalDrop: 'အရင်ကြေညာချက်ထက် ဆိုင်ရောင်းဈေး {x} ဘတ် ကျပြီး၊ ဆိုင်ဝယ်/ရောင်းဈေး ကွာဟချက် {y} ဘတ်ထက် ပိုကျပါတယ်။',
    signalSellReason: 'ဆိုင်ပြန်ဝယ်ဈေးက မင်းဝယ်ခဲ့တဲ့ဈေးထက် ရွှေ ၁ ဘတ်လျှင် {x} ဘတ် ပိုပါတယ်။ အပိုအခကြေးငွေ မပါသေးပါ။',
    signalBuyReason: 'ပြန်ဝယ်ရမယ့်ဈေးက မင်းရောင်းခဲ့တဲ့ဈေးထက် ရွှေ ၁ ဘတ်လျှင် {x} ဘတ် သက်သာတယ်။',
    signalHoldReason: 'ဆိုင်ပြန်ဝယ်ဈေးက မင်းဝယ်ခဲ့တဲ့ဈေးထက် မမြင့်သေးပါ။',
    signalRebuyReason: 'ဆိုင်ရောင်းဈေးက မင်းရောင်းခဲ့တဲ့ဈေးအောက် မရောက်သေးပါ။',
    signalRecord: 'အဝယ်/အရောင်း မှတ်ရန်',
    signalHold: 'မရောင်းသင့်သေး',
    tradePriceTime: 'ဈေးထုတ်ပြန်ချက်ချိန်',
    worldTitle: 'ကမ္ဘာ့ရွှေဈေးနဲ့ ဘတ်ငွေလဲနှုန်း',
    worldSpot: 'ကမ္ဘာ့ရွှေဈေး',
    worldRate: '၁ ဒေါ်လာလျှင် ထိုင်းဘတ်',
    worldValue: 'ကမ္ဘာ့ဈေးနဲ့တွက်တဲ့ ရွှေတုံးတန်ဖိုး',
    worldMethod: 'ရွှေတုံး 96.5%၊ ရွှေအလေးချိန် ၁ ဘတ်လျှင်။ ဆိုင်အပိုကုန်ကျစရိတ် မပါသေးတဲ့ ခန့်မှန်းတန်ဖိုးပါ။',
    worldOld: 'နောက်ဆုံးရ ကမ္ဘာ့ဈေးပါ။ ဝယ်ဖို့ဆုံးဖြတ်ရာမှာ သုံးလောက်အောင် မသစ်သေးပါ။',
    worldNA: 'ကမ္ဘာ့ဈေးနဲ့ တွက်ချက်ဖို့ အချက်အလက် မပြည့်သေးပါ။',
    worldPremium: 'ထိုင်းဆိုင်ရောင်းဈေးက ကမ္ဘာ့ဈေးနဲ့တွက်တဲ့ တန်ဖိုးထက် ဈေးကွာဟချက်တစ်ဆစာထက် ပိုမြင့်နေပါတယ်။',
    worldBuyReason: 'ထိုင်းဈေးနိမ့်လာပြီး ကမ္ဘာ့ဈေးနဲ့ တွက်ထားတဲ့ တန်ဖိုးကို ဆိုင်ဈေးကွာဟချက်စာထက် မကျော်ပါဘူး။',
    worldDeltaLabel: 'ထိုင်းဈေး vs ကမ္ဘာ့ရွှေတန်ဖိုး',
    quickViewLink: 'အကျဉ်းကြည့်ရန်',
    parityGaugeTitle: 'ထိုင်းဆိုင်ရောင်းဈေး vs ကမ္ဘာ့ဈေး နှိုင်းယှဉ်ချက်',
    parityCheap: 'သက်သာ',
    parityFair: 'သင့်တင့်ဘောင်',
    parityHigh: 'ဈေးမြင့်နေ',
    parityWorldCol: 'ကမ္ဘာ့ရွှေတန်ဖိုး',
    parityLocalCol: 'လက်ရှိ ထိုင်းဆိုင်ဈေး',
    parityLimitCol: 'သင့်တင့်အမြင့်ဆုံးဘောင်',
    parityStatusCheap: 'ကမ္ဘာ့ဈေးအောက် (သက်သာ)',
    parityStatusFair: 'သင့်တင့်သောဈေးဘောင်',
    parityStatusHigh: 'သင့်တင့်ဘောင်ထက် ကျော်နေ',
    parityExpCheap: 'လက်ရှိ ထိုင်းဆိုင်ရောင်းဈေး ({local}) က ကမ္ဘာ့ရွှေတန်ဖိုး ({world}) ထက် {gap} THB သက်သာနေပါတယ်။',
    parityExpFair: 'လက်ရှိ ထိုင်းဆိုင်ရောင်းဈေး ({local}) က သင့်တင့်သောဈေးဘောင် ({world} – {limit} THB) အတွင်းမှာ ရှိနေပါတယ်။',
    parityExpHigh: 'လက်ရှိ ထိုင်းဆိုင်ရောင်းဈေး ({local}) က ကမ္ဘာ့ရွှေတန်ဖိုး ({world}) ထက် +{gap} THB မြင့်ပြီး သင့်တင့်ဘောင် ({limit}) ထက် {over} THB ကျော်နေပါတယ်။',
    audioStandby: 'သတိပေးအသံ အသင့်',
    audioArmed: 'အသံဖွင့်ထားသည်',
    engineLive: 'အမြဲ Active ဖြစ်နေသည်',
    navHome: 'ပင်မ',
    navGuide: 'လမ်းညွှန်',
    guideEyebrow: 'အသုံးပြုပုံ နှင့် ဈေးကွက်လမ်းညွှန်',
    guideTitle: 'Function များ အသုံးပြုပုံ နှင့် ထိုင်းရွှေဈေးကွက် သိကောင်းစရာ',
    guideTabFuncs: 'Function များ ရှင်းလင်းချက်',
    guideTabMarket: 'ထိုင်းရွှေဈေးကွက် အကြောင်း',
    guideHide: 'ပိတ်ထားမယ်',
    guideShow: 'ဖွင့်ကြည့်မယ်',
    gFunc1Title: 'နောက်ဆုံးဈေးနှုန်း နှင့် ပြန်စစ်ခြင်း',
    gFunc1Desc: 'ထိုင်းရွှေအသင်း (GTA) ရဲ့ 96.5% ရွှေတုံးနဲ့ ရွှေထည်ဈေးကို ၁ ဘတ်အလေးချိန်အလိုက် ကြည့်နိုင်ပြီး ဈေးနှုန်းပြန်စစ်မယ် ခလုတ်နဲ့ အသစ်ဆွဲနိုင်ပါတယ်။',
    gFunc2Title: 'ဆုံးဖြတ်ချက် နှင့် မှတ်တမ်း',
    gFunc2Desc: 'ဝယ်သည်/ရောင်းသည် နှိပ်မှတ်ထားရင် နောက်ထွက်တဲ့ အသင်းဈေးနဲ့ ကမ္ဘာ့ရွှေဈေးကို ယှဉ်တွက်ပြီး ဝယ်သင့်/ရောင်းသင့်အချိန်မှာ သတိပေးအသံပါ မြည်ပေးပါတယ်။',
    gFunc3Title: 'အမြတ်/အရှုံး တွက်စက်',
    gFunc3Desc: 'အလေးချိန်၊ ဝယ်ဈေး၊ ဆိုင်ပြန်ဝယ်ဈေးနဲ့ အခကြေးငွေထည့်ပြီး (သို့မဟုတ် အပေါ်ကဈေးထည့်မယ် နှိပ်ပြီး) အရင်းကျေဈေးနဲ့ အသားတင်အမြတ်/အရှုံးကို တွက်နိုင်ပါတယ်။',
    gFunc4Title: 'AI မှာမေးရန် နှင့် ကိုယ်တိုင်ဈေးထည့်ရန်',
    gFunc4Desc: 'လက်ရှိဈေးအချက်အလက်ကို တစ်ချက်နှိပ်ကူးပြီး AI မှာ ဆက်မေးနိုင်သလို၊ ကိုယ်သိထားတဲ့ ဆိုင်ဈေးကို Manual ထည့်ပြီးလည်း စမ်းတွက်နိုင်ပါတယ်။',
    gMkt1Title: '96.5% ရွှေအရည်အသွေး နှင့် ၁ ဘတ်သား',
    gMkt1Desc: 'ထိုင်းရွှေစံနှုန်းက 96.5% (~23.16K) ဖြစ်ပါတယ်။ ရွှေတုံး ၁ ဘတ် = 15.244 ဂရမ်၊ ရွှေထည် ၁ ဘတ် = 15.16 ဂရမ်ရှိပြီး ၁ ဘတ်မှာ ၄ စလွန်း (Salung) ရှိပါတယ်။',
    gMkt2Title: 'ရွှေတုံး နှင့် ရွှေထည် ကွာခြားချက်',
    gMkt2Desc: 'ရွှေတုံးက ဝယ်/ရောင်းဈေးကွာဟချက် (Spread) နည်းလို့ စုဆောင်း/အရောင်းအဝယ်လုပ်ဖို့ သင့်တော်ပြီး၊ ရွှေထည်မှာတော့ လက်ခ (กำเหน็จ) နဲ့ အခွန်တွက်အခြေခံဈေး ပါဝင်ပါတယ်။',
    gMkt3Title: 'GTA နေ့စဉ်ဈေး သတ်မှတ်ပုံ',
    gMkt3Desc: 'ထိုင်းရွှေကုန်သည်များအသင်း (GTA) က ကမ္ဘာ့ရွှေဈေး (XAU/USD)၊ USD/THB ငွေလဲနှုန်းနဲ့ ပြည်တွင်းဈေးကွက်အပေါ် မူတည်ပြီး တစ်နေ့အတွင်း အကြိမ်ကြိမ် ကြေညာပါတယ်။',
    gMkt4Title: 'ဆိုင်ဘက်အမြင် နှင့် ဈေးကွာဟချက်',
    gMkt4Desc: 'ဈေးနှုန်းတွေကို ဆိုင်ဘက်က ရေးထားတာပါ — "ဆိုင်ရောင်းဈေး" က ကိုယ်ဝယ်ရမယ့်ဈေး၊ "ဆိုင်ဝယ်ဈေး" က ကိုယ်ပြန်ရောင်းရမယ့်ဈေး ဖြစ်ပါတယ်။',
  },
};

/* ==========================================================================
   Thailand Seasons & Festivals Dynamic Theme Engine (Asia/Bangkok calendar)
   ========================================================================== */
const THAI_THEMES = {
  'new-year': {
    kickerEn: 'HAPPY NEW YEAR · THAILAND',
    kickerMy: 'နှစ်သစ်ကူး ပွဲတော် · ထိုင်းနိုင်ငံ',
    pillEn: "LET'S CELEBRATE · THAI GOLD 96.5%",
    pillMy: 'နှစ်သစ်ရွှေဈေး · ထိုင်းရွှေ 96.5%',
    badgeEn: 'New Year Festival',
    badgeMy: 'နှစ်သစ်ကူးပွဲတော်',
  },
  'chinese-new-year': {
    kickerEn: 'CHINESE NEW YEAR · YAOWARAT',
    kickerMy: 'တရုတ်နှစ်သစ်ကူး ပွဲတော် · ယောင်ဝရတ်',
    pillEn: 'PROSPEROUS GOLD · 96.5% BULLION',
    pillMy: 'မင်္ဂလာနှစ်သစ် · ရွှေတုံး 96.5%',
    badgeEn: 'Chinese New Year',
    badgeMy: 'တရုတ်နှစ်သစ်ကူး',
  },
  songkran: {
    kickerEn: 'HAPPY SONGKRAN · THAI NEW YEAR',
    kickerMy: 'ထိုင်း သင်္ကြန် နှစ်သစ်ကူး ပွဲတော်',
    pillEn: 'SAWADEE PEE MAI · THAI GOLD 96.5%',
    pillMy: 'သင်္ကြန်နှစ်သစ် · ထိုင်းရွှေ 96.5%',
    badgeEn: 'Songkran Festival',
    badgeMy: 'သင်္ကြန်ပွဲတော်',
  },
  'mothers-day': {
    kickerEn: "THAI MOTHER'S DAY · WAN MAE",
    kickerMy: 'ထိုင်း အမေများနေ့ ပွဲတော်',
    pillEn: 'JASMINE & GOLD · THAILAND 96.5%',
    pillMy: 'အမေများနေ့ · ထိုင်းရွှေ 96.5%',
    badgeEn: "Mother's Day",
    badgeMy: 'အမေများနေ့',
  },
  'loy-krathong': {
    kickerEn: 'LOY KRATHONG & YI PENG',
    kickerMy: 'လွိုင်ကထုံး မီးမျှောပွဲတော်',
    pillEn: 'FESTIVAL OF LIGHTS · GOLD 96.5%',
    pillMy: 'မီးထွန်းပွဲတော် · ထိုင်းရွှေ 96.5%',
    badgeEn: 'Loy Krathong',
    badgeMy: 'လွိုင်ကထုံးပွဲတော်',
  },
  'fathers-day': {
    kickerEn: "THAILAND NATIONAL & FATHER'S DAY",
    kickerMy: 'ထိုင်း အမျိုးသားနေ့ နှင့် အဖေများနေ့',
    pillEn: 'ROYAL GOLD DESK · THAILAND 96.5%',
    pillMy: 'အမျိုးသားနေ့ · ထိုင်းရွှေ 96.5%',
    badgeEn: "National / Father's Day",
    badgeMy: 'အမျိုးသားနေ့ / အဖေများနေ့',
  },
  'season-hot': {
    kickerEn: 'THAILAND HOT SEASON',
    kickerMy: 'ထိုင်း နွေရာသီ ရွှေဈေးကွက်',
    pillEn: 'SUMMER BULLION DESK · 96.5%',
    pillMy: 'နွေရာသီ · ထိုင်းရွှေ 96.5%',
    badgeEn: 'Hot Season (Mar–May)',
    badgeMy: 'နွေရာသီ',
  },
  'season-rainy': {
    kickerEn: 'THAILAND RAINY SEASON',
    kickerMy: 'ထိုင်း မိုးရာသီ ရွှေဈေးကွက်',
    pillEn: 'MONSOON BULLION DESK · 96.5%',
    pillMy: 'မိုးရာသီ · ထိုင်းရွှေ 96.5%',
    badgeEn: 'Rainy Season (Jun–Oct)',
    badgeMy: 'မိုးရာသီ',
  },
  'season-cool': {
    kickerEn: 'THAILAND COOL SEASON',
    kickerMy: 'ထိုင်း ဆောင်းရာသီ ရွှေဈေးကွက်',
    pillEn: 'WINTER BULLION DESK · 96.5%',
    pillMy: 'ဆောင်းရာသီ · ထိုင်းရွှေ 96.5%',
    badgeEn: 'Cool Season (Nov–Feb)',
    badgeMy: 'ဆောင်းရာသီ',
  },
};

function getDeviceDateParts(now = new Date()) {
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const dayNum = now.getDate();
  const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(now).toUpperCase();
  const monthLong = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(now).toUpperCase();

  return { year, month, day: dayNum, weekday, monthLong, beYear: year + 543 };
}

/* Dynamic hero corner & flank decorations tailored to each Thai festival & season */
function buildSeasonalDecoMarkup(themeKey) {
  switch (themeKey) {
    case 'new-year': {
      const burst = (cx, cy, r, cls) => {
        const rays = [];
        const sparks = [];
        for (let i = 0; i < 12; i++) {
          const ang = (i * Math.PI) / 6;
          const x1 = (cx + Math.cos(ang) * (r * 0.22)).toFixed(1);
          const y1 = (cy + Math.sin(ang) * (r * 0.22)).toFixed(1);
          const x2 = (cx + Math.cos(ang) * r).toFixed(1);
          const y2 = (cy + Math.sin(ang) * r).toFixed(1);
          const sx = (cx + Math.cos(ang + 0.26) * (r * 0.72)).toFixed(1);
          const sy = (cy + Math.sin(ang + 0.26) * (r * 0.72)).toFixed(1);
          rays.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`);
          sparks.push(`<circle cx="${x2}" cy="${y2}" r="2.2"/><circle cx="${sx}" cy="${sy}" r="1.4"/>`);
        }
        return `<g class="fw-burst ${cls}" style="transform-origin:${cx}px ${cy}px">
          <circle class="fw-core" cx="${cx}" cy="${cy}" r="${(r * 0.14).toFixed(1)}" fill="var(--accent-light)"/>
          <g class="fw-rays" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round">${rays.join('')}</g>
          <g class="fw-sparks" fill="var(--accent-light)">${sparks.join('')}</g>
        </g>`;
      };
      return `<svg class="deco-svg fw-scene" viewBox="0 0 1100 380" preserveAspectRatio="xMidYMin slice">
        ${burst(145, 102, 52, 'fw-1')}
        ${burst(952, 114, 56, 'fw-2')}
        ${burst(224, 248, 38, 'fw-3')}
        ${burst(882, 256, 42, 'fw-4')}
        <g class="fw-twinkles" fill="var(--accent-light)">
          <path class="fw-star fw-s1" d="M258 68l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5z"/>
          <path class="fw-star fw-s2" d="M846 72l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5z"/>
          <path class="fw-star fw-s3" d="M112 204l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>
          <path class="fw-star fw-s4" d="M982 212l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>
        </g>
      </svg>`;
    }

    case 'chinese-new-year':
      return `<svg class="deco-svg" viewBox="0 0 1100 380" preserveAspectRatio="xMidYMin slice">
        <!-- Swinging Hanging Lanterns Left & Right -->
        <g transform="translate(144,44)">
          <g class="cny-swing cny-swing-1" style="transform-origin:0px 0px">
            <line x1="0" y1="0" x2="0" y2="18" stroke="var(--accent)" stroke-width="2"/>
            <rect x="-10" y="16" width="20" height="5" rx="2" fill="var(--accent)"/>
            <ellipse cx="0" cy="40" rx="22" ry="20" fill="rgba(220,38,38,0.5)" stroke="var(--accent)" stroke-width="1.8"/>
            <ellipse cx="0" cy="40" rx="10" ry="20" fill="none" stroke="var(--accent)" stroke-opacity="0.65" stroke-width="1.2"/>
            <rect x="-8" y="58" width="16" height="5" rx="2" fill="var(--accent)"/>
            <path d="M-4 63v14M0 63v18M4 63v14" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round"/>
          </g>
        </g>
        <g transform="translate(947,58)">
          <g class="cny-swing cny-swing-2" style="transform-origin:0px 0px">
            <line x1="0" y1="0" x2="0" y2="16" stroke="var(--accent)" stroke-width="2"/>
            <rect x="-9" y="14" width="18" height="4.5" rx="2" fill="var(--accent)"/>
            <ellipse cx="0" cy="36" rx="20" ry="18" fill="rgba(220,38,38,0.5)" stroke="var(--accent)" stroke-width="1.8"/>
            <ellipse cx="0" cy="36" rx="9" ry="18" fill="none" stroke="var(--accent)" stroke-opacity="0.65" stroke-width="1.2"/>
            <rect x="-7" y="52" width="14" height="4.5" rx="2" fill="var(--accent)"/>
            <path d="M-4 56v12M0 56v16M4 56v12" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round"/>
          </g>
        </g>
        <!-- Drifting Auspicious Clouds -->
        <g fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round" opacity="0.7">
          <path class="cny-cloud cny-cloud-l" d="M148 252c12-16 34-16 44 0 10-8 26-4 28 10 10 2 14 14 4 20H140c-12-4-10-24 8-30z"/>
          <path class="cny-cloud cny-cloud-r" d="M845 248c12-16 34-16 44 0 10-8 26-4 28 10 10 2 14 14 4 20H837c-12-4-10-24 8-30z"/>
        </g>
        <!-- Glinting Lucky Gold Coins -->
        <g fill="none" stroke="var(--accent-light)" stroke-width="1.7">
          <g transform="translate(255,108)">
            <g class="cny-coin cny-coin-1" style="transform-origin:0px 0px">
              <circle cx="0" cy="0" r="14"/><rect x="-5" y="-5" width="10" height="10"/>
            </g>
          </g>
          <g transform="translate(855,182)">
            <g class="cny-coin cny-coin-2" style="transform-origin:0px 0px">
              <circle cx="0" cy="0" r="12"/><rect x="-4.5" y="-4.5" width="9" height="9"/>
            </g>
          </g>
        </g>
      </svg>`;

    case 'songkran':
      return `<svg class="deco-svg" viewBox="0 0 1100 380" preserveAspectRatio="xMidYMin slice">
        <!-- Falling Aqua Splash Droplets -->
        <g fill="var(--accent)" fill-opacity="0.38" stroke="var(--accent-light)" stroke-width="1.6">
          <path class="sk-drop sk-d1" d="M135 42c7 12 13 21 13 29a13 13 0 1 1-26 0c0-8 6-17 13-29z"/>
          <path class="sk-drop sk-d2" d="M222 86c5 9 9 15 9 21a9 9 0 1 1-18 0c0-6 4-12 9-21z"/>
          <path class="sk-drop sk-d3" d="M955 56c7 12 13 21 13 29a13 13 0 1 1-26 0c0-8 6-17 13-29z"/>
          <path class="sk-drop sk-d4" d="M876 112c5 9 9 15 9 21a9 9 0 1 1-18 0c0-6 4-12 9-21z"/>
        </g>
        <!-- Expanding Water Splash Ripples -->
        <g fill="none" stroke="var(--accent-light)" stroke-width="1.6">
          <g transform="translate(165,266)">
            <ellipse class="sk-ripple sk-r1" style="transform-origin:0px 0px" cx="0" cy="0" rx="44" ry="12"/>
            <ellipse class="sk-ripple sk-r2" style="transform-origin:0px 0px" cx="0" cy="0" rx="28" ry="8"/>
          </g>
          <g transform="translate(922,268)">
            <ellipse class="sk-ripple sk-r3" style="transform-origin:0px 0px" cx="0" cy="0" rx="48" ry="13"/>
            <ellipse class="sk-ripple sk-r4" style="transform-origin:0px 0px" cx="0" cy="0" rx="30" ry="8.5"/>
          </g>
        </g>
        <!-- Fluttering Dok Khun Golden Shower Blossoms -->
        <g fill="var(--secondary)" opacity="0.88">
          <g transform="translate(188,188)">
            <g class="sk-petal sk-p1" style="transform-origin:0px 0px">
              <circle cx="0" cy="-7" r="4"/><circle cx="7" cy="-2" r="4"/><circle cx="4" cy="6" r="4"/><circle cx="-4" cy="6" r="4"/><circle cx="-7" cy="-2" r="4"/><circle cx="0" cy="0" r="2.5" fill="#fff"/>
            </g>
          </g>
          <g transform="translate(914,192)">
            <g class="sk-petal sk-p2" style="transform-origin:0px 0px">
              <circle cx="0" cy="-7" r="4"/><circle cx="7" cy="-2" r="4"/><circle cx="4" cy="6" r="4"/><circle cx="-4" cy="6" r="4"/><circle cx="-7" cy="-2" r="4"/><circle cx="0" cy="0" r="2.5" fill="#fff"/>
            </g>
          </g>
        </g>
      </svg>`;

    case 'mothers-day':
      return `<svg class="deco-svg" viewBox="0 0 1100 380" preserveAspectRatio="xMidYMin slice">
        <!-- Soft Sapphire Garland Arcs -->
        <g fill="none" stroke="var(--accent)" stroke-width="1.5" opacity="0.58">
          <path d="M90 120c35-40 95-40 130 0"/>
          <path d="M880 250c35 40 95 40 130 0"/>
        </g>
        <!-- Serenely Floating & Rotating White Jasmine Blossoms -->
        <g fill="#FFFFFF" stroke="var(--accent-light)" stroke-width="1">
          <g transform="translate(136,98)">
            <g class="md-jasmine md-j1" style="transform-origin:0px 0px">
              <circle cx="0" cy="-9" r="5"/><circle cx="8.5" cy="-3" r="5"/><circle cx="5.5" cy="7" r="5"/><circle cx="-5.5" cy="7" r="5"/><circle cx="-8.5" cy="-3" r="5"/><circle cx="0" cy="0" r="3.2" fill="var(--secondary)"/>
            </g>
          </g>
          <g transform="translate(194,248)">
            <g class="md-jasmine md-j2" style="transform-origin:0px 0px">
              <circle cx="0" cy="-8" r="4.5"/><circle cx="7.5" cy="-2.5" r="4.5"/><circle cx="5" cy="6" r="4.5"/><circle cx="-5" cy="6" r="4.5"/><circle cx="-7.5" cy="-2.5" r="4.5"/><circle cx="0" cy="0" r="2.8" fill="var(--secondary)"/>
            </g>
          </g>
          <g transform="translate(946,104)">
            <g class="md-jasmine md-j3" style="transform-origin:0px 0px">
              <circle cx="0" cy="-9" r="5"/><circle cx="8.5" cy="-3" r="5"/><circle cx="5.5" cy="7" r="5"/><circle cx="-5.5" cy="7" r="5"/><circle cx="-8.5" cy="-3" r="5"/><circle cx="0" cy="0" r="3.2" fill="var(--secondary)"/>
            </g>
          </g>
          <g transform="translate(914,260)">
            <g class="md-jasmine md-j4" style="transform-origin:0px 0px">
              <circle cx="0" cy="-8" r="4.5"/><circle cx="7.5" cy="-2.5" r="4.5"/><circle cx="5" cy="6" r="4.5"/><circle cx="-5" cy="6" r="4.5"/><circle cx="-7.5" cy="-2.5" r="4.5"/><circle cx="0" cy="0" r="2.8" fill="var(--secondary)"/>
            </g>
          </g>
        </g>
        <!-- Pearl Glow Sparkles -->
        <g fill="var(--accent-light)">
          <path class="fw-star fw-s1" d="M244 86l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5z"/>
          <path class="fw-star fw-s3" d="M858 196l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5z"/>
        </g>
      </svg>`;

    case 'loy-krathong':
      return `<svg class="deco-svg" viewBox="0 0 1100 380" preserveAspectRatio="xMidYMin slice">
        <!-- Rising Yi Peng Sky Lanterns with Flickering Candlelight -->
        <g transform="translate(116,130)">
          <g class="lk-rise lk-l1">
            <path d="M12 0h26l8 38c0 8-8 14-21 14S4 46 4 38z" fill="rgba(251,146,60,0.34)" stroke="var(--secondary)" stroke-width="1.8"/>
            <ellipse cx="25" cy="52" rx="13" ry="3.5" fill="none" stroke="var(--secondary-light)" stroke-width="1.4"/>
            <circle class="lk-flicker" cx="25" cy="40" r="6" fill="#FFFBEB"/>
          </g>
        </g>
        <g transform="translate(212,185) scale(0.76)">
          <g class="lk-rise lk-l2">
            <path d="M12 0h26l8 38c0 8-8 14-21 14S4 46 4 38z" fill="rgba(251,191,36,0.3)" stroke="var(--secondary)" stroke-width="1.8"/>
            <circle class="lk-flicker" cx="25" cy="40" r="6" fill="#FFFBEB"/>
          </g>
        </g>
        <g transform="translate(920,145)">
          <g class="lk-rise lk-l3">
            <path d="M12 0h26l8 38c0 8-8 14-21 14S4 46 4 38z" fill="rgba(251,146,60,0.34)" stroke="var(--secondary)" stroke-width="1.8"/>
            <ellipse cx="25" cy="52" rx="13" ry="3.5" fill="none" stroke="var(--secondary-light)" stroke-width="1.4"/>
            <circle class="lk-flicker" cx="25" cy="40" r="6" fill="#FFFBEB"/>
          </g>
        </g>
        <g transform="translate(845,205) scale(0.72)">
          <g class="lk-rise lk-l4">
            <path d="M12 0h26l8 38c0 8-8 14-21 14S4 46 4 38z" fill="rgba(251,191,36,0.3)" stroke="var(--secondary)" stroke-width="1.8"/>
            <circle class="lk-flicker" cx="25" cy="40" r="6" fill="#FFFBEB"/>
          </g>
        </g>
        <!-- Shimmering River Wave Ripples & Twinkling Night Stars -->
        <g fill="none" stroke="var(--secondary)" stroke-width="1.6" stroke-linecap="round">
          <path class="lk-wave" d="M98 282c22-7 40 7 62 0s40 7 62 0"/>
          <path class="lk-wave lk-wave-2" d="M862 280c22-7 40 7 62 0s40 7 62 0"/>
        </g>
        <g fill="var(--secondary-light)">
          <path class="fw-star fw-s1" d="M258 76l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5z"/>
          <path class="fw-star fw-s3" d="M876 88l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5z"/>
        </g>
      </svg>`;

    case 'fathers-day':
      return `<svg class="deco-svg" viewBox="0 0 1100 380" preserveAspectRatio="xMidYMin slice">
        <!-- Slowly Rotating Royal Marigold Sunbursts -->
        <g transform="translate(150,102)">
          <g class="fd-spin" style="transform-origin:0px 0px" stroke="var(--accent)" fill="none" stroke-width="1.8" opacity="0.82">
            <circle cx="0" cy="0" r="16"/>
            <circle cx="0" cy="0" r="7" fill="var(--accent-bg)"/>
            <path d="M0-28v8M0 20v8M-28 0h8M20 0h8M-20-20l6 6M14 14l6 6M20-20l-6 6M-14 14l-6 6"/>
          </g>
        </g>
        <g transform="translate(948,242)">
          <g class="fd-spin fd-spin-rev" style="transform-origin:0px 0px" stroke="var(--accent)" fill="none" stroke-width="1.8" opacity="0.82">
            <circle cx="0" cy="0" r="18"/>
            <circle cx="0" cy="0" r="8" fill="var(--accent-bg)"/>
            <path d="M0-30v8M0 22v8M-30 0h8M22 0h8M-21-21l6 6M15 15l6 6M21-21l-6 6M-15 15l-6 6"/>
          </g>
        </g>
        <!-- Pulsing Sovereign Diamond Motifs -->
        <g fill="none" stroke="var(--accent-light)" stroke-width="1.5">
          <g transform="translate(235,250)">
            <g class="fd-pulse" style="transform-origin:0px 0px">
              <polygon points="0,-16 16,0 0,16 -16,0"/>
              <polygon points="0,-8 8,0 0,8 -8,0"/>
            </g>
          </g>
          <g transform="translate(870,111)">
            <g class="fd-pulse fd-pulse-2" style="transform-origin:0px 0px">
              <polygon points="0,-16 16,0 0,16 -16,0"/>
              <polygon points="0,-8 8,0 0,8 -8,0"/>
            </g>
          </g>
        </g>
      </svg>`;

    case 'season-hot':
      return `<svg class="deco-svg" viewBox="0 0 1100 380" preserveAspectRatio="xMidYMin slice">
        <!-- Rotating Radiant Solar Orbs -->
        <g transform="translate(148,98)">
          <g class="hot-sun" style="transform-origin:0px 0px" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.82">
            <circle cx="0" cy="0" r="15" fill="rgba(245,158,11,0.24)"/>
            <path d="M0-28v8M0 20v8M-28 0h8M20 0h8M-19-19l5.5 5.5M13.5 13.5l5.5 5.5M19-19l-5.5 5.5M-13.5 13.5l-5.5 5.5"/>
          </g>
        </g>
        <g transform="translate(944,252)">
          <g class="hot-sun hot-sun-2" style="transform-origin:0px 0px" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.72">
            <circle cx="0" cy="0" r="12" fill="rgba(245,158,11,0.2)"/>
            <path d="M0-23v6M0 17v6M-23 0h6M17 0h6M-16-16l4.5 4.5M11.5 11.5l4.5 4.5M16-16l-4.5 4.5M-11.5 11.5l-4.5 4.5"/>
          </g>
        </g>
        <!-- Shimmering Tropical Heat-Wave Ripples -->
        <g fill="none" stroke="var(--secondary-light)" stroke-width="1.7" stroke-linecap="round">
          <path class="hot-wave hot-w1" d="M118 250q20-12 40 0t40 0 40 0"/>
          <path class="hot-wave hot-w2" d="M134 268q20-12 40 0t40 0"/>
          <path class="hot-wave hot-w1" d="M854 105q20-12 40 0t40 0 40 0"/>
          <path class="hot-wave hot-w2" d="M874 123q20-12 40 0t40 0"/>
        </g>
      </svg>`;

    case 'season-rainy':
      return `<svg class="deco-svg" viewBox="0 0 1100 380" preserveAspectRatio="xMidYMin slice">
        <!-- Continuously Falling Diagonal Rain Streaks -->
        <g stroke="var(--accent)" stroke-width="2" stroke-linecap="round">
          <line class="rain-fall rf-1" x1="112" y1="34" x2="94" y2="70"/>
          <line class="rain-fall rf-2" x1="152" y1="24" x2="130" y2="68"/>
          <line class="rain-fall rf-3" x1="194" y1="44" x2="174" y2="82"/>
          <line class="rain-fall rf-4" x1="234" y1="30" x2="218" y2="62"/>
          <line class="rain-fall rf-2" x1="892" y1="38" x2="872" y2="76"/>
          <line class="rain-fall rf-1" x1="936" y1="22" x2="914" y2="66"/>
          <line class="rain-fall rf-4" x1="978" y1="46" x2="958" y2="84"/>
        </g>
        <!-- Expanding Rain Puddle Ripples -->
        <g fill="none" stroke="var(--accent-light)" stroke-width="1.5">
          <g transform="translate(176,264)">
            <ellipse class="sk-ripple sk-r1" style="transform-origin:0px 0px" cx="0" cy="0" rx="46" ry="12"/>
            <ellipse class="sk-ripple sk-r2" style="transform-origin:0px 0px" cx="0" cy="0" rx="26" ry="7"/>
          </g>
          <g transform="translate(920,266)">
            <ellipse class="sk-ripple sk-r3" style="transform-origin:0px 0px" cx="0" cy="0" rx="48" ry="13"/>
            <ellipse class="sk-ripple sk-r4" style="transform-origin:0px 0px" cx="0" cy="0" rx="28" ry="7.5"/>
          </g>
        </g>
        <!-- Gently Falling Dewdrops -->
        <g fill="var(--accent)" fill-opacity="0.34" stroke="var(--accent-light)" stroke-width="1.5">
          <path class="sk-drop sk-d1" d="M168 136c6 10 11 18 11 25a11 11 0 1 1-22 0c0-7 5-15 11-25z"/>
          <path class="sk-drop sk-d3" d="M915 144c6 10 11 18 11 25a11 11 0 1 1-22 0c0-7 5-15 11-25z"/>
        </g>
      </svg>`;

    case 'season-cool':
    default:
      return `<svg class="deco-svg" viewBox="0 0 1100 380" preserveAspectRatio="xMidYMin slice">
        <!-- Gently Falling & Spinning Winter Snowflakes -->
        <g transform="translate(148,92)">
          <g class="cool-flake cf-1" style="transform-origin:0px 0px" stroke="var(--accent-light)" stroke-width="1.7" stroke-linecap="round">
            <line x1="0" y1="-22" x2="0" y2="22"/><line x1="-22" y1="0" x2="22" y2="0"/>
            <line x1="-15" y1="-15" x2="15" y2="15"/><line x1="15" y1="-15" x2="-15" y2="15"/>
            <circle cx="0" cy="0" r="5" fill="var(--bg)"/>
          </g>
        </g>
        <g transform="translate(228,180) scale(0.72)">
          <g class="cool-flake cf-2" style="transform-origin:0px 0px" stroke="var(--secondary-light)" stroke-width="1.7" stroke-linecap="round">
            <line x1="0" y1="-20" x2="0" y2="20"/><line x1="-20" y1="0" x2="20" y2="0"/>
            <line x1="-14" y1="-14" x2="14" y2="14"/><line x1="14" y1="-14" x2="-14" y2="14"/>
            <circle cx="0" cy="0" r="4.5" fill="var(--bg)"/>
          </g>
        </g>
        <g transform="translate(942,104)">
          <g class="cool-flake cf-3" style="transform-origin:0px 0px" stroke="var(--accent-light)" stroke-width="1.7" stroke-linecap="round">
            <line x1="0" y1="-24" x2="0" y2="24"/><line x1="-24" y1="0" x2="24" y2="0"/>
            <line x1="-17" y1="-17" x2="17" y2="17"/><line x1="17" y1="-17" x2="-17" y2="17"/>
            <circle cx="0" cy="0" r="5.5" fill="var(--bg)"/>
          </g>
        </g>
        <g transform="translate(874,206) scale(0.76)">
          <g class="cool-flake cf-4" style="transform-origin:0px 0px" stroke="var(--secondary-light)" stroke-width="1.7" stroke-linecap="round">
            <line x1="0" y1="-20" x2="0" y2="20"/><line x1="-20" y1="0" x2="20" y2="0"/>
            <line x1="-14" y1="-14" x2="14" y2="14"/><line x1="14" y1="-14" x2="-14" y2="14"/>
            <circle cx="0" cy="0" r="4.5" fill="var(--bg)"/>
          </g>
        </g>
        <!-- Twinkling Frost Crystals -->
        <g fill="var(--secondary-light)">
          <path class="fw-star fw-s1" d="M188 262l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5z"/>
          <path class="fw-star fw-s3" d="M918 268l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5z"/>
        </g>
      </svg>`;
  }
}
/* Custom seasonal/festival SVG emblem replacing '0' in the year display */
function buildSeasonalZeroMarkup(themeKey) {
  switch (themeKey) {
    case 'new-year':
      return `<span class="year-brush-zero" aria-label="0">
        <svg viewBox="0 0 140 140" aria-hidden="true">
          <defs>
            <linearGradient id="nyBrushGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FFF5BF"/>
              <stop offset="30%" stop-color="#F1C64D"/>
              <stop offset="60%" stop-color="#C9921E"/>
              <stop offset="85%" stop-color="#FAE084"/>
              <stop offset="100%" stop-color="#8A5A0B"/>
            </linearGradient>
          </defs>
          <!-- Left Sweeping Ribbed Ram Horn -->
          <path d="M56 32C44 10 14 14 9 42c-3 18 9 34 25 32 7-1 11-5 10-9-9 1-16-6-15-17 1-12 11-18 22-11z" fill="url(#nyBrushGold)" stroke="#FFF5BF" stroke-width="1" stroke-linejoin="round"/>
          <g stroke="#1a1408" stroke-opacity="0.45" stroke-width="2.2" stroke-linecap="round">
            <path d="M44 21l-5 10M32 21l-3 11M20 28l3 10M13 41l9 5M14 55l9-2M23 66l7-7"/>
          </g>
          <!-- Right Sweeping Ribbed Ram Horn -->
          <path d="M84 32C96 10 126 14 131 42c3 18-9 34-25 32-7-1-11-5-10-9 9 1 16-6 15-17-1-12-11-18-22-11z" fill="url(#nyBrushGold)" stroke="#FFF5BF" stroke-width="1" stroke-linejoin="round"/>
          <g stroke="#1a1408" stroke-opacity="0.45" stroke-width="2.2" stroke-linecap="round">
            <path d="M96 21l5 10M108 21l3 11M120 28l-3 10M127 41l-9 5M126 55l-9-2M117 66l-7-7"/>
          </g>
          <!-- Left & Right Pointed Ears -->
          <path d="M46 47c-9 0-17 1-20 4 4 6 10 10 18 9" fill="none" stroke="url(#nyBrushGold)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M95 47c10-2 17-3 22-1-4 7-10 12-19 12" fill="url(#nyBrushGold)" opacity="0.88"/>
          <!-- Fluffy Forehead Wool Crest -->
          <path d="M48 44c-4-7 1-15 9-14 3-7 13-9 19-4 7-4 17 0 17 9 6 2 8 10 2 14-5 3-11 1-14-3-4 6-14 7-19 1-5 3-11 2-14-3z" fill="none" stroke="url(#nyBrushGold)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Goat Face Contour -->
          <path d="M45 58c-2 6-5 12-2 17 6 10 12 24 18 35 6 11 19 13 27 4 7-9 10-28 11-45 0-6-1-11-3-16" fill="none" stroke="url(#nyBrushGold)" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Expressive Slanted Eyes -->
          <path d="M51 61c6 1 11 5 13 12-7-1-12-5-13-12z" fill="url(#nyBrushGold)"/>
          <path d="M94 59c-4 5-6 13-5 24-3-8-2-17 5-24z" fill="url(#nyBrushGold)"/>
          <!-- Nose & Smile -->
          <path d="M65 95c4 1 6 3 9 3s5-2 9-3c-2 5-5 8-9 8s-7-3-9-8z" fill="url(#nyBrushGold)"/>
          <path d="M74 102v9M63 107c5 6 17 6 22 0" fill="none" stroke="url(#nyBrushGold)" stroke-width="3" stroke-linecap="round"/>
          <!-- Flowing Curly Beard & Neck Wool -->
          <path d="M42 75c-8 4-9 14-2 19-9 8-12 20-3 27 1 5 4 9 9 8 4-1 7-6 9-11 2 7 6 14 11 15 4 0 7-6 9-12 3 5 6 8 9 7 4-2 5-8 4-13" fill="none" stroke="url(#nyBrushGold)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>`;

    case 'chinese-new-year':
      return `<span class="year-emblem" aria-label="0">
        <img src="/cny-zero.png" alt="0" class="year-emblem-img">
      </span>`;

    case 'songkran':
      return `<span class="year-emblem" aria-label="0">
        <img src="/songkran-zero.png" alt="0" class="year-emblem-img">
      </span>`;

    case 'mothers-day':
      return `<span class="year-emblem" aria-label="0">
        <img src="/mothers-day-zero.png?v=2" alt="0" class="year-emblem-img">
      </span>`;

    case 'loy-krathong':
      return `<span class="year-emblem" aria-label="0">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <radialGradient id="lkMoon" cx="50%" cy="42%" r="55%">
              <stop offset="0%" stop-color="#FFFBEB"/>
              <stop offset="48%" stop-color="#FBBF24"/>
              <stop offset="100%" stop-color="#EA580C"/>
            </radialGradient>
          </defs>
          <circle cx="60" cy="54" r="36" fill="url(#lkMoon)" opacity="0.92"/>
          <path d="M60 22c5 9 8 15 8 20a8 8 0 1 1-16 0c0-5 3-11 8-20z" fill="#FFFBEB"/>
          <path d="M22 76c14-12 28-8 38 4 10-12 24-16 38-4-10 18-24 28-38 28S32 94 22 76z" fill="#FB923C" stroke="#FDE68A" stroke-width="2"/>
          <path d="M34 80c9-8 18-5 26 4 8-9 17-12 26-4-7 13-16 19-26 19s-19-6-26-19z" fill="#FBBF24"/>
          <path d="M24 106c14-4 24 4 36 0s22 4 36 0" fill="none" stroke="#FDE68A" stroke-width="2.2" stroke-linecap="round" opacity="0.75"/>
        </svg>
      </span>`;

    case 'fathers-day':
      return `<span class="year-emblem" aria-label="0">
        <img src="/fathers-day-zero.png?v=2" alt="0" class="year-emblem-img">
      </span>`;

    case 'season-hot':
      return `<span class="year-emblem" aria-label="0">
        <img src="/hot-zero.png" alt="0" class="year-emblem-img">
      </span>`;

    case 'season-rainy':
      return `<span class="year-emblem" aria-label="0">
        <img src="/rainy-zero.png" alt="0" class="year-emblem-img">
      </span>`;

    case 'season-cool':
    default:
      return `<span class="year-emblem" aria-label="0">
        <img src="/cool-zero.png" alt="0" class="year-emblem-img">
      </span>`;
  }
}

function ordinal(n) {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}TH`;
  const mod10 = n % 10;
  if (mod10 === 1) return `${n}ST`;
  if (mod10 === 2) return `${n}ND`;
  if (mod10 === 3) return `${n}RD`;
  return `${n}TH`;
}

function detectThaiFestivalOrSeason({ month, day }) {
  // Major Thai festivals first
  if ((month === 12 && day >= 20) || (month === 1 && day <= 5)) return 'new-year';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 20)) return 'chinese-new-year';
  if (month === 4 && day >= 10 && day <= 18) return 'songkran';
  if (month === 8 && day >= 10 && day <= 14) return 'mothers-day';
  if (month === 11 && day >= 1 && day <= 28) return 'loy-krathong';
  if (month === 12 && day >= 1 && day <= 8) return 'fathers-day';

  // Official 3 Thai seasons
  if (month >= 3 && month <= 5) return 'season-hot';
  if (month >= 6 && month <= 10) return 'season-rainy';
  return 'season-cool';
}

const $ = (id) => document.getElementById(id);
let lang = 'my';
let seasonChoice = 'auto';
let data = null;
let manual = null;
let busy = false;
let seq = 0;

try {
  if (localStorage.goldLanguage === 'en') lang = 'en';
  if (localStorage.goldSeasonTheme && (localStorage.goldSeasonTheme === 'auto' || THAI_THEMES[localStorage.goldSeasonTheme])) {
    seasonChoice = localStorage.goldSeasonTheme;
  }
} catch {}

if (new URLSearchParams(location.search).get('lang') === 'en') lang = 'en';

const t = (k) => L[lang][k] ?? L.en[k] ?? k;
const price = (v) =>
  Number.isFinite(v) ? new Intl.NumberFormat('en-TH', { maximumFractionDigits: 2 }).format(v) : '—';
const signedPrice = (v) => (Number.isFinite(v) ? `${v > 0 ? '+' : ''}${price(v)}` : '—');
const bangkok = (v) =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Bangkok',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(v));
const day = (v) =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Bangkok',
    dateStyle: 'short',
  }).format(new Date(v));
const put = (id, s) => {
  const el = $(id);
  if (el) el.textContent = s;
};
const field = (id) => ($(id).value.trim() === '' ? NaN : Number($(id).value));

function renderCalendarAndFestival() {
  const now = new Date();
  const dp = getDeviceDateParts(now);
  const autoKey = detectThaiFestivalOrSeason(dp);
  const activeKey = seasonChoice === 'auto' ? autoKey : seasonChoice;
  const meta = THAI_THEMES[activeKey] || THAI_THEMES['new-year'];

  document.documentElement.dataset.festival = activeKey;

  const sel = $('seasonSelect');
  if (sel && sel.value !== seasonChoice) sel.value = seasonChoice;

  // Render Monumental Device Year with seasonal font & seasonal '0' emblem
  const yearStr = String(dp.year);
  const renderKey = `${yearStr}|${activeKey}`;
  const yearEl = $('yearDisplay');
  if (yearEl && yearEl.dataset.renderKey !== renderKey) {
    yearEl.dataset.renderKey = renderKey;
    const parts = [];
    let emblemPlaced = false;
    for (const ch of yearStr) {
      if (ch === '0' && !emblemPlaced) {
        emblemPlaced = true;
        parts.push(buildSeasonalZeroMarkup(activeKey));
      } else {
        parts.push(`<span class="year-digit">${ch}</span>`);
      }
    }
    yearEl.innerHTML = parts.join('');
  }

  // Update seasonal/festival hero decorative accents
  const decoEl = $('festivalDeco');
  if (decoEl && decoEl.dataset.themeKey !== activeKey) {
    decoEl.dataset.themeKey = activeKey;
    decoEl.innerHTML = buildSeasonalDecoMarkup(activeKey);
  }

  // Circular Date Coin directly from device local date
  put('coinWeekday', dp.weekday);
  put('coinDay', ordinal(dp.day));
  put('coinMonth', dp.monthLong);

  // Greeting, Speech Pill, Full Device Date & Season Label
  put('festivalGreeting', lang === 'my' ? meta.kickerMy : meta.kickerEn);
  put('festivalBanner', `${lang === 'my' ? meta.pillMy : meta.pillEn} · BE ${dp.beYear}`);
  put('brandSeasonBadge', `${dp.year} · BE ${dp.beYear}`);
  put('seasonBadgeText', lang === 'my' ? meta.badgeMy : meta.badgeEn);

  const fullDate = new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(now);
  put('bangkokFullDate', fullDate);
}

function math() {
  const q = field('qty');
  const c = field('cost');
  const e = field('exit');
  const f = field('fees');
  const ok = q > 0 && q <= 10000 && c > 0 && f >= 0 && [q, c, f].every(Number.isFinite);
  const breakevenVal = ok ? c + f / q : NaN;
  const netVal = ok && e > 0 && Number.isFinite(e) ? (e - c) * q - f : NaN;

  put('be', Number.isFinite(breakevenVal) ? `${price(breakevenVal)} THB` : '—');
  put('net', Number.isFinite(netVal) ? `${signedPrice(netVal)} THB` : '—');

  const readout = $('plReadout');
  const fill = $('plBarFill');
  if (!Number.isFinite(netVal)) {
    readout.dataset.state = 'neutral';
    fill.style.width = '0%';
  } else if (netVal > 0) {
    readout.dataset.state = 'profit';
    const ratio = Math.min(100, Math.max(12, (netVal / (c * q)) * 1000));
    fill.style.width = `${ratio}%`;
  } else if (netVal < 0) {
    readout.dataset.state = 'loss';
    const ratio = Math.min(100, Math.max(12, (Math.abs(netVal) / (c * q)) * 1000));
    fill.style.width = `${ratio}%`;
  } else {
    readout.dataset.state = 'neutral';
    fill.style.width = '50%';
  }
}

function renderTelemetry(x) {
  const spread = x && Number.isFinite(x.sell) && Number.isFinite(x.buy) ? x.sell - x.buy : NaN;
  const ornSpread =
    x && Number.isFinite(x.ornSell) && Number.isFinite(x.ornBuy) ? x.ornSell - x.ornBuy : NaN;

  put('heroSpread', Number.isFinite(spread) ? `${price(spread)} THB` : '—');
  put('barSpreadPill', Number.isFinite(spread) ? `Δ ${price(spread)} THB` : '—');
  put('ornSpreadPill', Number.isFinite(ornSpread) ? `Δ ${price(ornSpread)} THB` : '—');

  const barFill = $('barSpreadFill');
  const ornFill = $('ornSpreadFill');
  if (barFill) {
    barFill.style.width =
      Number.isFinite(spread) && x.sell > 0 ? `${Math.min(100, Math.max(8, (spread / x.sell) * 2800))}%` : '0%';
  }
  if (ornFill) {
    ornFill.style.width =
      Number.isFinite(ornSpread) && x.ornSell > 0
        ? `${Math.min(100, Math.max(10, (ornSpread / x.ornSell) * 1400))}%`
        : '0%';
  }

  const chg = !manual && Number.isFinite(x?.dayChange ?? x?.change) ? (x?.dayChange ?? x?.change) : NaN;
  const badge = $('heroChangeBadge');
  if (Number.isFinite(chg)) {
    const dirKey = chg > 0 ? 'up' : chg < 0 ? 'down' : 'flat';
    const arrow = chg > 0 ? '▲' : chg < 0 ? '▼' : '—';
    put('heroChange', `${arrow} ${t(dirKey)}`);
    badge.textContent = `${signedPrice(chg)} THB`;
    badge.className = `chip ${chg > 0 ? 'chip-up' : chg < 0 ? 'chip-down' : 'chip-accent'}`;
  } else {
    put('heroChange', '—');
    badge.textContent = manual ? 'MANUAL' : '—';
    badge.className = 'chip chip-accent';
  }

  const ornChg =
    !manual && Number.isFinite(x?.ornDayChange ?? x?.dayChange ?? x?.ornChange ?? x?.change)
      ? (x?.ornDayChange ?? x?.dayChange ?? x?.ornChange ?? x?.change)
      : NaN;
  const ornBadge = $('heroOrnChangeBadge');
  if (Number.isFinite(ornChg)) {
    const dirKey = ornChg > 0 ? 'up' : ornChg < 0 ? 'down' : 'flat';
    const arrow = ornChg > 0 ? '▲' : ornChg < 0 ? '▼' : '—';
    put('heroOrnChange', `${arrow} ${t(dirKey)}`);
    ornBadge.textContent = `${signedPrice(ornChg)} THB`;
    ornBadge.className = `chip ${ornChg > 0 ? 'chip-up' : ornChg < 0 ? 'chip-down' : 'chip-accent'}`;
  } else {
    put('heroOrnChange', '—');
    ornBadge.textContent = manual ? 'MANUAL' : '—';
    ornBadge.className = 'chip chip-accent';
  }

  const wVal = data?.world?.indicativeThbPerBahtWeight;
  const delta = x && Number.isFinite(x.sell) && Number.isFinite(wVal) ? x.sell - wVal : NaN;
  put('heroWorldDelta', Number.isFinite(delta) ? `${signedPrice(delta)} THB` : '—');

  const seqText = manual ? 'MANUAL OVERRIDE' : x?.no ? `GTA #${x.no} · 96.5%` : 'GTA 96.5%';
  put('heroSeqLabel', seqText);

  const parityBox = $('parityBox');
  const parityMarker = $('parityMarker');
  const paritySummary = $('paritySummary');
  const leftLabel = $('parityLeftLabel');
  const rightLabel = $('parityRightLabel');
  const localLabel = $('parityLocalPrice');
  const pinTag = $('parityPinPrice');
  const statusBadge = $('parityStatusBadge');
  const explainEl = $('parityExplain');

  if (x && Number.isFinite(x.sell) && Number.isFinite(wVal) && Number.isFinite(spread)) {
    const ceiling = wVal + spread;
    // Map price directly onto the 3 visual zones:
    // 0%–34% = Cheap (below worldVal), 34%–66% = Fair (worldVal..ceiling), 66%–100% = High (above ceiling)
    const span = Math.max(spread, 200);
    let pct;
    let zone;
    if (x.sell <= wVal) {
      zone = 'cheap';
      pct = 34 - Math.min(28, ((wVal - x.sell) / span) * 28);
    } else if (x.sell <= ceiling) {
      zone = 'fair';
      pct = 34 + ((x.sell - wVal) / Math.max(1, ceiling - wVal)) * 32;
    } else {
      zone = 'high';
      pct = 66 + Math.min(28, ((x.sell - ceiling) / span) * 28);
    }
    pct = Math.max(6, Math.min(94, pct));
    parityBox.dataset.zone = zone;
    parityMarker.style.left = `${pct}%`;
    pinTag.textContent = price(x.sell);
    paritySummary.textContent = `${signedPrice(delta)} THB`;
    leftLabel.textContent = `${price(wVal)} THB`;
    localLabel.textContent = `${price(x.sell)} THB`;
    rightLabel.textContent = `${price(ceiling)} THB`;

    if (zone === 'cheap') {
      statusBadge.textContent = t('parityStatusCheap');
      explainEl.textContent = t('parityExpCheap')
        .replace('{local}', `${price(x.sell)} THB`)
        .replace('{world}', `${price(wVal)} THB`)
        .replace('{gap}', price(Math.abs(delta)));
    } else if (zone === 'fair') {
      statusBadge.textContent = t('parityStatusFair');
      explainEl.textContent = t('parityExpFair')
        .replace('{local}', `${price(x.sell)} THB`)
        .replace('{world}', `${price(wVal)}`)
        .replace('{limit}', `${price(ceiling)}`);
    } else {
      statusBadge.textContent = t('parityStatusHigh');
      explainEl.textContent = t('parityExpHigh')
        .replace('{local}', `${price(x.sell)} THB`)
        .replace('{world}', `${price(wVal)} THB`)
        .replace('{limit}', `${price(ceiling)} THB`)
        .replace('{gap}', price(Math.abs(delta)))
        .replace('{over}', price(x.sell - ceiling));
    }
  } else {
    parityBox.dataset.zone = 'neutral';
    parityMarker.style.left = '50%';
    pinTag.textContent = '—';
    paritySummary.textContent = '—';
    leftLabel.textContent = '—';
    localLabel.textContent = '—';
    rightLabel.textContent = '—';
    statusBadge.textContent = '—';
    explainEl.textContent = '';
  }
}

function show() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach((el) => {
    el.textContent = t(el.dataset.t);
  });
  for (const k of ['my', 'en']) {
    $(k).setAttribute('aria-pressed', String(lang === k));
  }

  renderCalendarAndFestival();

  const aiHref = lang === 'en' ? '/ai?lang=en' : '/ai';
  $('aiQuickLink').setAttribute('href', aiHref);
  $('footerAiLink').setAttribute('href', aiHref);

  const x = manual ?? data?.quote;
  const isManual = Boolean(manual);
  const stampWrap = $('stampWrap');
  const liveDot = $('liveDot');
  stampWrap.classList.toggle('is-manual', isManual);
  $('manualActiveBadge').hidden = !isManual;

  const isStaleOrSnapshot =
    isManual ||
    !x ||
    data?.freshness === 'saved_snapshot' ||
    (x?.at && day(x.at) !== day(Date.now()));
  liveDot.classList.toggle('is-warn', Boolean(isStaleOrSnapshot));

  put(
    'stamp',
    manual
      ? t('manualLabel')
      : busy
        ? t('loading')
        : x
          ? `${t('quoteAsOf')} · ${bangkok(x.at)}${
              data?.freshness === 'saved_snapshot'
                ? lang === 'my'
                  ? ' · နောက်ဆုံးသိမ်းထားသောဈေး၊ တိုက်ရိုက်ဈေး မရသေးပါ'
                  : ' · Saved snapshot, live refresh unavailable'
                : day(x.at) !== day(Date.now())
                  ? ` · ${t('old')}`
                  : ''
            }`
          : t('unavailable')
  );

function putPriceAnimated(id, nextText) {
  const el = $(id);
  if (!el) return;
  const changed = el.textContent && el.textContent !== '—' && el.textContent !== nextText;
  el.textContent = nextText;
  if (changed) {
    el.classList.remove('price-flash');
    void el.offsetWidth;
    el.classList.add('price-flash');
  }
}

  putPriceAnimated('bb', price(x?.buy));
  putPriceAnimated('bs', price(x?.sell));
  putPriceAnimated('ob', price(x?.ornBuy));
  putPriceAnimated('os', price(x?.ornSell));
  putPriceAnimated('homeBarBuy', price(x?.buy));
  putPriceAnimated('homeBarSell', price(x?.sell));
  putPriceAnimated('homeOrnBuy', price(x?.ornBuy));
  putPriceAnimated('homeOrnSell', price(x?.ornSell));

  const guideBody = $('guideBody');
  const guideToggle = $('guideToggle');
  if (guideBody && guideToggle) {
    guideToggle.textContent = t(guideBody.hidden ? 'guideShow' : 'guideHide');
  }

  $('use').disabled = !(x && Number.isFinite(x.buy) && Number.isFinite(x.sell));
  $('refresh').classList.toggle('is-spinning', busy);

  renderTelemetry(x);
  math();
  TradeTracker.render();
}

async function refresh(forceFresh = false) {
  const n = ++seq;
  busy = true;
  show();
  try {
    const qs = forceFresh ? `fresh=1&t=${Date.now()}` : `t=${Date.now()}`;
    const r = await fetch(`/api/quotes?${qs}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(12000),
    });
    const result = await r.json();
    if (n === seq && (result?.quote || !data?.quote)) data = result;
  } catch {
    if (n === seq && !data?.quote) data = null;
  }
  if (n === seq) {
    busy = false;
    show();
  }
}

function setLang(k) {
  lang = k;
  try {
    localStorage.goldLanguage = k;
  } catch {}
  put('copied', '');
  put('manualMsg', '');
  show();
}

for (const k of ['my', 'en']) {
  $(k).onclick = () => setLang(k);
}

$('seasonSelect').onchange = (e) => {
  seasonChoice = e.target.value;
  try {
    localStorage.goldSeasonTheme = seasonChoice;
  } catch {}
  renderCalendarAndFestival();
};

function setGuideTab(which) {
  const isFuncs = which === 'funcs';
  $('guideTabFuncs').setAttribute('aria-selected', String(isFuncs));
  $('guideTabMarket').setAttribute('aria-selected', String(!isFuncs));
  $('guidePanelFuncs').hidden = !isFuncs;
  $('guidePanelMarket').hidden = isFuncs;
  if ($('guideBody').hidden) {
    $('guideBody').hidden = false;
    $('guideToggle').setAttribute('aria-expanded', 'true');
    $('guideToggle').textContent = t('guideHide');
  }
}

$('guideTabFuncs').onclick = () => setGuideTab('funcs');
$('guideTabMarket').onclick = () => setGuideTab('market');
$('guideToggle').onclick = () => {
  const body = $('guideBody');
  const nextHidden = !body.hidden;
  body.hidden = nextHidden;
  $('guideToggle').setAttribute('aria-expanded', String(!nextHidden));
  $('guideToggle').textContent = t(nextHidden ? 'guideShow' : 'guideHide');
};

$('refresh').onclick = () => {
  manual = null;
  put('manualMsg', '');
  refresh(true);
};

for (const k of ['qty', 'cost', 'exit', 'fees']) {
  $(k).oninput = math;
}

$('use').onclick = () => {
  const x = manual ?? data?.quote;
  if (x) {
    $('cost').value = x.sell;
    $('exit').value = x.buy;
    math();
  }
};

$('apply').onclick = () => {
  const buy = field('mb');
  const sell = field('ms');
  if (!Number.isFinite(buy) || !Number.isFinite(sell) || buy <= 0 || sell < buy) {
    put('manualMsg', t('bad'));
    return;
  }
  manual = { buy, sell };
  put('manualMsg', '');
  show();
};

$('copy').onclick = async () => {
  const x = manual ?? data?.quote;
  const s = location.origin;
  const prompt = [
    `Explain Thai 96.5% physical gold in ${lang === 'my' ? 'Burmese' : 'English'}. Explain the shop perspective, spread and risks; give balanced buying vs selling considerations, not a personalized trade signal. Do not invent prices.`,
    x
      ? `${
          manual
            ? 'MANUAL / UNVERIFIED: '
            : `${
                data?.freshness === 'saved_snapshot' ? 'SAVED SNAPSHOT, not a live quote. ' : ''
              }GTA announcement at ${x.at}: `
        }shop buys ${x.buy}, shop sells ${x.sell} THB per baht-weight.`
      : t('noQuote'),
    x && !manual && Number.isFinite(x.change)
      ? `Change vs previous GTA announcement: ${x.change} THB per baht-weight.`
      : '',
    data?.world
      ? `World spot: ${data.world.usdPerTroyOunce} USD/troy oz at ${data.world.spotAt}. Daily FX (THB/USD): ${data.world.thbPerUsd ?? 'unavailable'} (${data.world.fxDate ?? 'date unavailable'}).`
      : '',
    'Official board: https://www.goldtraders.or.th/',
    `Public price page: ${s}/ai${lang === 'en' ? '?lang=en' : ''}`,
  ]
    .filter(Boolean)
    .join('\n');

  $('copyFallback')?.remove();
  try {
    await navigator.clipboard.writeText(prompt);
    put('copied', t('copied'));
  } catch {
    put('copied', t('errCopy'));
    const a = document.createElement('textarea');
    a.id = 'copyFallback';
    a.readOnly = true;
    a.value = prompt;
    $('copied').after(a);
    a.select();
  }
};

function activeTradeQuote(snap, manualQuote = manual) {
  const q = manualQuote ?? snap?.quote;
  return q && Number.isFinite(q.buy) && Number.isFinite(q.sell) && q.buy > 0 && q.sell >= q.buy
    ? q
    : null;
}

function recordableQuote(snap) {
  const q = snap?.quote;
  const a = Date.parse(q?.at);
  return q &&
    Number.isFinite(a) &&
    a <= Date.now() + 120000 &&
    Number.isFinite(q.buy) &&
    Number.isFinite(q.sell) &&
    q.buy > 0 &&
    q.sell >= q.buy
    ? q
    : null;
}

function tradeThreshold(record, snap, manualQuote = manual) {
  const q = activeTradeQuote(snap, manualQuote);
  if (!record || !q) return { fresh: false, hit: false };
  const selling = record.side === 'buy';
  const cmp = selling ? q.buy : q.sell;
  const diff = selling
    ? Math.round(cmp * 100) - Math.round(record.price * 100)
    : Math.round(record.price * 100) - Math.round(cmp * 100);
  return { fresh: true, cmp, diff: diff / 100, hit: diff > 0 };
}

function worldBuyCheck(q, snap) {
  const v = snap?.world?.indicativeThbPerBahtWeight;
  if (!Number.isFinite(v)) return null;
  return q.sell > v + (q.sell - q.buy) ? 'worldPremium' : null;
}

function marketSignal(record, snap, manualQuote = manual) {
  const q = activeTradeQuote(snap, manualQuote);
  if (!q) return { side: '', reason: 'loading' };
  const spread = Math.round(q.sell * 100) - Math.round(q.buy * 100);
  const wVal = snap?.world?.indicativeThbPerBahtWeight;

  if (record) {
    const d = tradeThreshold(record, snap, manualQuote);
    const owned = record.side === 'buy';
    if (d.hit) {
      const block = owned ? null : worldBuyCheck(q, snap);
      if (block) return { side: '', reason: block };
      return {
        side: owned ? 'sell' : 'buy',
        reason: owned ? 'signalSellReason' : 'signalBuyReason',
        x: d.diff,
      };
    }
    return { side: '', reason: owned ? 'signalHoldReason' : 'signalRebuyReason' };
  }

  if (Number.isFinite(q.change)) {
    const drop = -Math.round(q.change * 100);
    if (drop > spread) {
      const block = worldBuyCheck(q, snap);
      return block ? { side: '', reason: block } : { side: 'buy', reason: 'worldBuyReason' };
    }
  }

  if (Number.isFinite(wVal)) {
    if (q.sell <= wVal) {
      return { side: 'buy', reason: 'worldBuyReason' };
    }
    if (q.sell > wVal + (q.sell - q.buy)) {
      return { side: '', reason: 'worldPremium' };
    }
  }

  return { side: '', reason: 'signalNoDrop' };
}

const TradeTracker = (() => {
  const key = 'thaiGoldDesk.trades.v1';
  const vprice = (v) => Number.isFinite(v) && v > 0 && v <= 1000000;
  const read = () => {
    try {
      const a = JSON.parse(localStorage.getItem(key) || '[]');
      if (!Array.isArray(a)) return [];
      return a
        .filter(
          (r) =>
            r &&
            typeof r.id === 'string' &&
            ['buy', 'sell'].includes(r.side) &&
            vprice(r.price) &&
            Number.isFinite(r.at) &&
            (r.target === null || vprice(r.target))
        )
        .slice(0, 20);
    } catch {
      return [];
    }
  };

  let records = read();
  let audio = null;
  let armed = false;
  let feedback = '';
  let lastPoll = 0;
  let playing = false;
  let recording = false;

  const messages = { buy: 'tradeBuy', sell: 'tradeSell' };

  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(records));
      return true;
    } catch {
      return false;
    }
  }

  function label(r) {
    return `${t(messages[r.side])} · ${bangkok(r.at)} · ${price(r.price)} THB`;
  }

  function beep() {
    if (audio?.state !== 'running' || playing) return false;
    try {
      const o = audio.createOscillator();
      const g = audio.createGain();
      const now = audio.currentTime;
      o.type = 'sine';
      o.frequency.value = 880;
      g.gain.setValueAtTime(0, now);
      g.gain.linearRampToValueAtTime(0.2, now + 0.025);
      g.gain.setValueAtTime(0.2, now + 0.9);
      g.gain.linearRampToValueAtTime(0, now + 1);
      o.connect(g);
      g.connect(audio.destination);
      o.onended = () => {
        o.disconnect();
        g.disconnect();
        playing = false;
      };
      playing = true;
      o.start(now);
      o.stop(now + 1);
      return true;
    } catch {
      playing = false;
      return false;
    }
  }

  function mark(r) {
    r.alerted = true;
    save();
  }

  function render() {
    const r = records[0];
    const stat = tradeThreshold(r, data, manual);
    const decision = marketSignal(r, data, manual);

    $('decisionSignal').dataset.hit = decision.side;
    $('signalStage').dataset.hit = decision.side;
    put(
      'decisionSignal',
      t(
        decision.side === 'sell'
          ? 'tradeSellHit'
          : decision.side === 'buy'
            ? 'tradeBuyHit'
            : r?.side === 'buy'
              ? 'signalHold'
              : 'signalWait'
      )
    );
    put(
      'decisionReason',
      t(decision.reason).replace('{x}', price(decision.x)).replace('{y}', price(decision.y))
    );

    const audioEl = $('audioStatus');
    audioEl.classList.toggle('is-armed', armed);
    put('audioLabel', t(armed ? 'audioArmed' : 'audioStandby'));

    const w = data?.world;
    const v = w?.indicativeThbPerBahtWeight;
    put('worldSpot', w ? `${price(w.usdPerTroyOunce)} USD/oz` : '—');
    put('worldRate', Number.isFinite(w?.thbPerUsd) ? w.thbPerUsd.toFixed(2) : '—');
    put('worldValue', Number.isFinite(v) ? `${price(v)} THB` : '—');
    put(
      'worldAsOf',
      w
        ? `${bangkok(w.spotAt)}${w.fxDate ? ` · FX ${w.fxDate}` : ''}${
            w.spotFresh ? '' : ` · ${t('worldOld')}`
          }`
        : t('worldNA')
    );

    const details = [];
    if (r) {
      details.push(label(r));
      if (r.quoteAt) details.push(`${t('tradePriceTime')}: ${bangkok(r.quoteAt)}`);
      if (stat.fresh) {
        details.push(`${t('tradeLatest')}: ${price(stat.cmp)} THB`);
        details.push(`${t('tradeDifference')}: ${stat.diff > 0 ? '+' : ''}${price(stat.diff)} THB`);
      }
    }
    put('tradeProgress', details.join(' · '));
    put('tradeFeedback', feedback ? t(feedback) : '');
    put('tradeCount', String(records.length));

    $('tradeBuy').disabled = recording;
    $('tradeSell').disabled = recording;

    const items = records.map((x) => {
      const li = document.createElement('li');
      li.textContent = label(x);
      return li;
    });
    if (!items.length) {
      const li = document.createElement('li');
      li.textContent = t('tradeEmpty');
      items.push(li);
    }
    $('tradeHistory').replaceChildren(...items);

    if (r && decision.side && armed && document.visibilityState === 'visible' && !r.alerted) {
      const other = read().find((x) => x.id === r.id);
      if (other?.alerted) r.alerted = true;
      else if (beep()) mark(r);
    }
  }

  async function arm() {
    if (audio?.state === 'running') {
      armed = true;
      return true;
    }
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      audio ??= new AudioCtx();
      await audio.resume();
      armed = audio.state === 'running';
      return armed;
    } catch {
      armed = false;
      return false;
    }
  }

  async function record(side) {
    if (recording) return;
    const unlock = arm();
    recording = true;
    feedback = 'tradeChecking';
    render();

    let q = recordableQuote(data);
    if (!q) {
      await refresh();
      q = recordableQuote(data);
    }
    recording = false;
    if (!q) {
      feedback = 'tradeNoQuote';
      render();
      return;
    }

    const at = Date.now();
    const id =
      globalThis.crypto?.randomUUID?.() ??
      `local-${at}-${Math.random().toString(36).slice(2)}`;
    const p = side === 'buy' ? q.sell : q.buy;
    if (records[0]?.side === side && records[0]?.price === p && at - records[0].at < 1500) {
      feedback = 'tradeSaved';
      render();
      return;
    }

    records = [{ id, side, at, price: p, target: null, quoteAt: q.at, alerted: false }, ...records].slice(0, 20);
    feedback = save() ? 'tradeSaved' : 'tradeVolatile';
    render();

    unlock.then((ok) => {
      if (!ok && feedback === 'tradeSaved') {
        feedback = 'tradeSoundBlocked';
        render();
      }
    });
  }

  $('tradeBuy').onclick = () => record('buy');
  $('tradeSell').onclick = () => record('sell');

  document.addEventListener('click', (e) => {
    const id = e.target?.closest?.('button')?.id;
    if (records.length && !armed && !['tradeBuy', 'tradeSell'].includes(id)) {
      arm().then(render);
    }
  });

  function poll(force = false) {
    if (document.visibilityState !== 'visible' || busy) return;
    const now = Date.now();
    if (!force && now - lastPoll < 28000) return;
    lastPoll = now;
    refresh();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      poll();
      render();
    }
  });

  window.addEventListener('storage', (e) => {
    if (e.key === key) {
      records = read();
      render();
    }
  });

  setInterval(() => poll(), 30000);
  return { render };
})();

// Right-side 3-line hamburger menu toggle
const menuBtn = $('menuToggle');
const navMenu = $('navMenu');
function setMenuOpen(open) {
  if (!menuBtn || !navMenu) return;
  navMenu.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
}
if (menuBtn && navMenu) {
  menuBtn.onclick = (e) => {
    e.stopPropagation();
    setMenuOpen(navMenu.hidden);
  };
  document.addEventListener('click', (e) => {
    if (!navMenu.hidden && !navMenu.contains(e.target) && !menuBtn.contains(e.target)) {
      setMenuOpen(false);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !navMenu.hidden) setMenuOpen(false);
  });
}

// Scroll-spy for floating command bar nav
const navLinks = [...document.querySelectorAll('.command-nav a[data-nav]')];
for (const link of navLinks) {
  link.addEventListener('click', () => setMenuOpen(false));
}
if ('IntersectionObserver' in window && navLinks.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.nav === entry.target.id));
        }
      }
    },
    { rootMargin: '-25% 0px -60% 0px' }
  );
  for (const link of navLinks) {
    const sec = $(link.dataset.nav);
    if (sec) observer.observe(sec);
  }
}

// Subtle scroll-reveal entrance for dashboard sections
const revealTargets = [...document.querySelectorAll('.section-block, .studio-card')];
if ('IntersectionObserver' in window && revealTargets.length) {
  const revealObs = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08 }
  );
  for (const el of revealTargets) {
    el.classList.add('reveal-section');
    revealObs.observe(el);
  }
}

// Keep device date, year & Thai festival theme synced automatically
setInterval(renderCalendarAndFestival, 5000);

show();
refresh();
