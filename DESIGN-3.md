# DESIGN-3 — P Christmas Revival, Q Untouched, R Sealed-Star Winter

Status: design only. No source files were edited for this document.
Supersedes the P half of `DESIGN-PQ.md` (P as case file). Q's design in
`DESIGN-PQ.md` stands. `PALETTE-AUDIT.md` distinctness rules still apply:
no washi/vermilion/brown-ink look borrowed from G, no fortune ranks/lots.

Current state (verified in repo):

- **P** (`src/concepts/ConceptP.tsx/.css`): "The Sealed Star — Hifuu Club
  Case File". Light frost-lavender `#E9EAF4`, violet ink `#262244`,
  barrier violet `#6D5BD0`, seal mint `#2FA8A0`, barrier-seal SVG ring
  (200×200, 8 alternating dots, 12 ticks), Renko Usami (현장 조사 /
  FIELD RESEARCHER) + Maribel Hearn (장벽 전문 / BARRIER SPECIALIST)
  flanking the user-selected hero sprite, `wish` → "조사 기록 / CASE NOTE",
  `gift` → "요청 증거물 / REQUESTED EVIDENCE". Registry: id `p`,
  slug `christmas`, tag `CASE FILE`, sprite Renko, `customFields`
  wish (60) + gift (30), no `hasRandomStats`. i18n `conceptP` =
  "봉인된 별 — 히후우 클럽 사건 기록" / "The Sealed Star — Hifuu Club
  Case File".
- **Q** (`ConceptQ.tsx/.css`): First Dawn / Hatsuyume. Vertical gradient
  `#141B3D → #3B3560 → #B86A72 → #FFB38A → #F7D9C2`, stars, plum,
  horizon SVG, night/dawn halves, `resolution` + `firstDream`. Registry:
  id `q`, slug `newyear`, tag `FIRST DAWN`. Distinct from G by gradient
  sky, rose (not vermilion) accent, no slip/rank/lot/seal.
- **G** (`ConceptG.tsx/.css`): Hakurei omikuji — washi `#fdf8ec`/`#e7d6ba`,
  vermilion `#a8241c`, gold `#c9a66b`, brown ink, rank/lot/seal stamp.
  The distinctness baseline P and R must not resemble.
- Capture: `tests/visual/capture.mjs`, `ALL_CONCEPTS = 'abcdefghijklmnopq'`
  (no `r` yet), renders preview + real downloaded PNG per concept.

## 1. Web research

Sources consulted (2026-12-25):

1. LogRocket, "What is glassmorphism? How to create glassmorphic designs"
   — https://blog.logrocket.com/ux-design/what-is-glassmorphism
   Glass = translucent layer + border + shadow over a busy background,
   for luxury/modern feel; needs a *rich, non-flat* backdrop to read at
   all, and must stay restrained or it flattens hierarchy.
2. Material Design 3, Cards guidelines
   — https://m3.material.io/components/cards/guidelines
   One idea per card; don't force content into cards when spacing,
   headlines or dividers are simpler; hierarchy inside the card matters
   as much as across the page.
3. Uxcel, "Best Practices for Designing UI Cards"
   — https://uxcel.com/lessons/cards-best-practices-038
   Restraint: group related content, give elements room to breathe,
   guide the eye to the most important content first.
4. Gradiently, "Dark gradient backgrounds: depth without the gloom"
   — https://gradiently.design/guide/dark-gradient-backgrounds
   Start from a *tinted* near-black (not pure black), one lit colour
   rising out of it, real contrast between stops — otherwise dark
   gradients read as gloomy/flat.
5. Anticode, "Glow effects in web design: tell or theme?"
   — https://anticode.dev/designs/glow-effects-in-web-design
   A glow is justified when the design is *about light* (night, lamps,
   stars) and as a single halo; a halo under every element reads as
   generated/kitsch.
6. DesignDetails, "12 Best Gradient Websites That Use Colour With
   Restraint" — https://designdetails.io/collections/gradient-websites
   Gradient as backdrop/mood, not decoration: one soft wash that steps
   back for words and product; few gradient places per surface.
7. MobileAppDesign, "Card UI design: how mobile apps actually use cards"
   — https://www.mobileappdesign.io/blog/card-ui-design
   Elevation is mostly over: spacing, consistent corner radius and a
   slight surface tint now separate surfaces better than heavy shadows.

### Applicable techniques (static PNG-exported card)

- **One mood gradient, tinted near-black, one light source.** Deep
  blue-green night → warm light rising low (P) or cold lavender field
  (R). Never pure `#000`; never rainbow stops.
- **Fake glass, don't blur.** Panels = semi-opaque tinted fill
  (`rgba(255,255,255,0.08)`–`0.14` on dark, `rgba(255,255,255,0.65)` on
  light) + 1px top-lit border (`rgba(255,255,255,0.35)` /
  `#C9C2F2`) + one soft shadow. This reads as glass in a PNG and needs
  no `backdrop-filter` (see capture warning).
- **Type hierarchy by size/weight/tracking, not colour shouting:**
  kicker (11–12px, tracked, accent) → display title (32–38px, serif,
  900) → body rows (13–15px, 600 values / muted labels) → footer
  (10–11px, muted). One accent colour for labels; ink for values.
- **Radius + spacing as elevation.** Consistent 10–12px radius on
  panels/sprite tiles, 8px on small tags, generous vertical gaps
  (8–12px), one soft `box-shadow` per panel max, frame ring via
  `box-shadow` offsets (existing P/Q pattern).
- **Glow restraint:** exactly one glow device per card (P: the tree-top
  star / hero halo; R: the seal ring). All other elements flat.
  No `text-shadow` glow, no glow on every tag.
- **Icon restraint:** sprites are the icons. No emoji, no decorative
  SVG flourishes beyond one signature device (tree/lights, seal,
  horizon). String lights = one static SVG row, dim, not animated.
- **Contrast:** values ≥ 4.5:1 on their panel; accent labels only at
  ≥ 12px bold (current P audit: `#6D5BD0` on `#E9EAF4` ≈ 5.2:1).

### Capture warning (PNG via SVG `foreignObject` / modern-screenshot)

- **No `backdrop-filter`** — unreliable/absent in `foreignObject`
  capture; panels would render opaque or vanish. Use tinted solid /
  `rgba` fills over a CSS/SVG gradient background (gradient itself is
  captured; blur of the backdrop is not).
- **No canvas, no `rAF`, no JS animation, no `mix-blend-mode`**
  dependence, no web fonts loaded only at capture time (reuse the
  existing `font-dot` / `font-serif` classes). Static CSS/SVG only —
  the existing P/Q header comment states this; keep it.
- `box-shadow` glows and `border-radius` capture fine; keep shadow
  counts low (capture cost + softness loss).

## 2. House style (P and R; Q exempt)

P and R adopt: one mood gradient/field, fake-glass panels, single
signature glow device, 10–12px panel radius, tracked kicker →
serif display → muted-label/600-value rows, static SVG only, no
`backdrop-filter`/canvas. Q is exempt: it already implements the
gradient + tinted-panel + single-horizon-light idea (its night panel
uses `rgba(27,20,48,0.55)` over the gradient — capture-safe tinted
fill, not blur), and redesigning it would only risk its distinctness
from G. The house style is the *reason* Q stays: P/R converge to the
same discipline Q already has, at different temperatures (warm night
vs. dawn vs. cold dossier).

## 3. P revival — premium Christmas card

Keep: id `p`, slug `christmas`, Renko + Maribel flanking, user-selected
hero, `wish` + `gift` custom fields (same keys/lengths), footer
disclaimer (`Touhou Project © ZUN · Sprites by Majstek`).
Drop the case-file frame entirely: no header rule, no SEALED/UNVERIFIED
tags, no seal ring, no "12.25 · BARRIER-WORLD ANOMALY" evidence line,
no dashed case-note panel. Christmas should be Christmas — the
sealed-star story moves to R (§4).

### Palette (hex, hardcoded local, as P/Q do)

| Role | Hex | Notes |
|---|---|---|
| Night top | `#0B1B2B` | Tinted near-black (deep blue-green), not pure black |
| Night mid | `#123B3A` | Pine-teal wash |
| Light low | `#2E6E5E` → `#C9A96A` | One warm light rising at the bottom edge |
| Snow/panel tint | `#F4EFE6` (text) | Warm off-white ink |
| Accent gold | `#E8C37A` | Kicker, star, wish panel border — the *only* gold |
| Accent red (refined) | `#C8453C` | Gift panel border + one light dot only; muted brick, not vermilion `#a8241c` (G) |
| Panel fill (dark) | `rgba(244,239,230,0.08)` / `rgba(11,27,43,0.55)` | Tinted, no blur |
| Panel border | `rgba(232,195,122,0.45)` / `rgba(244,239,230,0.28)` | |
| Muted text | `rgba(244,239,230,0.68)` | Labels, footer |

Contrast check (target): `#F4EFE6` on `#0B1B2B` ≈ 13:1; `#E8C37A` on
`#0B1B2B` ≈ 8:1 (kicker/star); muted `rgba(244,239,230,0.68)` on
`#123B3A` ≈ 6:1. Verify in build QA; if muted fails, raise to 0.75.

### Layout (top → bottom, centred, `padding: 24px 28px 22px`)

1. **Header / lights.** One static SVG string-light row across the
   top (8–10 bulbs, mostly dim `#E8C37A` at 40–70% opacity, one
   `#C8453C` bulb). Below it, kicker `font-dot` 12px tracked:
   ko `메리 크리스마스`, ja `メリークリスマス`, en `MERRY CHRISTMAS`.
   No header rule, no tags.
2. **Hero stage.** A slim SVG pine silhouette (two stacked triangles
   + trunk, `#123B3A` fill, 1px `rgba(232,195,122,0.35)` outline) as
   backdrop *behind* the sprite row — theme, not a literal decorated
   tree. Row: Renko (48px tile, caption `현장 조사` / `クリスマス
   調査` / `CHRISTMAS SCOUT` — keep simple: reuse role labels
   "Hifuu Club" / "日巫子クラブ" / "HIFUU CLUB" for both, or drop
   captions; preferred: small tracked captions under each) · hero
   (64px tile, the single glow halo: `box-shadow: 0 0 24px
   rgba(232,195,122,0.45)` on the tile only) · Maribel. Hero name
   under hero tile, 13px bold gold. The star on the tree top is the
   second, dimmer glow — or fold star into the halo and keep only
   one; preferred one halo (hero tile), star drawn flat.
3. **Title.** Nickname, `font-serif` 38px, `#F4EFE6` — the display
   moment. Sub-line 11px tracked muted: ko `12월 25일 · 환상향의 밤`,
   ja `12月25日 · 幻想郷の夜`, en `DEC 25 · A GENSOKYO NIGHT`.
4. **Info rows** (same data as current P, glass-panel grouping):
   fav char row (label muted / value 17px bold), series, account
   type, micro row (fub/parting/other), optional dislike/pairing
   muted row. Rows sit on one tinted panel (`rgba(244,239,230,0.06)`,
   1px `rgba(244,239,230,0.18)` border, radius 12px, padding 12px 16px)
   — one panel, not five stacked cards (Material: don't force cards).
5. **Wish + gift panels.** Wish: tinted glass panel, gold border
   `rgba(232,195,122,0.45)`, label `올해의 소원` / `今年の願い` /
   `WISH`, body 15px. Gift: smaller row panel, brick-red border
   `rgba(200,69,60,0.55)`, label `받고 싶은 선물` / `欲しい
   プレゼント` / `WANTED GIFT`, value bold. Render only when non-empty
   (existing conditional behaviour).
6. **Footer.** `font-dot` 10px muted, existing disclaimer text.

### Signature devices / clichés

- Keep: tree silhouette (flat, behind sprites), one string-light row,
  snow as *atmosphere only* — a few static SVG dots (6–8, white 30–50%
  opacity, top corners) or none; snow is optional, lights + gradient
  carry the theme. Hero-tile halo = the one glow.
- Refined: gold is muted `#E8C37A` (not yellow-gold `#c9a66b` of G);
  red is brick `#C8453C`, used twice total (one bulb, gift border).
- Dropped: red/gold night gradient cliché, emoji, animated snowfall,
  candy-cane stripes, "HO HO HO" text, heavy drop shadows, backdrop
  blur, seal/case-file language, "12.25 anomaly" sub-line.

### P registry/i18n changes

- Registry: keep id/slug/sprite/customFields; tag `CASE FILE` →
  `CHRISTMAS`; (no `hasRandomStats`).
- i18n: `conceptP` → ko `크리스마스 — 히후우 클럽의 밤`,
  ja `クリスマス — 日巫子クラブの夜`, en `Christmas — A Hifuu Club
  Night`; `conceptPDesc` → ko `트리 아래에서 렌코와 마에리베리가
  전하는 크리스마스 카드입니다.`, ja `ツリーの下で蓮子とマエリベリー
  が伝えるクリスマスのカードです。`, en `A Christmas card from Renko
  and Maribel, beneath the tree.`
- Files: rewrite `ConceptP.tsx/.css` only (class prefix `cp-` may be
  kept; no other component imports it).

## 4. Q — untouched

**No changes to ConceptQ.** Explicitly: do not touch `ConceptQ.tsx`,
`ConceptQ.css`, its registry entry (id `q`, slug `newyear`, tag
`FIRST DAWN`, `resolution`/`firstDream`), or `conceptQ`/`conceptQDesc`
i18n. Why: first dawn is already the house-style exemplar (tinted
near-black `#141B3D` → single rising light `#FFB38A`, tinted night
panel, one horizon device, rose not vermilion) and already clearly
distinct from G's washi/vermilion omikuji. The user asked for Q
as-is; any "polish" now risks regressing a verified capture. Q's
only involvement in this work is as a regression check in
`node tests/visual/capture.mjs p q r`.

## 5. R — "봉인된 별" sealed-star winter (new third template)

The rejected P case file, preserved and reframed as a *winter*
template (not Christmas): cold, dossier-like, barrier-magic — the
season, not the holiday.

- **id `r`, slug `sealed-star`** (justification: slug names the
  concept, not a date; `christmas` stays with P and `newyear` with Q,
  so a dated slug like `winter` would collide semantically with Q's
  season. `sealed-star` is unique, searchable, and matches the
  in-card kicker `봉인된 별` / `封じられた星` / `THE SEALED STAR`.)
- **tag `SEALED STAR`**, sprite `4. Other/[2] Hifuu Club/Renko
  Usami.png` (same representative as P; P's sprite becomes the tree
  night — R keeps the researcher).
- **Design:** reuse the current P case-file design nearly verbatim —
  light frost-lavender field `#E9EAF4`, violet ink `#262244`,
  barrier violet `#6D5BD0`, seal mint `#2FA8A0`, double-ring frame
  `box-shadow: 0 0 0 4px rgba(201,194,242,0.6), 0 0 0 5px
  rgba(47,168,160,0.45)`, barrier-seal SVG (200×200, 8 alternating
  violet/mint dots, 12 ticks), Renko (현장 조사 / FIELD RESEARCHER)
  + Maribel (장벽 전문 / BARRIER SPECIALIST) flanking the hero,
  CASE FILE header, SEALED (mint) + UNVERIFIED (amber `#D98A2B`)
  tags. Winter reframing, palette tweaks only:
  - Sub-line: drop the `12.25` Christmas date → ko `겨울 · 장벽
    세계의 이상 현상`, ja `冬 · 障壁世界の異常現象`, en `WINTER ·
    BARRIER-WORLD ANOMALY`.
  - Add 4–6 static snow dots (white, 40% opacity) in the seal ring's
    outer margin only — winter signal without a Christmas tree.
  - Keep `hasRandomStats` **off** (recommendation: no — the dossier
    is a presentation of the user's own data; random stats belong to
    fortune/game concepts like G. The seal is deterministic.)
- **customFields** (2, dossier-flavoured, reusing P's keys is
  rejected — R is a different template and its fields should read as
  evidence, not wishes):
  - `caseNote` — ko `사건 기록`, ja `事件記録`, en `Case note`,
    placeholder `장벽 너머에서 별이 떴다`, maxLength 60.
    Fallback when empty: `d.freeText` (same pattern as `wish`).
  - `evidence` — ko `요청 증거물`, ja `要請証拠物`, en `Requested
    evidence`, placeholder `스펠 카드 한 장`, maxLength 30.
    Fallback when empty: `''` (panel hidden, as current gift).
  - Panel labels reuse the current P `WISH_TITLE`/`GIFT_TITLE`
    strings (조사 기록 / CASE NOTE, 요청 증거물 / REQUESTED
    EVIDENCE) — they already fit R exactly.
- **i18n:** new keys `conceptR` / `conceptRDesc` in all three
  locales (ko/ja/en), added to the `Messages` interface:
  - `conceptR`: ko `봉인된 별 — 히후우 클럽 사건 기록`,
    ja `封じられた星 — 日巫子クラブの事件記録`,
    en `The Sealed Star — Hifuu Club Case File` (verbatim from the
    old `conceptP` values — they now belong to R).
  - `conceptRDesc`: ko `장벽 너머에서 새어든 겨울의 이상 현상을
    렌코와 마에리베리가 사건 기록으로 남긴 카드입니다.`,
    ja `障壁の外から漏れ込んだ冬の異常現象を、蓮子とマエリベリーが
    事件記録として残したカードです。`,
    en `A case file by Renko and Maribel on the winter anomaly that
    leaked through the barrier.`
- **Implementation:** `ConceptR.tsx` + `ConceptR.css` are a copy of
  the *current* `ConceptP.tsx/.css` (before P is rewritten), with
  class prefix `cp-` → `cr-`, `WISH_TITLE`/`GIFT_TITLE` kept,
  `wish`/`gift` → `caseNote`/`evidence`, sub-line + snow dots as
  above. Registry: import `ConceptR`, append entry after `q`.
  `capture.mjs`: `ALL_CONCEPTS` `'abcdefghijklmnopq'` →
  `'abcdefghijklmnopqr'`.

## 6. Implementation order

1. **R first** (preserve before overwrite): copy current
   `ConceptP.tsx/.css` → `ConceptR.tsx/.css`, apply §5 renames
   (prefix, fields, sub-line, snow dots). Add `conceptR`/
   `conceptRDesc` to `src/data/i18n.ts` (interface + ko/ja/en).
   Add R entry to `src/concepts/registry.ts`; add `r` to
   `ALL_CONCEPTS` in `tests/visual/capture.mjs`.
   Verify: `npm run build`, then
   `node tests/visual/capture.mjs r` — R PNG must match today's P
   visually except winter sub-line/snow. (P still case file at this
   point; R is its twin — expected.)
2. **P revival:** rewrite `ConceptP.tsx/.css` per §3; update
   `conceptP`/`conceptPDesc` i18n and P registry tag. Touch nothing
   else. Verify: `npm run build`, then
   `node tests/visual/capture.mjs p` — check dark gradient, hero
   halo, glass panels, wish/gift panels, footer; confirm no
   backdrop-filter/canvas in the CSS.
3. **Regression:** `node tests/visual/capture.mjs p q r` — Q output
   must be byte-equivalent in appearance to before (no ConceptQ
   edits at any step). Spot-check long/edge scenarios if time
   permits: `node tests/visual/capture.mjs p r --scenario=long`.
4. Docs: update `DESIGN-PQ.md` P section pointer → this file
   (one line), only if desired; `PALETTE-AUDIT.md` needs no change
   (R inherits the audited palette; P's new palette is specified in
   §3 and should be audited against G/Q before merge).

## Sources

- LogRocket — glassmorphism: https://blog.logrocket.com/ux-design/what-is-glassmorphism
- Material Design 3 — Cards: https://m3.material.io/components/cards/guidelines
- Uxcel — UI card best practices: https://uxcel.com/lessons/cards-best-practices-038
- Gradiently — dark gradients: https://gradiently.design/guide/dark-gradient-backgrounds
- Anticode — glow effects: https://anticode.dev/designs/glow-effects-in-web-design
- DesignDetails — gradient restraint: https://designdetails.io/collections/gradient-websites
- MobileAppDesign — card UI: https://www.mobileappdesign.io/blog/card-ui-design
