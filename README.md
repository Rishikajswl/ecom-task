# Bundle Builder — Frontend Take-Home

A multi-step security-system bundle builder with a live review panel, built with **React + TypeScript + Vite**. No UI libraries — hand-rolled CSS to match the design.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

Other scripts:

```bash
npm run build      # production build (outputs to dist/)
npm run preview    # serve the production build
npm run typecheck  # strict TS check
```

Requires Node 18+. Works from a clean clone — no env vars, no backend.

## What's here

- **Left: the builder.** A 4-step accordion (cameras → plan → sensors → extra protection). Step 1 is open on load; each open step shows an "N selected" count (distinct products with quantity > 0) and ends with a *Next* button that advances the accordion.
- **Right: the review panel.** Groups selected items under Cameras / Sensors / Accessories / Plan, each line with a thumbnail, its own quantity stepper (fully synced with the card steppers), and line pricing. Below: shipping, guarantee seal, financing line, struck-through compare-at total, live total, savings callout, Checkout (placeholder confirmation), and **Save my system for later**.
- **Variants with independent quantities.** Each color variant tracks its own count. The card's stepper is bound to the currently selected chip — add 2 White, switch to Black, and the stepper reads 0 while White ×2 stays in the review panel as its own line.
- **Persistence.** *Save my system for later* writes quantities, active variants, and the chosen plan to `localStorage`. On a return visit the saved system is restored exactly; saved state is merged over catalog defaults so catalog changes don't break old saves.
- **Data-driven.** Everything renders from [`src/data/catalog.json`](src/data/catalog.json) — products, variants, prices (in cents), badges, seed quantities, plans, shipping, and step definitions. No per-product markup anywhere.
- **Responsive.** Desktop is a two-column layout with a sticky review panel; below ~1024px the review panel stacks under the builder; below ~560px cards go single-column (matching the mobile frame in the design).

## Architecture notes

- `src/state/bundle.tsx` — a single `useReducer` store behind context. State is intentionally minimal (`quantities`, `activeVariant`, `planId`, `openStepId`); everything else (review lines, selected counts, totals, savings, financing) is derived with pure selector functions, so the card steppers, review steppers, counters, and totals can never drift out of sync.
- Prices are stored and computed in **integer cents** to avoid floating-point drift; formatting happens at the edge via `Intl.NumberFormat`.
- Required items (Sense Hub) have a minimum quantity of 1 — the review stepper's minus is disabled rather than letting the hub be removed.

## Decisions & tradeoffs

- **Figma file access.** The Figma link required file access my tooling didn't have, so the build matches the provided high-res design export instead of exact Figma-inspected values. Spacing, radii, and colors are close reads, not extracted tokens. Font is Nunito Sans (closest match to the design's rounded sans, loaded from Google Fonts).
- **Computed totals.** The total, struck-through total, savings line, and "as low as $X/mo" financing are all **computed live from the JSON data** (the actual requirement) rather than hardcoded. The seeded system lands on the design's $187.89 total; the mock's static struck-through total ($238.81) and savings ($50.92) don't reconcile arithmetically with its own per-line prices, so those two show the computed values instead.
- **Collapsed-step content.** The design only shows steps 2–4 collapsed, so their expanded contents (plan options, extra sensors, extra protection items) are designed to be consistent with step 1's card language. Plans render as radio-style rows since a plan is a single choice, not a quantity.
- **Product imagery** comes from Wyze's public product pages (fetched at build-time into `public/images/`); the Sense Hub uses the closest available standalone image.
- **Checkout** shows an inline confirmation notice — nothing to wire it to in a prototype.
- **Variant chip highlighting** was explicitly de-scoped in the brief, but a light active state (dark ring) is included anyway since it costs nothing and helps usability.

## Not done / next steps

- No backend for the JSON (explicitly a bonus) — the catalog is a local file imported at build time.
- No automated test suite; interactions were verified manually (variant isolation, stepper sync both directions, persistence across reload, accordion flow).
- Learn More links are non-navigating placeholders, matching the prototype scope.
