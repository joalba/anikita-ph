# anikita — PWA

Mobile-first installable web app for anikita's farm-to-door marketplace: farmer onboarding/listings/wallet, buyer browse/checkout/tracking, and cooperative-rep member management.

Built from a Claude Design handoff (`Anikita PWA Prototype.dc.html`): a clickable interactive prototype covering all three account types, implemented here as a real, installable PWA.

This is a frontend-only build: state (wallet, orders, chat, ratings) lives in memory/localStorage and resets each session — there is no backend. Role selection and the large-text accessibility setting persist across reloads; everything else is seeded from `src/data/mock.js` to keep the prototype's fidelity as a portfolio piece.

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build      # production build (dist/)
npm run preview    # preview the production build
```

## Structure

- `src/screens/{onboarding,farmer,buyer,coop,shared}` — one folder per role, one file per screen
- `src/components` — shared primitives (Button, Card, Badge, BottomNav, NumberPad, ScreenShell, …)
- `src/state/AppContext.jsx` — app-wide state (role, wallet, chat, ratings, coop, settings)
- `src/data/mock.js` — seed data for products, farmers, wallet ledger, markets, etc.
- `src/styles/theme.css` — design tokens (color, type) matching the source design's palette

## Accessibility

Farmer-facing screens avoid typing (number pad + voice-listing mock), keep touch targets ≥56px, and pair every status color with an icon and text label. A real "Aa" large-text toggle (top-right of each role's home screen) scales root type size app-wide — no design-canvas hacks.
