# Seasonal Layer Plan — Christmas + New Year (Concepts P & Q)

## Premise (verified)
This is a **Touhou 트친소 card maker**, not a personal bio page: the user enters a
nickname / favourite character / series, picks one of 15 concepts (A–O), previews,
and downloads a PNG via `modern-screenshot` (SVG `foreignObject`, target
`#preview-card`). There is no real person to introduce. All seasonal work is
therefore presentation-only: two new card concepts, two site themes, and a
site-level snowfall overlay.

## Scope
- **Concept P `christmas`** — "겐소쿄 크리스마스": night-indigo spell-card
  frame, CSS string lights, CSS/SVG tree with ornaments, static danmaku-snowflake
  shapes, selected-character sprite (plus Reimu/Marisa accents), custom fields
  `wish` + `gift`.
- **Concept Q `newyear`** — "하츠모데 / 첫 꿈": vermilion + washi palette, CSS
  kagami-mochi, torii SVG motif, vertical omikuji slip whose fortune is derived
  deterministically from `useDerived` nickname+reroll seed (`rollPick`/`rollInt`,
  same mechanism as ConceptG), static shooting-star SVG, custom fields
  `resolution` + `firstDream`. `hasRandomStats: true`.
- **Themes** `christmas` / `newyear` in `src/styles/themes.css`, registered in
  `ThemeContext` and `ThemeSwitcher`. Auto-default only when no stored
  `introduce:theme`: Dec 25–31 → christmas, Jan 1–15 → newyear, otherwise the
  existing `prefers-color-scheme` light/dark logic. A stored choice always wins.
- **`src/components/Snowfall.tsx`** (+ `Snowfall.css`): fixed canvas overlay,
  `pointer-events: none`, mounted in `Layout` outside `#preview-card`, rendered
  only for christmas/newyear/winter themes.
- **Fix**: README character count 75 → 126 (actual `CHARACTERS` length).
- Footer fan-work / Majstek disclaimer: verified present, left unchanged.

## Design / capture constraints
- Inside a card: static CSS/SVG and sprite `<img class="px">` only. **No canvas,
  no rAF, no external images inside `#preview-card`** — anything animated there
  risks breaking `foreignObject` capture. Card decorations are static; glow is
  painted with gradients/box-shadows.
- Snowfall canvas lives in `Layout` (sibling of `main`), z-index 40 (above page
  background, below the sticky header at z-index 50), DPR-aware, 3 depth layers
  with wind drift, particle cap on small screens, pauses on `document.hidden`,
  renders nothing under `prefers-reduced-motion: reduce`.
- No new assets downloaded, no hotlinks, no Touhou music. Seasonal art is pure
  CSS/SVG plus already-licensed local sprites via `spriteUrl()`. Sprites
  credited to Majstek (non-commercial, credit required) — already credited in
  `Footer`; concepts keep their existing `Touhou Project © ZUN · Sprites by
  Majstek` footer lines.

## Timing note
Auto-default uses the browser's **local time** (`new Date()`), not Asia/Tokyo.
This is a deliberate known limit: a user in another timezone may see the
seasonal default a day early/late. Stored user choice always overrides it.

## Implementation order
1. This plan. 2. i18n keys (ko/ja/en) + registry entries. 3. ConceptP/Q
   (`.tsx` + `.css`). 4. Themes + ThemeContext + ThemeSwitcher. 5. Snowfall.
   6. Capture harness extended to `p`/`q`. 7. README fix. 8. Verify:
   `npm run build`, `node tests/visual/capture.mjs p q`.

## Verification
- `npm run build` — **PASS** (`tsc -b && vite build`, 98 modules, built in ~0.5s).
- `node tests/visual/capture.mjs p q` — first run failed: Playwright Chromium
  executable missing. Ran `npx playwright install chromium` once, then retry:
  **PASS** — `p: OK`, `q: OK`, 2 concepts, 0 runtime issues. Produced
  preview+download PNG pairs in `tests/visual/output/`
  (`p-ko-light-full-{preview,download}.png`, `q-ko-light-full-{preview,download}.png`).
  Previews inspected visually: string lights/tree/snowflakes render on P;
  torii/kagami-mochi/omikuji slip render on Q; no overflow or console errors.
- Self-check: no canvas/rAF/external URLs inside ConceptP/ConceptQ; Snowfall
  canvas is in `Layout` only; registry ids `p`/`q`, slugs `christmas`/`newyear`,
  theme names `christmas`/`newyear` consistent across registry, i18n,
  ThemeContext, ThemeSwitcher, themes.css; no TODOs left. Footer disclaimer
  untouched. README count fixed 75 → 126.
