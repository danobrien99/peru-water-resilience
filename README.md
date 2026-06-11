# Water Security Resilience Console — Peru (Concept Brief)

An interactive concept brief, built as a single-page React app, that adapts the Koksilah
Natural Capital Studio (UN SEEA-EA accounting) to **nature-based water security and resilience
finance across Peru's watersheds**. Prepared as the artifact behind a reply to Forest Trends'
Peru Water Initiative.

It walks through: the opportunity (post-NIWS context), the SEEA-EA accounting engine localized
for Peru, the resilience-bond layer, a ten-workspace module map, a finance-mechanism mapping
(MERESE, Works for Taxes, blended finance, corporate replenishment, resilience bonds), the
public/private value proposition, a staged pilot pathway, and a copy-ready draft reply.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # outputs to ./dist
npm run preview  # serve the production build locally
```

## Deploy to Vercel

**Option A — Git (recommended)**

1. Push this folder to a GitHub/GitLab repo.
2. In Vercel, **New Project → Import** the repo.
3. Vercel auto-detects Vite (config is also pinned in `vercel.json`):
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy. Every push to the default branch redeploys.

**Option B — Vercel CLI**

```bash
npm i -g vercel
vercel          # preview deploy
vercel --prod   # production deploy
```

## Stack

- React 18 + Vite 5 (no backend, fully static)
- No browser storage; all state is in-memory React state
- Fonts (Fjalla One / Barlow / Libre Franklin) via Google Fonts

## Editing the content

Everything lives in `src/App.jsx`:

- `NAV` — the sidebar items and section order
- One function per section (`Overview`, `Opportunity`, `Framework`, `Bond`, `Modules`,
  `Finance`, `Value`, `Pilot`, `Reply`)
- The draft reply text is the `text` template string inside `Reply()` — edit the name and any
  specifics before sending.

Styling is in `src/styles.css` (CSS variables at the top mirror the Koksilah design system).

## Sources behind the framing

- Forest Trends — Natural Infrastructure for Water Security (NIWS) program page
- SUNASS / MINAM — MERESE ecosystem-services retribution law and registry
- Re:focus Partners — RE.bound resilience-bond framework

---

*Prototype concept · O'Brien Sustainability Services Inc. · For discussion; not financial or
legal advice.*
