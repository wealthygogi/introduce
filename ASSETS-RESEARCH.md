# Assets Research — Christmas / New Year Touhou Self-Intro

> Research only. No site source files were edited. Checked 2026-12-25.
> Repo: React 18 + Vite 5 + TypeScript, deployed to GitHub Pages (`base: /introduce/`).
> This is not legal advice. Touhou Project © ZUN / Team Shanghai Alice.

## TL;DR

- **You already own the one asset that matters.** The 16×16 pack in `public/` is
  already licensed for exactly this use (non-commercial, credit Majstek) and is
  already wired into the site with credits. Do not re-download it.
- **Download nothing else for v1.** Everything seasonal (snow, danmaku snow,
  ornaments, hatsumode, kagami-mochi, shooting stars) is buildable in pure
  CSS/SVG/canvas with zero copyright risk.
- **Optional, low-risk add-on:** the Void dancer Danmaku Sprite Pack (free,
  credit-if-used, fan-guidelines-bound) if static bullet sprites are wanted
  instead of canvas-drawn bullets.
- **Never hotlink or redistribute:** ripped game sprites/ending art/BGM,
  pixiv/BOOTH illustrations without explicit permission, YouTube/Bilibili
  thumbnails, and anything from `thpatch` sprite dumps.
- **Seasonal plan:** auto-switch `christmas` Dec 25–31 → `newyear` Jan 1–15 →
  `winter` thereafter, with a manual override toggle (stored in localStorage,
  following the existing `ThemeContext` pattern). No new asset is needed for
  any of the three.

---

## 1. What already exists in this repo

### `public/Touhou 16x16 Mini Pack Full/` — 143 files, 644 KB

| Group | Files |
|---|---|
| `1. Mainline Games/` (31 game folders, TH06–TH16 era) | 112 |
| `2. Spin-offs/` (Double Spoiler, Sunken Fossil World, etc.) | 12 |
| `3. Manga/` (Forbidden Scrollery, Silent Sinner in Blue, …) | 10 |
| `4. Other/` — `[1] Main Characters` (Reimu, Marisa), Hifuu Club, Misc | 6 |
| `Cover.png` (630×500) + `Full.png` (192×496 tilesheet) | 2 |
| `License.txt` | 1 |

- 142 PNGs, all 16×16 pixel sprites (4/8-bit indexed colour), one file per
  character, named e.g. `Reimu Hakurei.png`, `Cirno.png`. Includes the
  seasonal picks you'd want: **Cirno** (ice fairy — winter mascot), **Reimu,
  Marisa, Sakuya, Patchouli, Letty Whiterock, Chen, Rin Satsuki**.
- `dist/Touhou 16x16 Mini Pack Full/` is a byte-identical copy (Vite copies
  `public/` verbatim; `diff -rq` clean). `dist/` is gitignored — the `public/`
  copy is the only source of truth, and it **is** git-tracked (143 files).
- **Source verified:** this is the *Touhou Mini Pack* by Reale-ly /
  Majstek — https://reale-ly.itch.io/touhou-mini-pack (free download,
  "Touhou 16x16 Mini Pack Full.zip", 355 KB). The bundled `License.txt` matches
  the itch.io page word-for-word:

  > Use in all non-commercial projects; may edit/modify. NOT commercial
  > (without permission) or NSFW/R-18. MUST credit "Majstek".
  > Contact: @majstek3 / @reale_ly.

- **Already integrated, already credited.** `src/data/characters.ts` maps 126
  roster entries to these paths (`${base}Touhou 16x16 Mini Pack Full/${rel}`),
  and credits appear in `Footer.tsx` and in Concepts A, B, C, F, G
  ("Touhou Project © ZUN · Sprites by Majstek"). Usable as-is for a
  non-commercial personal site. Caveats: (a) 16×16 is tiny — render at
  `image-rendering: pixelated` and integer scale (2×/3×/4×); at 1× it will be
  invisible. (b) The pack covers Windows-era characters only (EoSD→FW);
  newer characters are absent — irrelevant for a seasonal hero.
- **Seasonal theme already exists too:** `ThemeContext` supports
  `light | dark | spring | summer | autumn | winter`, and
  `src/styles/themes.css:119` defines a winter palette (`--bg #f1f8fc`,
  `--accent #5ea3cc`). The Christmas/New Year work is a *variant/overlay* on
  this, not a from-scratch theme.

### Existing Touhou references in `src/`

Widespread and intentional (not stray): `src/data/characters.ts` (126-char
roster), `src/data/i18n.ts` (ko/ja/en copy), `src/concepts/registry.ts`
(sprite path per concept), 15 concept components, and the card-maker itself
("Touhou Friend Intro Maker", README). The site is a fan-work card maker —
a Christmas/New Year layer fits its existing identity; it does not need a
new asset pipeline.

---

## 2. Free / legitimately-usable Touhou assets (external candidates)

### Governing rule (read first)

Team Shanghai Alice fan-content guidelines (updated 2020-11-10):
https://touhou-project.news/guidelines_en/

- Fan works must carry a clear "fan work based on Touhou Project" note.
- **Never:** extract anything from official games; pass fan work off as
  official; use other fans' work without their permission; commercial use
  by legal persons / monetised distribution.
- Distribution is framed around doujin events/shops, free-to-play browser
  games, video platforms — a free, ad-free, personal GitHub Pages site is
  the grey zone most fan sites live in. Keep it: **free, no ads, no
  paywalls, no donations tied to content, fan-work disclaimer visible.**
  This is risk-tolerance, not a guarantee.

### Candidate table

| # | Candidate | URL | License / terms | Format | Verdict |
|---|---|---|---|---|---|
| 1 | **Touhou Mini Pack (already in repo)** | https://reale-ly.itch.io/touhou-mini-pack | Non-commercial, editable, **must credit Majstek** | 16×16 PNG, 142 sprites + tilesheet | ✅ USE (already present) |
| 2 | **Danmaku Sprite Pack** by Void dancer | https://void-dancer.itch.io/danmaku-sprite | Free, editable, "credit if used", must abide by Touhou fan guidelines. No explicit non-commercial clause on the page — treat as non-commercial fan use only. | `Danmaku.rar` 2.6 MB, bullet PNGs mimicking official style (original art, not rips) | 🟡 OPTIONAL — only if static bullets wanted; canvas bullets are safer & lighter |
| 3 | **Kosuzu Motoori Sprite Pack** by poohcom1 | https://poohcom1.itch.io/kosuzu-sprite-pack | Free for any project abiding by fan guidelines; credit "nice but not required"; author disclaims ownership (© ZUN) | PNG spritesheets, GIFs, .aseprite, 273 KB | 🟢 SAFE but unnecessary — one character, animated-game scope; only if a Kosuzu mascot is wanted |
| 4 | itch.io Touhou asset index | https://itch.io/game-assets/free/tag-touhou | Per-item; many are single-character fan packs | varies | 🟡 Browse only; verify each item's own license page before use — no blanket trust |
| 5 | **ZUN official site** (th166.net / tasofro.net) | https://www.tasofro.net/ · https://www.th166.net/ | Games/CDs are for purchase. **No general free-illustration / free-BGM licence found** for redistribution on a web page; site wallpapers/samples are for personal viewing, not redistribution. | — | 🔴 Do not hotlink/redistribute. Link out only |
| 6 | **Official free music** (ZUN free BGM / Touhou Digital Music Distribution) | https://www.tasofro.net/ · Touhou Digital Music Distribution (via official channels) | Tracks are sold, not freely redistributable. "Free" game-demo music (e.g. TH17 demo) is a demo of a commercial product, not a web licence. | MP3/FLAC | 🔴 No BGM from Touhou. Use original / CC0 music instead (see §5) |
| 7 | **Wikimedia Commons** — Category:Touhou Project | https://commons.wikimedia.org/wiki/Category:Touhou_Project | Commons accepts only freely-licensed material; character artwork is overwhelmingly **non-free / fair-use on Wikipedia only**, not Commons-reusable. Category is mostly text/covers/screenshots. | — | 🔴 Not a sprite/art source. The famous Reimu+Marisa image (en.wikipedia File:) is non-free fair use — **do not reuse** |
| 8 | **OpenGameArt.org** | https://opengameart.org/ | Individual items carry OGA-BY/CC licences, but there is **no Touhou-specific licensed art** there (search returns generic bullets/music). | — | 🟢 Safe for *generic* snow/particle/music assets under their per-item licence; not a Touhou source |
| 9 | **BOOTH / pixiv / Shrine Maiden asset threads** (e.g. tsukuneshiki立ち絵, p-lux SD素材集, dspse dot絵) | https://booth.pm/ · https://www.shrinemaiden.com/index.php?topic=130.0 | Many are free-download *for doujin use only*, some paywalled, terms often Japanese-only and doujin-scoped. Some are rips/redraws of game art. | PSD/PNG | 🔴 Verify each item individually; default NO for a public web page. Rips = extracted-from-game violation |
| 10 | **thpatch sprite/image dumps, game rips, YouTube/Bilibili thumbnails, wiki sprite pages** | e.g. https://www.thpatch.net/ | Extracted from official games | PNG | 🔴🔴 Never. Directly violates guideline "extracted from official games"; hotlinking also breaks on ToS and is fragile |
| 11 | **Fonts already used** (Press Start 2P, DotGothic16, Noto Sans/Serif KR+JP) | Google Fonts | OFL — fine, already in use | webfont | ✅ Keep |

**Bottom line:** there is no safe, licensed, ready-made "Christmas Touhou
illustration / BGM" pack. Any such download would be ripped, fair-use-only,
or doujin-scoped. The two genuinely clean options are the pack you already
have (#1) and original CSS/canvas art.

---

## 3. Christmas + New Year × Touhou design directions

Shared building blocks (all zero-asset, §4): the existing 16×16 sprites
scaled pixelated, the existing winter theme, and canvas/CSS effects.

### Direction A — "Gensokyo Christmas Eve" (default, recommended)

- **Visual:** deep-night sky `#0b1026` → `#1b2a52` gradient, snow-ground
  card, string lights (CSS radial-gradient bulbs + `drop-shadow` glow)
  across the header, a pixelated Reimu + Marisa hero pair, Cirno as a
  "snow fairy" accent. Spell-card frame around the intro card (double
  border, corner ornaments, "Spell Card" tag like Concept B).
- **Palette:** night indigo + ice blue `#5ea3cc` (existing winter accent)
  + candy red `#d64545` (Reimu ribbon / Scarlet Devil) + gold `#f2c14e`
  (star / kagami-mochi). Red+gold reads Christmas without copying any art.
- **Motion:** canvas snowfall (layered, wind drift); ornaments sway via
  CSS `transform-origin: top` keyframes; danmaku-snow: bullets that fall
  like snow and twinkle.
- **Sections:** Hero (title + snow + Reimu/Marisa sprites) → "About me"
  as a shrine notice board (掲示板) → favourite-character picker (existing
  roster) → spell-card "profile" → footer with fan-work disclaimer +
  Majstek credit (already present).

### Direction B — "Hatsumode / First Dream" (New Year)

- **Visual:** dawn / vermilion-torii palette, kagami-mochi (two stacked
  circles, CSS) as a logo motif, omikuji fortune slip drawn in CSS
  (vertical text, existing DotGothic16 / JP support), "first dream"
  (初夢) shooting-star header: a CSS star streak across the hero.
- **Palette:** vermilion `#c93a2e`, washi paper `#f7f1e3`, indigo night
  `#1d2b53`, gold. Shares the gold with Direction A so the switch is
  seamless.
- **Motion:** star streak on load (one-shot), slow rising steam from a
  CSS yokan/mochi illustration, omikuji "draw" micro-interaction.
- **Sections:** Hero (hatsumode greeting, date-aware "あけましておめでとう")
  → omikuji card (random fortune = your current goal/mood) → about →
  New Year resolution list as "spell cards" → footer.

### Direction C — "Danmaku Snowfall / Winter Festival" (persistent winter)

- **Visual:** keep the existing light `winter` theme; add a danmaku
  canvas layer where bullets are snowflakes/stars orbiting the hero card
  (attract-mode, no gameplay). Yuletide tree = CSS triangle stack with
  glowing pixel ornaments; Sakuya's clock motif as a rotating CSS gear.
- **Palette:** existing winter (`#f1f8fc` / `#5ea3cc`) + plum `#7b4b94`
  (Yukari gap) accents.
- **Motion:** pointer-parallax snow, gentle danmaku swirl, `prefers-reduced-motion`
  respected (static snow, no swirl).
- **Sections:** same as A, winter-neutral copy — this is the fallback
  mode that stays on after Jan 15.

**Pick one primary (A) + one seasonal swap (B) + C as the persistent
fallback.** All three share the same snow/danmaku engine and sprite set.

---

## 4. Pure CSS / canvas — no external assets needed

| Effect | Technique | Notes |
|---|---|---|
| Snowfall | `<canvas>` rAF, 3 depth layers, wind sine drift, devicePixelRatio scaling, pause when tab hidden | ~60 lines; cap particle count on small screens; respect `prefers-reduced-motion` |
| Danmaku snow / bullets | Same canvas: circles + star polygons, coloured (red/blue/green/gold), slow fall + twinkle; optional "orbit" mode around hero | Drawn procedurally — no Void dancer pack needed |
| String lights / ornaments | CSS gradients + `box-shadow` glow, `transform-origin: top` sway keyframes | DOM, cheap |
| Shooting star (初夢) | CSS keyframe translating a gradient streak + trail, one-shot on load | — |
| Kagami-mochi / torii / tree | Inline SVG, hand-drawn simple geometry | No art licence issues; keep generic (torii shape is a generic motif, but label it as a design motif, not a game asset) |
| Pixel sprites | Existing 16×16 PNGs at 3×–4× with `image-rendering: pixelated` | Already licensed/credited |
| Music | **None from Touhou.** If audio is wanted: generate a tiny WebAudio chime/bell arpeggio in code, or a CC0 bell track from OpenGameArt (per-item licence) — muted-by-default, user-toggle only | Autoplay policies require a user gesture anyway |

Performance: one canvas, `requestAnimationFrame`, no images beyond the
existing 644 KB pack; lazy-mount the effect only when the seasonal mode
is active.

---

## 5. Seasonal timing plan (from 2026-12-25)

| Window | Mode | Content |
|---|---|---|
| **Dec 25 – Dec 31** | `christmas` | Direction A. Hero copy: "メリークリスマス / Merry Christmas". Gold/red accents on top of winter theme. |
| **Jan 1 – Jan 15** | `newyear` | Direction B (hatsumode / 初夢 / kagami-mochi / omikuji). Vermilion + washi palette. |
| **Jan 16 – Feb 28** (or until manual change) | `winter` | Direction C, existing winter theme + snow. Persistent winter mode. |
| **Mar 1+** | default (`light`/`dark`, stored preference) | Seasonal layer auto-disables; manual toggle can still force it. |

Auto-switch logic (fits `ThemeContext`): on mount, if no stored seasonal
override, pick mode from `new Date()` (local time; consider `Asia/Tokyo`
for a JP-flavoured site — decide once). Stored user choice wins. Manual
toggle: a small seasonal switcher (Christmas 🎄 / New Year 🎍 / Winter
❄️ / Off) writing to the same `localStorage` key pattern as
`introduce:theme`. Fallback if the user wants manual-only: same toggle,
auto-switch disabled by a one-line flag. Edge cases: timezone near
midnight Jan 1 — accept a few hours of drift; year rollover handled by
month/day only, not year.

---

## 6. Recommendation (ranked)

1. **Download nothing.** Ship the seasonal layer with the existing
   Majstek pack + existing winter theme + CSS/canvas effects. Zero new
   licence surface, zero new files beyond code.
2. **Optional:** Void dancer Danmaku Sprite Pack
   (https://void-dancer.itch.io/danmaku-sprite) — only if static bullet
   sprites look better than canvas-drawn ones. Credit "Void dancer" in
   the footer, non-commercial use only, and keep the pack's files in the
   repo (no hotlinking to itch.io).
3. **Never:** game rips / thpatch dumps, official illustrations or BGM,
   pixiv/BOOTH art without explicit web permission, Wikipedia fair-use
   images, hotlinking any of the above.
4. **Music:** none. WebAudio bells or a CC0 track only, opt-in.
5. **Implementation order:** (a) seasonal mode + auto-switch + toggle;
   (b) snow/danmaku canvas; (c) Christmas hero (A); (d) New Year swap
   (B); (e) winter fallback (C) = existing theme + snow.

### Copyright-safe wording (footer / about)

> This is an unofficial fan-made personal site, not affiliated with or
> endorsed by Team Shanghai Alice or ZUN. Touhou Project © ZUN.
> Pixel sprites by Majstek (non-commercial use, via the Touhou Mini Pack
> on itch.io). Seasonal artwork and effects are original CSS/SVG/canvas
> work; no assets were extracted from official games.

Keep that note visible (the guidelines require a clear fan-work note),
keep the site free and ad-free, and do not claim any seasonal art as
official Touhou material.
