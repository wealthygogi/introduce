# Recovery audit — original Concept P (Christmas) vs current P/Q

Date: 2026-12-25. Audit only; no source files were edited. This is the only file created.
Repo: `/Users/al03037325/private/introduce`.

## 1. Verdict on recoverability

The **original Concept P code does not survive anywhere** in this working tree or git history.
What survives is a **spec-level recovery**: `PLAN.md` (as-built plan + verification log for the
original build) and `ASSETS-RESEARCH.md` (pre-build design research, Direction A). Neither
contains the original `.tsx`/`.css` source, exact hex-by-hex CSS, or the original copy strings.
A faithful rebuild of the original P is therefore possible from the recovered spec below, but
byte-for-byte recovery is impossible. The current `ConceptP.*` is a complete replacement
("sealed star / case file" dossier), not an evolution of the original code.

## 2. Evidence searched for original P code — all negative

| Check | Result |
|---|---|
| `git log --all --oneline` (35 commits, `8cac46e` HEAD) | No commit adds/modifies `ConceptP.*` or `ConceptQ.*`. Last P/Q-adjacent commit is `ae72ef9 Add 10 card concepts …` (A–O era). |
| `git log --all -- src/concepts/ConceptP.* src/concepts/ConceptQ.*` | Empty. |
| `git stash list` | Empty. |
| `git reflog` | Single entry: initial clone. No dropped/rewritten P work. |
| `git diff HEAD -- src/concepts/ConceptP.*` | Empty — P was never tracked, so there is nothing to diff. |
| `git ls-files` / `git status --short` | `ConceptP.tsx/.css` and `ConceptQ.tsx/.css` are **untracked (`??`)**, as are `PLAN.md`, `ASSETS-RESEARCH.md`, `DESIGN-PQ.md`, `PALETTE-AUDIT.md`, `PLAN-SURVEY.md`, `Snowfall.*`. Tracked-but-modified: `README.md`, `src/components/Layout.tsx`, `src/components/ThemeSwitcher.tsx`, `src/concepts/registry.ts`, `src/contexts/ThemeContext.tsx`, `src/data/i18n.ts`, `src/styles/themes.css`, `tests/visual/capture.mjs`. |
| Backup files | `find` for `*.bak`, `*~`, `*.orig`, `*.rej`, `*.swp` (excluding `.git`) found none besides the live `ConceptP.tsx` itself. No `.git` stash/packed P blobs. |
| `tests/visual/output/` | Only 4 PNGs, all dated **2026-12-25 14:12–14:13 +09:00** — i.e. current case-file P and first-dawn Q captures (`p-ko-light-full-{preview,download}.png`, `q-ko-light-full-{preview,download}.png`). No pre-rewrite captures survive. `PLAN.md`'s verification section records that the *original* P capture once passed (`p: OK`, string lights/tree/snowflakes visually inspected), but those PNGs were overwritten by the current captures. |

## 3. Original Concept P spec, as recovered

### 3.1 Identity (both sources agree)

- **Id:** `p` · **Slug:** `christmas` · **Site theme:** `christmas` (auto-default Dec 25–31 when
  no stored `introduce:theme` choice; `ThemeContext.tsx`, `themes.css`, `ThemeSwitcher`).
- **Name (Korean, PLAN):** "겐소쿄 크리스마스" — *Gensokyo Christmas*.
- **Design direction (ASSETS-RESEARCH §3, Direction A):** "Gensokyo Christmas Eve" — the
  recommended/default primary direction. PLAN's as-built P corresponds to this direction.

### 3.2 Palette and devices

From `PLAN.md` Scope + `ASSETS-RESEARCH.md` Direction A (hex values are from ASSETS-RESEARCH;
PLAN names only "night-indigo"):

- Deep-night sky gradient **`#0b1026` → `#1b2a52`**; snow-ground card.
- **Ice blue `#5ea3cc`** (existing winter accent) + **candy red `#d64545`** (Reimu ribbon /
  Scarlet Devil) + **gold `#f2c14e`** (star / kagami-mochi). Red+gold reads as Christmas
  without copying any art.
- **Spell-card frame** around the intro card: double border, corner ornaments, "Spell Card"
  tag (ASSETS; PLAN: "night-indigo spell-card frame").
- **CSS string lights** across the header: CSS `radial-gradient` bulbs + `drop-shadow` glow
  (ASSETS); PLAN verification confirms they rendered on the original P.
- **CSS/SVG tree with ornaments** (PLAN: "CSS/SVG tree with ornaments"; ASSETS §4: inline SVG
  hand-drawn geometry / CSS triangle stack with glowing pixel ornaments).
- **Static danmaku-snowflake shapes** (PLAN: "static danmaku-snowflake shapes"; ASSETS:
  danmaku bullets that fall like snow and twinkle; snowflake/star bullets, slow fall).
- **No canvas / no rAF / no external images inside `#preview-card`** (PLAN Design constraints;
  animation only in the site-level `Snowfall.tsx` canvas in `Layout`). Ornament sway via
  `transform-origin: top` keyframes is listed in ASSETS as motion, but PLAN's capture
  constraint implies the card itself was static — treat sway as research-level, not confirmed
  as-built.
- Hero copy in ASSETS §5: "メリークリスマス / Merry Christmas" (Dec 25–31 `christmas` window).

### 3.3 Sprites — original vs current (do not conflate)

- **Original (evidence):** PLAN — "selected-character sprite **(plus Reimu/Marisa accents)**".
  ASSETS Direction A — "a pixelated **Reimu + Marisa hero pair**, **Cirno** as a 'snow fairy'
  accent". All via `spriteUrl()` from the local Majstek 16×16 pack, credited
  "Touhou Project © ZUN · Sprites by Majstek".
- **Renko Usami + Maribel Hearn are NOT evidenced for the original P.** They are the duo of the
  *current* case-file P only (see §4.1). Any rebuild of the original must use Reimu/Marisa
  (+Cirno accent) unless new evidence appears.

### 3.4 Custom fields and random stats

- **Custom fields (both PLAN and current registry agree — preserved across the rewrite):**
  - `wish` — label ko "올해의 소원" / ja "今年の願い" / en "Wish"; placeholder "트친 만나기"; `maxLength: 60`. In current code, fallback is `d.freeText`.
  - `gift` — label ko "받고 싶은 선물" / ja "欲しいプレゼント" / en "Wanted gift"; placeholder "스펠 카드 한 장"; `maxLength: 30`. In current code, fallback is `''`.
- **`hasRandomStats`:** not mentioned for P in PLAN (it is specified only for Q). Current P
  entry likewise has no `hasRandomStats`. Treat as **absent** for the original too.

### 3.5 What is NOT recoverable from the surviving evidence

Exact CSS class names, layout order/sections beyond ASSETS' suggested
Hero → "About me" shrine notice board → favourite-character picker → spell-card profile →
footer, kicker/title copy strings, and any `conceptP`/`conceptPDesc` i18n text used by the
original (current i18n values are case-file themed, §4.3). `DESIGN-PQ.md` describes only the
*rewrite* (dossier vs first-dawn), not the original.

## 4. Current state (precisely)

### 4.1 `src/concepts/ConceptP.tsx` / `ConceptP.css` — "sealed star / case file" (untracked)

- Header comment (CSS): "The Sealed Star — Hifuu Club Case File. Light frost-lavender field
  notebook… paper `#E9EAF4`, violet ink `#262244`, barrier violet `#6D5BD0`, seal mint
  `#2FA8A0` — **no red, no gold, no night gradient, no tree, no string lights, no snowflakes**."
  Explicitly a replacement of the Christmas devices.
- Kicker: ko "봉인된 별" / ja "封じられた星" / en "THE SEALED STAR"; sub-line
  "12.25 · 장벽 세계의 이상 현상" / "12.25 · 障壁世界の異常現象" / "12.25 · BARRIER-WORLD ANOMALY".
- Header: CASE FILE tag + "SEALED" / "UNVERIFIED" tags; centre SVG seal (dashed violet ring,
  12 ticks, 8 alternating `#6D5BD0`/`#2FA8A0` dots, dashed mint inner ring) around the selected
  character sprite (`d.charSrc`, 64×64); flanking researchers at 48×48:
  - **Renko Usami** — `spriteUrl('4. Other/[2] Hifuu Club/Renko Usami.png')`, role "현장 조사 / 現場調査 / FIELD RESEARCHER".
  - **Maribel Hearn** — `spriteUrl('4. Other/[2] Hifuu Club/Maribel Hearn.png')`, role "장벽 전문 / 障壁専門 / BARRIER SPECIALIST".
- Body: favourite-character row, series + account-type rows, FUB/parting/other micro-row,
  optional dislike/pairing row, then custom fields: `wish` as "조사 기록 / 調査記録 / CASE NOTE"
  and `gift` as "요청 증거물 / 要請証拠物 / REQUESTED EVIDENCE". Footer "Touhou Project © ZUN ·
  Sprites by Majstek". Static CSS/SVG only.
- **Sprite existence confirmed:** both files exist in `public/`:
  - `public/Touhou 16x16 Mini Pack Full/4. Other/[2] Hifuu Club/Renko Usami.png` (2005 bytes)
  - `public/Touhou 16x16 Mini Pack Full/4. Other/[2] Hifuu Club/Maribel Hearn.png` (2021 bytes)
  (Both dated 2026-08-23 in the pack import.)

### 4.2 `src/concepts/ConceptQ.tsx` / `ConceptQ.css` — "first dawn" (untracked)

- CSS header: "First Dawn / Hatsuyume. Pre-dawn indigo giving way to first light… **no washi,
  no vermilion, no torii, no fortune/rank/lot/advice**" — also a rewrite of the PLAN/ASSETS
  Direction B (vermilion/washi/torii/omikuji, `hasRandomStats: true`).
- Palette: night `#141B3D` → `#3B3560` → `#B86A72` → `#FFB38A` → `#F7D9C2` gradient; plum SVG;
  static star SVG. Kicker "첫 여명 / はつひかり / FIRST DAWN"; greeting "새해 복 많이 받으세요 /
  あけましておめでとうございます / Happy New Year". Custom fields: `resolution` (fallback
  `d.freeText`) and `firstDream` (fallback `''`). Single sprite: Reimu Hakurei (shrine icon).

### 4.3 Registry (`src/concepts/registry.ts`) — P and Q entries

```ts
// P
{ id: 'p', name: (t) => t.conceptP, desc: (t) => t.conceptPDesc, slug: 'christmas',
  sprite: '4. Other/[2] Hifuu Club/Renko Usami.png', tag: 'CASE FILE', Component: ConceptP,
  customFields: [ wish (maxLength 60), gift (maxLength 30) ] }   // NO hasRandomStats

// Q
{ id: 'q', name: (t) => t.conceptQ, desc: (t) => t.conceptQDesc, slug: 'newyear',
  sprite: '4. Other/[1] Main Characters/Reimu Hakurei.png', tag: 'FIRST DAWN', Component: ConceptQ,
  customFields: [ resolution (maxLength 60), firstDream (maxLength 40) ] }  // NO hasRandomStats
```

Note: Q's current entry drops the `hasRandomStats: true` that PLAN specified for Q — a
rewrite-side change, not a recovery issue. Routing is generic: `App.tsx` `/concept/:id` →
`ConceptPage` → `findConcept(id)`; `Landing.tsx` maps `CONCEPTS` — no per-concept route code.

### 4.4 i18n (`src/data/i18n.ts`) — `conceptP` / `conceptQ`

`Messages` interface declares `conceptP`, `conceptPDesc`, `conceptQ`, `conceptQDesc` (lines 120–123).
Current values (case-file / first-dawn themed, not original Christmas copy):

| Key | ko | ja | en |
|---|---|---|---|
| `conceptP` | 봉인된 별 — 히후우 클럽 사건 기록 | 封じられた星 — 日巫子クラブの事件記録 | The Sealed Star — Hifuu Club Case File |
| `conceptPDesc` | 장벽 너머에서 새어든 크리스마스를 렌코와 마에리베리가 사건 기록으로 남긴 카드입니다. | 障壁の外から漏れ込んだクリスマスを、蓮子とマエリベリーが事件記録として残したカードです。 | A case file by Renko and Maribel on the Christmas that leaked through the barrier. |
| `conceptQ` | 첫 여명 — 첫 꿈 | 初光 — はつゆめ | First Dawn — Hatsuyume |
| `conceptQDesc` | 새벽 하늘과 첫 꿈, 올해의 다짐을 담은 첫 여명의 카드입니다. | 夜明けの空と初夢、今年の誓いを込めたカードです。 | A first-dawn card of the year's first dream and first vow. |

### 4.5 `tests/visual/capture.mjs` — does it accept `r`?

**No.** Two hard-coded gates:

1. `const ALL_CONCEPTS = 'abcdefghijklmnopq'.split('');` (line 29) — default run covers a–q only.
2. `const only = argv.filter((a) => /^[a-q]$/.test(a));` (line 61) — an explicit `r` argument is silently dropped (falls back to the full a–q list).

## 5. Checklist to add a third concept R (id `r`, e.g. slug `sealed-star`)

Rebuilding the original Christmas P as a new concept R (rather than overwriting P again):

1. **New files:** `src/concepts/ConceptR.tsx` + `ConceptR.css` implementing the §3 spec
   (night-indigo `#0b1026→#1b2a52`, ice blue `#5ea3cc`, candy red `#d64545`, gold `#f2c14e`;
   spell-card frame; CSS string lights; CSS/SVG tree with ornaments; static danmaku-snowflake
   shapes; selected-character sprite + Reimu/Marisa accents, Cirno accent; static CSS/SVG only,
   no canvas/rAF/external images inside `#preview-card`; footer credit line).
2. **Registry:** import `ConceptR` in `src/concepts/registry.ts`; append
   `{ id: 'r', name: (t) => t.conceptR, desc: (t) => t.conceptRDesc, slug: 'sealed-star' (or
   'christmas-eve'), sprite: <representative, e.g. Reimu>, tag: '…', Component: ConceptR,
   customFields: [ wish, gift ] }` (no `hasRandomStats`, matching original P).
   Routing/Landing need no changes (registry-driven).
3. **i18n:** add `conceptR` / `conceptRDesc` to the `Messages` interface and to all three
   locale objects (ko/ja/en) in `src/data/i18n.ts`.
4. **Capture harness:** extend `ALL_CONCEPTS` to `'abcdefghijklmnopqr'` and the argv regex to
   `/^[a-r]$/` in `tests/visual/capture.mjs` (also update the header usage comment if desired).
   Verify with `node tests/visual/capture.mjs r` (and `npm run build`).
5. **Optional / only if intended:** site theme (currently P's `christmas` theme already exists
   in `themes.css`/`ThemeContext`/`ThemeSwitcher` — R reusing it needs no theme work; a distinct
   theme would need all three files plus the auto-default date rule).
6. **Docs:** update README concept count (still says 15 / A–O) if the count is to be corrected;
   do not touch P/Q files.
