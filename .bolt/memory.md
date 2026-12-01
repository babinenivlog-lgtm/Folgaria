# Project memory

## Product intent & audience

- Ski resort guide app for **Folgaria** (44 pistes, 15 lifts, 12 huts) and **Lavarone** (16 pistes, 8 lifts, 5 huts) — Italian Trentino ski areas.
- **UI language is Hungarian** throughout (labels, content, modal text).
- Covers three entity types: **pistes** (pályák), **lifts** (felvonók), **huts** (hütték/mountain restaurants).
- A **Lexikon** tab was added as a 5th nav item with quick-access from the main menu.

## Brand personality & voice

- Practical, informative, alpine-friendly tone.
- Emoji used as inline status/category indicators (❄️ 🔵 🔴 ⚫ 🚡 🍽️ ⭐ 💶 🕒).

## Visual design & UX direction

- **Sky-blue header**, rounded cards, mobile-first layout.
- Bottom navigation bar (SubNav) with tabs; views live in `src/components/`.
- **Bottom-sheet modal** pattern (slides up, scrollable body, backdrop dismiss, history/popstate integration).
- Piste color coding: blue = beginner/touring, red = intermediate, black = expert/race.
- Filter buttons with `.active` state toggling; search by ID and name.
- Detail modals use a grid of label/value items (`detail-item`, `detail-label`, `detail-value`).
- Real-time open/closed status: lifts checked against 8:00–17:00 window; huts checked against their own hours.
- Data files kept separate from view components.

## Decisions, constraints & rationale

- React + Tailwind + Lucide React only; no extra UI packages.
- `@/` path alias for imports (maps to `src/`).
- `.bolt/prompt` holds global design instructions (beautiful, production-worthy, non-cookie-cutter) — not restated here.
- Modals integrate browser history (`pushState`/`popstate`) so back button closes them.
- Build must pass cleanly after changes.

## Open questions & assumptions

- Assumed target users are Hungarian-speaking skiers visiting Trentino resorts.
- Lift operating hours (8–17) are hardcoded; real API integration not yet present.
- Hut/restaurant data (menus, ratings, prices) appears static rather than live-sourced.