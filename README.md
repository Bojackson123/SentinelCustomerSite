# Sentinel investor site

A single-page site that presents Vanguard by Sentinel Systems & Solutions, a cellular grinder pump monitor, and its consignment business model to investors. The business model source is `model.md`. The backend it describes lives at https://github.com/Bojackson123/sentinel-backend.

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run lint
```

## Content sources

- `src/config/pricing.ts` holds pricing from the April 2026 pitch deck. Monthly churn is the one assumption not in the deck, and the page labels it.
- `src/config/site.ts` holds the market sizing, raise, use of funds, team, and contact details from the deck.

## Layout

- `src/components/` has one component per page section, in page order in `src/App.tsx`.
- `src/components/AlarmDemo.tsx` is the animated hero panel. It is a scripted mock with no backend connection.
- `src/components/Economics.tsx` is the partner network calculator.
- All styles are in `src/index.css`.
