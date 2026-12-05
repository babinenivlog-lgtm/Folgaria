# Project memory

## Product intent & audience

- Ski resort guide app for **Folgaria** (44 pistes, 15 lifts, 12 huts) and **Lavarone** (16 pistes, 8 lifts, 5 huts) — Italian Trentino ski areas.
- **UI language is Hungarian** throughout (labels, content, modal text).
- Entities: **pistes** (pályák), **lifts** (felvonók), **huts** (hütték); plus **Lexikon** tab (5th nav item) and a **family chat** feature.
- **Cimbi floating window**: appears after login on the right edge, vertically centered; movable via long-press (450 ms with haptic feedback); position persists across restarts.
- **Cimbi ↔ Sítervező integration**: trips planned in Sítervező appear in the Cimbi panel and can be posted to the family chat with one tap; recipes shareable the same way ("Közzététel a chatben" button).
- Chat is real-time synced; items planned via Cimbi get a lightning-bolt badge in chat.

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
- Real-time open/closed status: lifts checked against 8:00–17:00 window; huts against their own hours.
- Floating window UX: draggable, snap-back note if a stale saved position puts it at screen bottom.
- Data files kept separate from view components.

## Decisions, constraints & rationale

- React + Tailwind + Lucide React only; no extra UI packages.
- `@/` path alias for imports (maps to `src/`).
- `.bolt/prompt` holds global design instructions (beautiful, production-worthy, non-cookie-cutter) — not restated here.
- Modals integrate browser history (`pushState`/`popstate`) so back button closes them.
- Build must pass cleanly after changes.
- Feature components may exist without being mounted — always verify wiring into the post-login main screen, not just component existence.
- Lesson learned: user is sensitive to wasted tokens; work efficiently, avoid unnecessary file reads/edits.

## Open questions & assumptions

- Assumed target users are Hungarian-speaking skiers/families visiting Trentino resorts.
- Lift operating hours (8–17) are hardcoded; real API integration not yet present.
- Hut/restaurant data (menus, ratings, prices) appears static rather than live-sourced.
- Long-press threshold (450 ms) and saved-position edge cases may need tuning based on user feedback.