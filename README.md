# Thai Gold Desk

Live Thai 96.5% physical gold dashboard with a modern **Obsidian Gold Atelier** UI and full functional parity:

- **Live Official Quotes (`/api/quotes`)**: Aggregates Thailand Gold Traders Association (GTA) 96.5% Gold Bar & Jewelry prices, live World Gold Spot (`XAU/USD` via Gold API), and ECB `USD/THB` reference exchange rates with automatic 96.5% 1-baht-weight parity calculation and local snapshot fallback.
- **Bilingual (`မြန်မာ` / `English`)** + **Dark Obsidian / Light Ivory** theme switcher.
- **Gold Trading Decision Radar & Trade Tracker**: Exact signal engine (`announced_today`, spread vs drop, world parity check), local trade ledger (`localStorage`, cross-tab synced), 120s visibility-aware polling, and Web Audio 880Hz alert chime.
- **Gold-Bar Trade P/L Calculator**: Quantity (baht-weight), entry price, exit buyback price, total fees, break-even buyback, estimated net P/L, and one-click live quote fill.
- **Ask an AI Prompt Studio & Manual Quote Override**: One-click AI prompt copy (with fallback) and manual gold-bar quote testing.
- **Quick Snapshot Page (`/ai` & `/ai?lang=en`)**: Server-rendered lightweight price board.

## Run Locally

```powershell
npm start
```

Then open `http://127.0.0.1:3000` in your browser.
