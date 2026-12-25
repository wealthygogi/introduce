# DESIGN-PQ — Concept P (Christmas) & Concept Q (New Year) Redesign

Design phase only. No site source was edited for this proposal. This file is the
only deliverable of this turn.

## 0. Evidence base (read before proposing)

Read: all `src/concepts/ConceptA.tsx`–`ConceptQ.tsx` and `ConceptA.css`–
`ConceptQ.css` (palettes/motifs skimmed per file, P/Q/G read in full),
`src/concepts/registry.ts`, `src/styles/themes.css`, `src/data/i18n.ts`
(P/Q/G strings), and `src/data/characters.ts` (duo sprite paths).

`PALETTE-AUDIT.md` was **not present** at proposal time (`ls` confirmed
absent), so the distinctness audit below was derived directly from the
sources above. If a palette audit lands later, re-check §1.2/§2.2 against it
before implementation.

### Existing-concept occupancy (what P and Q must not re-use)

| Concept | Identity | Dominant palette / device |
|---|---|---|
| A | RPG status window | Navy HUD `#4b5088`, gauges, dark |
| B | Spell-card declaration | Crimson/black radial burst, dark |
| C | Title screen | Near-black/gold `#f7ecd6`/`#e8c988`, sparse logo |
| D | Dialogue log | Site theme vars, speech bubbles |
| E | Options/config menu | Site theme vars, pixel-font settings list |
| F | Bunbunmaru newspaper | Beige paper `#f3efe4`, ink `#1a1a1a`, print rules |
| **G** | **Hakurei omikuji** | **Washi `#fdf8ec`/`#e7d6ba`, vermilion `#a8241c`, gold `#c9a66b`, brown ink `#2a1a12`; vertical slip, rank glyph, lot No., seal stamp** |
| H | Eientei prescription | Mint green `#2e7d64` on `#f7fbf9`, dotted clinical lines |
| I | Comiket circle catalog | White/grey `#ffffff`/`#dddddd`, pink accent `#ff4d94` |
| J | DOS boot terminal | Teal/cyan `#4dd0e1` + amber `#ffca28` on `#101820`, CRT |
| K | Youkai bestiary | Navy `#1b2a4a`/`#0d1526`, gold `#ffca28`, dex number |
| L | Grimoire spread | Dark leather/brown `#1a0f0d`, gold leaf `#c9a227`, vellum light variant |
| M | Banquet invitation + ticket | Soft pink `#c98bb0` on light, plum ink `#4a2c40`; night-banquet dark variant |
| N | Gensokyo messenger chat | Site theme vars, chat stream, green `#3bc46a` presence |
| O | TCG battle card | Rainbow holo foil (`#ffd76a`, `#7ad9ff`, `#b98bff`, `#ff8ad1`), dark default |
| **P (now)** | Gensokyo Christmas | Night indigo `#0b1026`/`#1b2a52`, red `#d64545` + gold `#f2c14e`; CSS tree, string lights, ❄/✦ snowflakes |
| **Q (now)** | Nengajō greeting | Washi `#e9dcc0`/`#f7f1e3`, vermilion `#c93a2e`, brown ink `#2b1d16`; torii SVG, shooting star, letter panel |

Theme-level collisions also to avoid: `themes.css` `christmas` theme is
exactly P's current indigo/red/gold, and `newyear` theme is exactly Q's
current washi/vermilion — both cards currently *look like their own
season theme*, which is part of why they feel generic. The redesigns below
are hardcoded local palettes (the F/H/M pattern), not theme-var driven,
and deliberately depart from those two season themes.

Hard constraints honoured throughout: P keeps `id 'p'`, slug `christmas`,
duo Renko Usami + Maribel Hearn (`4. Other/[2] Hifuu Club/…`, via
`spriteUrl()`), hero = user-selected character, custom fields `wish` +
`gift`. Q keeps `id 'q'`, slug `newyear`, custom fields `resolution` +
`firstDream`, hero/shrine row. Both keep the footer disclaimer
(`Touhou Project © ZUN · Sprites by Majstek`). No new external assets, no
music, static CSS/SVG + sprite `<img>` only (no canvas/rAF inside cards),
so `modern-screenshot` foreignObject capture stays safe.

---

## 1. Concept P — "The Sealed Star: a Hifuu Club field report"

### 1.1 Touhou-specific concept idea

**Christmas as an unsolved anomaly, investigated by the Hifuu Club.**

The premise: Gensokyo has no Christmas — so a "Christmas" that appears
inside the barrier world is, by Hifuu logic, a *sealed phenomenon*:
something (a star, a light, a memory of a holiday the outside world
celebrates) that crossed the barrier and got walled off. Renko and Maribel
are not decorating a tree; they are the two researchers on the case, and
the card is their **field-report dossier** about the anomaly, with the
user's favourite character as the subject photographed inside the seal.

This is genuinely Hifuu-specific (barrier world, sealed knowledge,
forbidden-research framing from *Hopeless Masquerade* / *Urban Legend in
Limbo*) and uses the mandated duo in their actual role instead of as
generic flankers. It is not a holiday template: the "Christmas" content is
the *mystery*, and the date is evidence, not decoration. It also breaks
P's current B-adjacency: B is a spell-card *declaration* (burst, shout);
P becomes a quiet *investigation record* (dossier, seal, case notes).

### 1.2 Palette — light "field notebook", frost-lavender

| Role | Hex | Use |
|---|---|---|
| Paper (bg) | `#E9EAF4` | Card face; cold grey-lavender, not washi beige |
| Paper-2 (panels) | `#F6F7FC` | Dossier field panels |
| Ink | `#262244` | Primary text (deep violet-ink, not brown/black) |
| Ink-muted | `#6B6790` | Labels, secondary text |
| Barrier violet | `#6D5BD0` | Seal ring, kicker, active rules — the only saturated hue |
| Seal mint | `#2FA8A0` | Secondary accent: case tags, "sealed" markers (teal, not H's green, not J's cyan) |
| Seal pale | `#C9C2F2` | Hairlines, seal-ring echo |
| Warning (sparingly) | `#D98A2B` | *One* "unverified" marker only — no red, no gold |

**Light/dark justification.** Light is the identity (the F/H pattern: light
is the "true edition"). A field notebook is a daylight object, and going
light also solves P's current worst problem: it stops being a generic
dark-night gradient shared with A, B, J, K and O. Dark users still get the
same card (hardcoded light, like F); season themes may retint only the
seal-ring colour via `--season-accent`, never the ink. Contrast: ink
`#262244` on `#E9EAF4` ≈ 12:1; violet `#6D5BD0` on paper ≈ 5.2:1 (labels
only, ≥ 12px, bold). **Distinctness:** no vermilion/red (G, B), no gold
(C, K, L, O, current P), no indigo-night (A, J, K, current P), no pink
(I, M), no mint-green clinical (H), no beige (F, G, current Q). The
violet+teal pairing on cold lavender is unoccupied by any of A–O.

### 1.3 Signature visual devices (CSS/SVG only, capture-safe)

1. **The barrier seal** (replaces tree + lights): one static inline SVG
   behind the hero — concentric rings, a broken outer ring (a seal that
   doesn't fully close, which is the story), radial tick marks, and 8
   small danmaku dots placed on the ring. Static geometry only; no
   rotation animation (capture-safe, and a spinning seal would look
   broken in a PNG anyway). The hero sprite sits *inside* the seal.
2. **Dossier header strip**: a ruled "CASE FILE" header (CSS border +
   mono/dot font), with a small "SEALED / 봉인됨 / 封印" tag in mint and
   the date rendered as evidence (`12.25 — ANOMALY OBSERVED`), not as a
   festive sub-line.
3. **Evidence tags** for `wish`/`gift`: dashed-border "case note" and
   "requested evidence" panels (CSS only). No ornaments, no baubles.
4. Duo sprites are placed as **two researcher portraits flanking the
   seal**, each with a 1-line role caption (Renko: field researcher;
   Maribel: barrier specialist) — captions are i18n strings, sprites
   stay decorative `aria-hidden` as today.

### 1.4 Layout sketch — what stays, what changes

```
┌─ CASE FILE header (new) ──────────────────────────┐
│  kicker: 봉인된 별 / 封じられた星 / THE SEALED STAR │
│  nickname (hero name, serif, as today)             │
│  evidence line: 12.25 · barrier-world anomaly     │
├─ STAGE (changed) ─────────────────────────────────┤
│   [Renko]   ( barrier-seal SVG + hero sprite )   [Maribel] │
│   role captions under duo sprites                 │
├─ INFO (stays, re-framed as dossier fields) ───────┤
│  favourite character · main series · account type │
│  fub / parting / other-genre micro row            │
│  dislike / pairing note (conditional, as today)   │
├─ CUSTOM FIELDS (keys stay: wish, gift) ───────────┤
│  wish  → "조사 기록" case-note panel (dashed)     │
│  gift  → "요청 증거물" requested-evidence row    │
├─ footer disclaimer (unchanged) ───────────────────┤
```

Stays: all `useDerived` fields, duo order, hero selection, conditional
dislike/pairing, footer. Changes: header framing, stage device,
custom-field presentation, palette, all cliché decorations removed.

### 1.5 i18n name/desc + registry tag

| Lang | Name (`conceptP`) | Desc (`conceptPDesc`) |
|---|---|---|
| ko | 봉인된 별 — 히후우 클럽 사건 기록 | 장벽 너머에서 새어든 크리스마스를 렌코와 마에리베리가 사건 기록으로 남긴 카드입니다. |
| ja | 封じられた星 — 日巫子クラブの事件記録 | 障壁の外から漏れ込んだクリスマスを、蓮子とマエリベリーが事件記録として残したカードです。 |
| en | The Sealed Star — Hifuu Club Case File | A case file by Renko and Maribel on the Christmas that leaked through the barrier. |

Registry: `tag: 'CASE FILE'` (replaces `CHRISTMAS`). Keep `id 'p'`,
`slug 'christmas'`, sprite (Renko), `wish`/`gift` field keys, labels and
placeholders unchanged — only the in-card display titles for the two
custom fields change (see §1.3/§1.4).

### 1.6 Explicitly NOT used

No Christmas tree (CSS tiers, star, ornaments, trunk). No string lights
(SVG bulb strand). No snowflakes/❄/✦ glyphs. No red/gold night gradient.
No "SPELL CARD · 12.25" sub-line (that was B's device). No fortune,
rank, lot, or shrine framing. No canvas/rAF. The only "Christmas"
markers are the date-as-evidence line and the case-file premise.

---

## 2. Concept Q — "First Dawn / Hatsuyume: the year seen from the last night"

### 2.1 Touhou-specific concept idea

**New Year as the first light after the longest night — told through
`hatsuyume` (first dream), not through a shrine fortune.**

The premise: the New Year begins not at the shrine but at the moment
between sleep and sunrise, when the first dream of the year is seen.
The card is a **dawn-watch record**: a pre-dawn sky (still dark, the
first dream still half-remembered) giving way to a rising sun over a
Gensokyo ridgeline. The hero and the Hakurei shrine row stay, but the
shrine is re-framed as the *dawn sentinel* — Reimu watching for first
light — not as a fortune-teller. `resolution` becomes the **first vow**
spoken at dawn; `firstDream` becomes the dream itself, rendered as the
night-sky half of the card. This is distinct from G in *mechanism*
(G = draw a slip, get a verdict; Q = watch the sky, name a dream and a
vow) and from P (P = a sealed anomaly investigated in daylight;
Q = a pre-dawn vigil that ends in light).

### 2.2 Palette — pre-dawn indigo → dawn peach (dark, by design)

| Role | Hex | Use |
|---|---|---|
| Night (top) | `#141B3D` | Sky band, night half of the card |
| Dusk (mid) | `#3B3560` | Gradient mid-stop |
| Dawn peach | `#FFB38A` | Sun disc glow, first-light rule |
| Dawn rose | `#E86A7A` | Accent for dream panel + kicker only (rose, not vermilion) |
| Ink on night | `#F3EDE4` | Warm paper-white text on the dark sky |
| Ink on dawn | `#2B2138` | Text in the light lower half |
| Ridgeline | `#1B1430` | Silhouette hills (CSS/SVG path) |

**Light/dark justification.** Dark is the identity, deliberately the
inverse of P's new light identity, and it is *thematically load-bearing*:
the card's subject is the last night before sunrise. A light washi card
could not show first light arriving. The gradient is a *single
directional* night→dawn wash (top dark, bottom lit), not a flat night
gradient — the light itself is the device. **Distinctness:** no washi
(`#fdf8ec`/`#e9dcc0`), no vermilion (`#a8241c`/`#c93a2e`), no brown ink
(`#2a1a12`/`#2b1d16`), no gold (`#c9a66b`/`#f2c14e` — the current Q
shooting star's gold goes too). Indigo alone is shared with A/K, but
here it is a *sky* (gradient + sun + ridgeline), not an HUD/dex shell,
and the peach/rose dawn half is unoccupied by any concept. The
`newyear` theme in `themes.css` stays untouched and no longer matches
the card — that mismatch is intentional.

### 2.3 Signature visual devices (CSS/SVG only, capture-safe)

1. **First-light horizon** (replaces torii + shooting star): one static
   SVG — a sun disc half-risen behind a two-ridge silhouette path, with
   three thin concentric ray rings and a horizontal "first-light" rule
   across the card at the horizon line. Static; the sun is *already*
   risen (a finished moment, capture-safe).
2. **Plum branch (ume)** in the top corner: a small static SVG branch
   with three blossom clusters — the classic New Year motif that no
   other concept uses (no sakura, no pine, no torii). Keeps Q
   recognisably New Year without the shrine gate.
3. **Two-panel dawn split for custom fields**: `firstDream` rendered in
   the night half (pale text on `#141B3D`, "last night's sky" panel);
   `resolution` rendered in the dawn half ("first vow" panel). The
   visual split *is* the meaning: dream belongs to night, vow to day.
4. A single static star field (4–6 SVG dots, no ❄/✦ glyphs, no
   animation) in the night half only.

### 2.4 Layout sketch — what stays, what changes

```
┌─ NIGHT HALF (dark) ───────────────────────────────┐
│  kicker: 첫 여명 / はつひかり / FIRST DAWN         │
│  greeting (as today, serif) + letter-body line    │
│  FIRST DREAM panel — firstDream (night panel)     │
├─ FIRST-LIGHT HORIZON (new SVG device) ────────────┤
│  sun disc + ridgeline + plum branch corner        │
├─ DAWN HALF (lit) ─────────────────────────────────┤
│  nickname                                         │
│  shrine row: Reimu sprite · Hakurei Shrine · hero │
│  info columns: series · account · fub · parting · │
│  other-genre (as today)                           │
│  dislike / pairing note (conditional, as today)   │
│  RESOLUTION panel — "first vow" (dawn panel)      │
├─ footer disclaimer (unchanged) ───────────────────┤
```

Stays: all `useDerived` fields, hero/shrine row (sprite + label +
`charName`), info columns, conditional note, both custom-field keys,
footer. Changes: greeting area moves into the night half, letter panel
dissolves into the two-half composition, torii/shooting-star/letter-box
removed, palette and devices replaced.

### 2.5 i18n name/desc + registry tag

| Lang | Name (`conceptQ`) | Desc (`conceptQDesc`) |
|---|---|---|
| ko | 첫 여명 — 첫 꿈 | 새벽 하늘과 첫 꿈, 올해의 다짐을 담은 첫 여명의 카드입니다. |
| ja | 初光 — はつゆめ | 夜明けの空と初夢、今年の誓いを込めたカードです。 |
| en | First Dawn — Hatsuyume | A first-dawn card of the year's first dream and first vow. |

Registry: `tag: 'FIRST DAWN'` (replaces `NENGAJO`). Keep `id 'q'`,
`slug 'newyear'`, sprite (Reimu), `resolution`/`firstDream` field keys,
labels and placeholders unchanged — only in-card display titles change
(`resolution` → first-vow wording, `firstDream` → dream wording, kicker
→ first-dawn wording).

### 2.6 Explicitly NOT used

No omikuji slip, no rank glyphs (大吉/吉/凶…), no lot number, no seal
stamp, no oracle/advice panel, no washi/vermilion/brown palette. No
torii (SVG or implied), no shooting star, no nengajō letter-box frame.
No fortune framing of any kind — `resolution` is a vow, not a
prediction. No red/gold, no sakura. This is the inverse of G: G looks
*down* at a drawn slip; Q looks *up* at a rising sun.

---

## 3. Recommendation & implementation order

Implement **Q first, then P**. Q's change is self-contained (one
component + one CSS file + two i18n entries + one registry `tag`) and
its distinctness from G is the user's most explicit complaint, so it
validates the "new device, new palette" approach fastest; P's dossier
re-frame touches more surface (header, stage, duo captions, custom-field
presentation) and benefits from Q landing first as a worked example of
the new P/Q house style (hardcoded local palette, no season-theme
dependence). Whichever order is chosen, **do not** implement P as a
palette-only reskin of the tree/lights card — the device replacement
(§1.3) is the point, and a reskin would reproduce the cliché complaint.

**Q implementation order (files to touch):**
1. `src/concepts/ConceptQ.css` — new night→dawn palette, horizon/sun/
   ridgeline/plum SVG classes, night/dawn panels; delete torii,
   shooting-star, letter-box styles.
2. `src/concepts/ConceptQ.tsx` — horizon SVG, split layout (night half:
   kicker/greeting/dream; dawn half: nickname/shrine/columns/vow),
   new kicker/dream/vow display strings; keep all data bindings.
3. `src/data/i18n.ts` — `conceptQ`/`conceptQDesc` (ko/ja/en).
4. `src/concepts/registry.ts` — Q `tag: 'FIRST DAWN'` only.

**P implementation order (files to touch):**
1. `src/concepts/ConceptP.css` — light field-notebook palette, seal SVG
   classes, dossier header/evidence panels; delete tree, lights,
   snowflake, night-gradient styles.
2. `src/concepts/ConceptP.tsx` — case-file header, barrier-seal SVG
   stage with duo role captions, evidence panels for `wish`/`gift`;
   keep all data bindings and duo sprite paths.
3. `src/data/i18n.ts` — `conceptP`/`conceptPDesc` (ko/ja/en).
4. `src/concepts/registry.ts` — P `tag: 'CASE FILE'` only.

Verification after each: capture both cards in all three languages via
the existing PNG export path (static CSS/SVG only — if anything needs
canvas/rAF, it is out of scope), confirm no other concept's CSS was
touched, and confirm the two cards side-by-side read as unrelated
concepts: a daylight violet/teal dossier vs. a pre-dawn indigo/peach
sky — neither washi, neither vermilion, neither a tree.
