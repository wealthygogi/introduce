# Palette / Visual-Identity Audit — ConceptA–ConceptQ

Audit only. Sources: `src/concepts/ConceptA.tsx`–`ConceptQ.tsx`, their `.css`, `src/concepts/registry.ts` (id/tag/slug), Korean names from `src/data/i18n.ts`. Palettes below are the **default (non-`[data-theme='dark']`/light) frame/card background + dominant accents** as written in CSS. Most concepts rebind on `data-theme` and retint accents via `--season-accent`; where that matters it is noted. "Light/dark" = default rendering.

Legend for device columns: ✓ = present / prominent; (s) = small/secondary; — = absent.

## Master table

| ID | Name (ko) | Tag | Slug | Dominant palette (frame/card bg → accents) | Key motif / visual device | Light / Dark | Fortune ranks | Lot no. | Torii | Washi / paper | Vermilion | Pixel sprite prominent | Tree / lights / snow |
|----|-----------|-----|------|----------------------------------------------|----------------------------|--------------|---------------|---------|-------|---------------|-----------|------------------------|----------------------|
| A | RPG 상태창 | PLAYER STATS | `rpg-status` | `#1c2033`→`#0a0b13` navy HUD; border `#48507a`; text `#eef1f8`; gold `#ffce54`/`#ffb454` | Status window: titlebar, left/right split, gauge bars, Lv | Dark (light = parchment-HUD variant) | — | — | — | — | — | ✓ portrait (left column) | — |
| B | 스펠 카드 선언 | SPELL CARD | `spell-card` | Radial burst `#6b0f24`→`#290611`→`#070204` crimson/black; cream `#f7e9d8`; gold `#ffcf8c` | Spell-card declaration: radial burst, rings, difficulty stars, caster | Dark (light = cream/crimson variant) | — | — | — | — | (s) crimson family, not vermilion ink | ✓ caster | — |
| C | 타이틀 화면 | TITLE | `title-screen` | `#14131c`→`#07070b` near-black; gold `#e8c988`; ivory `#eee6d6` | Title screen: giant hero nickname/logo, corner brackets, `▶` menu list | Dark (light = ivory/gold variant) | — | — | — | — | — | ✓ hero photo | — |
| D | 대화창 | DIALOGUE | `dialogue` | **No fixed hexes** — site vars `--bg-card`/`--accent`/`--accent-strong` (default theme accent `#6a5acd`) | Dialogue log: nameplate, portrait, first-person speech bubbles | Theme-adaptive | — | — | — | — | — | ✓ portrait (64px) | — |
| E | 설정 화면 | CONFIG | `config-menu` | **No fixed hexes** — site vars `--bg-card`/`--accent-strong`/`--fg` | Options/config menu: titlebar, checklists, cursor, toggle rows | Theme-adaptive | — | — | — | — | — | (s) | — |
| F | 분분마루 신문 | NEWS | `newspaper` | Paper `#f3efe4`/`#e9e2d0`; ink `#1a1a1a`; accent `#a3241c`; double-rule border | Newspaper front page: masthead, drop cap, multicolumn article, index/ad box | Light (dark = "night print run") | — | — (issue no. only) | — | ✓ newsprint (not washi) | (s) `#a3241c` accent — closest to G's vermilion | (s) | — |
| G | 하쿠레이 오미쿠지 | FORTUNE | `fortune` | Slip `#fdf8ec` on tan `#e7d6ba`→`#d9c19c`; vermilion `#a8241c`; ink `#2a1a12`; gold `#c9a66b`; muted brown `#8a6a52` | Omikuji slip: giant rank, vertical writing, oracle rows, circular seal/stamp | Light (dark = "night shrine": `#211a13`/`#ff6f57`) | ✓ 大吉/中吉/吉/小吉/末吉/凶 | ✓ 1–88 | — (Reimu sprite icon only) | ✓ slip paper | ✓ `#a8241c` | (s) shrine icon only | — |
| H | 영원정 처방전 | Rx | `prescription` | Ruled paper `#f7fbf9`; green `#2e7d64`/`#1e3a34`; lines `#d8e6e0`; stamp `#b3261e` | Prescription chart: ℞ header, ruled lines, vitals, dosage/check items | Light | — | — | — | ✓ ruled prescription paper | (s) stamp `#b3261e` only | (s) | — |
| I | 코미케 서클 | CIRCLE | `circle` | White `#ffffff`; ink `#222222`/`#1a1a1a`; pink `#c2185b`/`#ff4081`; new-book `#fff0f5` | Comiket circle catalog: booth/space no., catalog columns, cut/new-book tags | Light | — | — | — | — (plain white catalog) | — | (s) | — |
| J | 레트로 PC-98 | PC-9801 | `pc98` | Terminal `#101820`; cyan `#4dd0e1`; amber `#ffca28`; text `#e0f7fa`/`#fffde7`; dim `#5c8a91` | DOS/PC-98 boot terminal: prompts, ASCII trim, scanlines, config dump | Dark (light = bright terminal variant) | — | — | — | — | — | (s) | — |
| K | 요괴 도감 | DEX | `bestiary` | Navy `#1b2a4a`→`#0d1526`; gold `#ffca28`; text `#e8eefc` | Bestiary/dex card: dex no., classification grid, danger stars, gauges | Dark (bright variant exists) | — | (s) dex no. (not a fortune lot) | — | — | — | (s) | — |
| L | 브와르 마도서 | GRIMOIRE | `grimoire` | Leather `#3e2723`→`#1a0f0d`; gold leaf `#c9a227`; cream `#f5e8c6`/`#e8d7ab` | Grimoire spread: thick leather cover, gold-leaf inner border, index/archive | Dark (light = pale vellum/parchment) | — | — | — | (s) parchment only in light variant | — | — | — (✦/❧ ornaments, not snow) |
| M | 연회 초대장 | BANQUET | `banquet` | Soft pink `#fffbfd`→`#ffeef5`; plum ink `#4a2c40`; accent `#c98bb0`; frame `#f0c4da` | Banquet invitation + ticket stub: perforated stub, program, seal | Light (dark = "night banquet") | — | — | — | — (invitation paper) | — | (s) | — |
| N | 겐소쿄 메신저 | @CHAT | `messenger` | **No fixed hexes** — site vars `--bg-card`/`--accent`; online green `#3bc46a` only | Messenger profile: cover banner, avatar, chat bubbles, handle | Theme-adaptive | — | — | — | — | — | ✓ avatar + cover sprite | — |
| O | 트레이딩 카드 | TCG | `tcg` | Rainbow foil `#ffd76a`/`#ff8ad1`/`#7ad9ff`/`#b98bff`/`#6ee7d8`; dark face `#241f36`→`#12101c` | TCG battle card: holo foil frame, HP, energy types, art plate | Dark (light = "reverse holo") | — | — | — | — | — | (s) art sprite | — |
| P | 겐소쿄 크리스마스 | CHRISTMAS | `christmas` | Night-indigo `#0b1026`→`#1b2a52`→`#0b1026`; gold `#f2c14e`; red `#d64545`; pale `#eef1ff` | Christmas spell-card: CSS tree + string lights + snowflakes (see §3) | Dark (fixed) | — | — | — | — | (s) red `#d64545`, not vermilion ink | ✓ hero 64px + duo 48px | ✓ all three |
| Q | 연하장 | NENGAJO | `newyear` | Washi `#e9dcc0`→`#f7f1e3`; vermilion `#c93a2e`; ink `#180c06`/`#2b1d16`; brown `#7a5c48`; navy `#1f355e` | Nengajō greeting letter: torii SVG, shooting star, centered greeting + letter panel | Light (fixed) | — (explicitly none) | — (explicitly none) | ✓ SVG torii (110×64) | ✓ washi | ✓ `#c93a2e` | (s) Reimu icon 48px only | — |

## 1. ConceptG (omikuji) vs ConceptQ (nengajō) — overlap

**Exact hex overlap: none.** No hex value appears in both `ConceptG.css` and `ConceptQ.css`.

| Role | G (`--cg-*`) | Q (literal) | Relation |
|------|--------------|-------------|----------|
| Paper | `#fdf8ec` (slip), tan frame `#e7d6ba`→`#d9c19c` | `#e9dcc0`→`#f7f1e3` frame, `#fffdf6` letter | Same washi/cream *family*, different values |
| Vermilion | `#a8241c` (rank, frame, seal) | `#c93a2e` (border, kicker, letter) | Both vermilion-family; **not** the same red. Q is brighter/more saturated |
| Ink | `#2a1a12` | `#180c06` / `#2b1d16` | Same near-black-brown family, different values |
| Secondary brown | `#8a6a52` (lot/empty/footer) | `#7a5c48` (body/labels), `#ab8f78` (footer) | Same warm-brown family |
| Gold | `#c9a66b` (rules, dividers) | — (no gold) | G only |
| Dark variant | `#211a13` paper, `#ff6f57` red, `#e3bb74` gold | — (Q is fixed light) | G only |

**Shared devices:** `Noto Serif KR/JP` serif; light default; vermilion double/offset ring border on the inner panel (G: inset double border; Q: border + `outline-offset`); Reimu sprite as shrine icon; shrine framing; centered name in a bordered block.

**Deliberately distinct (per Q's own header comment):** Q has **no** fortune rank, **no** lot number, **no** seal/stamp; G has all three plus vertical (`writing-mode: vertical-rl`) columns. Q instead adds a torii SVG, shooting-star SVG, and a centered greeting letter. G's dark "night shrine" variant (`#ff6f57` on `#211a13`) is the only dark version of this family.

## 2. Already-taken — avoid duplicating in P/Q redesigns

**Palettes taken:** navy HUD `#0a0b13/#1c2033` (A); crimson radial `#290611` (B); near-black/gold `#07070b/#e8c988` (C); beige newsprint `#f3efe4` + ink (F); tan/washi + vermilion `#a8241c/#c9a66b` (G); mint/teal prescription `#2e7d64/#f7fbf9` (H); white/pink catalog `#c2185b` (I); PC-98 cyan/amber `#101820/#4dd0e1/#ffca28` (J); navy/gold dex `#1b2a4a/#ffca28` (K); brown-leather/gold `#1a0f0d/#c9a227` (L); pink/plum `#ffeef5/#4a2c40` (M); rainbow foil (O); night-indigo/red/gold (P); washi/vermilion `#e9dcc0/#c93a2e` (Q).

**Motifs/devices taken:** status window + gauges (A); spell-card burst + rings + difficulty stars (B); title screen + `▶` menu (C); speech-bubble dialogue (D); config menu/checklists (E); newspaper (F); omikuji rank/lot/vertical writing/stamp (G); prescription/℞/ruled paper (H); circle catalog/booth no. (I); DOS boot terminal (J); bestiary/dex no./danger stars (K); grimoire (L); invitation + ticket stub (M); messenger chat (N); TCG holo card (O); Christmas tree/lights/snow (P); nengajō torii/greeting letter (Q). Fortune ranks and lot numbers belong **only** to G; torii belongs **only** to Q.

## 3. ConceptP (Christmas) — cliché / generic-device inventory

P is the most generic card in the set: every device is a stock Christmas cliché, built from static CSS/SVG only. Enumerated from `ConceptP.css`/`ConceptP.tsx`:

1. **Night-indigo gradient** — `linear-gradient(180deg, #0b1026, #1b2a52, #0b1026)` frame.
2. **Gold + red double ring frame** — gold `#f2c14e` border, red `#d64545` offset ring (echoes the site's winter theme accent).
3. **String lights** — full-width SVG light string across the top (`cp-lights`, 44px).
4. **CSS Christmas tree** — three stacked `clip-path` triangle tiers, green `#2e7d4f`→`#1c5a36`, brown trunk `#6b4226`.
5. **Star topper** — glowing gold `★` on the tree apex.
6. **Bauble ornaments** — four glowing dots in red/gold/blue/pink (`#d64545`, `#f2c14e`, `#7ad9ff`, `#ff9ec6`).
7. **Snowflakes** — absolutely-positioned glowing flake glyphs (`cp-flake`).
8. **Red/gold palette throughout** — gold used 8× (kicker, title glow, sprite frame, wish border), red title shadow and wish-box tint.
9. **"Gift" field** — a `🎁`-style wish/gift row (`cp-gift`), plus a dashed gold "wish" box.
10. **Duo sprite pairing** — hero sprite (64px, gold frame) + two 48px companion sprites, the only card whose sprite is staged as a *scene* rather than a portrait.

Nothing in P is Touhou-specific except the sprites; the frame, tree, lights, snow, and red/gold night scheme are interchangeable with any generic Christmas card. A redesign should drop at least the tree/lights/snow triad (its only unique devices) and the indigo+gold+red night gradient, which also collides with A/K navy-gold and O's gold/blue/pink.
