# Survey: `/Users/al03037325/private/introduce` — Christmas / New Year planning baseline

> Investigation only. No source file was edited. Only this report was created.
> HEAD at survey time: `8cac46e` (2026-07-20) “Add form persistence, share links, and tweet sharing”; branch `main`, tracking `origin/main`. Working tree was clean when sampled.

## 0. What this site actually is (read this first)

**Not a personal self-introduction page.** It is a **Touhou-themed “트친소 메이커” (Twitter-friend intro card maker)**: a visitor enters *their own* nickname / favorite character / series / account type, picks one of 15 card concepts, previews it, and downloads it as PNG.

- Title (`index.html`): `東方 트친소 메이커`; hero (`src/data/i18n.ts`): ko `동방 트친소 메이커` / ja `東方 自己紹介 メーカー` / en `Touhou Friend Intro Maker`.
- **No real person is introduced** — no author name, bio, or personal links anywhere in `src/`. The only named people are fictional Touhou characters (data, §3.4) and credit links in `src/components/Footer.tsx`: sprite artist Majstek (`https://twitter.com/majstek3`), repo `https://github.com/wealthygogi/introduce`, plus a “NOT AFFILIATED WITH TEAM SHANGHAI ALICE” disclaimer.
- Live demo per README: `https://wealthygogi.github.io/introduce/`.

## 1. Stack, scripts, build / deploy

### `package.json`
- `name: introduce`, `private: true`, `version: 0.1.0`, `type: module`.
- Scripts:
  - `dev` → `vite`
  - `build` → `tsc -b && vite build && cp dist/index.html dist/404.html` (SPA fallback for GitHub Pages)
  - `preview` → `vite preview`
  - `qa:visual` → `node tests/visual/capture.mjs`
- Runtime deps: `react`/`react-dom` ^18.3.1, `react-router-dom` ^6.26.2, `modern-screenshot` ^4.7.0 (PNG capture).
- Dev deps: `vite` ^5.4.10, `@vitejs/plugin-react` ^4.3.3, `typescript` ^5.6.3, `playwright` ^1.61.1.
- No Tailwind, no CSS framework, no UI library, no backend, no test framework besides the Playwright visual harness.

### `vite.config.ts` (8 lines)
- `react()` plugin only. `base: '/introduce/'` (GitHub Pages project site — local dev therefore at `http://localhost:5173/introduce/`). `build.target: 'es2020'`.

### `index.html` (700 B)
- `lang="ko"`, `data-theme="light"`, `<div id="root">`, entry `/src/main.tsx`.
- Google Fonts (single stylesheet link): `Press Start 2P`, `DotGothic16`, `Noto Sans KR/JP` (400/500/700), `Noto Serif KR/JP` (400/700). No favicon, no meta description/OG tags.

### `tsconfig.json`
- `target/module: ES2020/ESNext`, `moduleResolution: Bundler`, `jsx: react-jsx`, `strict: true`, `noEmit: true`, `skipLibCheck: true`. `noUnusedLocals/Parameters: false`. Includes `src` + `vite.config.ts`.

### `.github/workflows/deploy.yml` (only workflow)
- Triggers: `push` to `main` + `workflow_dispatch`.
- `build` job: `ubuntu-latest`, `actions/checkout@v4`, `setup-node@v4` (Node 20, npm cache), `npm ci`, `npm run build`, `configure-pages@v4`, `upload-pages-artifact@v3` (`path: dist`).
- `deploy` job: `actions/deploy-pages@v4`, environment `github-pages`.
- Permissions: `contents: read`, `pages: write`, `id-token: write`. Concurrency group `pages`, no cancel.
- **No CI test/lint job** — the Playwright harness is never run in CI.

### `README.md` (84 lines)
- Accurate on stack, concepts, themes, QA usage, deploy. **Stale in one place:** claims “최애 캐릭터 선택: 75명” — actual roster is **126** entries (see §3.4 / §6).

## 2. `src/` tree — every file, purpose

```
src/
├── main.tsx                 # entry (see below)
├── App.tsx                  # router shell
├── vite-env.d.ts            # 38 B, Vite client types
├── pages/      Landing.tsx (41 ln), ConceptPage.tsx (60 ln)
├── components/ 13 files (see §2.3)
├── contexts/   ThemeContext.tsx (37), LangContext.tsx (41), FormStateContext.tsx (122)
├── hooks/      useCardScale.ts (68), useDerived.ts (118)
├── lib/        captureCard.ts (112), formStateCodec.ts (229)
├── data/       characters.ts (193), series.ts (41), accountTypes.ts (19), i18n.ts (433)
├── concepts/   ConceptA–O .tsx (87–201 ln each) + ConceptA–O .css (268–471 ln each)
│               + registry.ts (246 ln)
└── styles/     global.css (855), concepts.css (795), themes.css (140)
```

### 2.1 Entry & routing
- `src/main.tsx`: `React.StrictMode` → `BrowserRouter basename={import.meta.env.BASE_URL}` → `ThemeProvider` → `LangProvider` → `FormStateProvider` → `App`. Imports only `./styles/global.css` (which `@import`s `themes.css` + `concepts.css`).
- `src/App.tsx`: wraps everything in `Layout`; routes:
  - `/` → `pages/Landing`
  - `/concept/:id` → `pages/ConceptPage` (unknown id → `<Navigate to="/" replace />`)
  - `*` → redirect to `/`
- `pages/Landing.tsx`: hero (3 pixel sprites: Remilia, Reimu, Marisa, via `spriteUrl()`) + `heroTitle`/`heroDesc`, then a grid of `CONCEPTS` cards (thumbnail sprite + `tag`, localized name/desc, “start” CTA) linking to `/concept/<id>`.
- `pages/ConceptPage.tsx`: two-pane shell — `FormPanel` (left) + preview panel (right) with toolbar: `DownloadButton`, `TweetButton`, `ShareButton`, 🎲 reroll button (only when `concept.hasRandomStats`), preview collapse toggle. Renders the selected concept inside `#preview-card-wrap > .card-scaler` (scaled by `useCardScale`, base width 640, CSS takeover ≥ 880 px). `id="preview-card"` is the capture target.

### 2.2 State / context (all client-side, `localStorage` + URL)
- `contexts/ThemeContext.tsx`: `Theme = 'light' | 'dark' | 'spring' | 'summer' | 'autumn' | 'winter'`; default `light`, falls back to `prefers-color-scheme: dark`; persists to `localStorage['introduce:theme']`; sets `documentElement[data-theme]`.
- `contexts/LangContext.tsx`: `Lang = 'ko' | 'ja' | 'en'`; default `ko`, else stored value, else `navigator.language` (ja/en prefix, otherwise ko); persists to `introduce:lang`; sets `documentElement.lang`; exposes `t: Messages` from `data/i18n.ts`.
- `contexts/FormStateContext.tsx` — the whole user input model:
  ```ts
  interface FormState {
    nickname: string; profileImage: string | null;      // data-URL, resized client-side
    selectedChar: string;                                // default 'reimu'
    selectedSeries: Set<string>;                         // default th6, th7, th8
    selectedAcct: Set<string>;                           // default daily, drawing
    fub: 'free' | 'r4r'; parting: 'unfollow' | 'blockunfollow' | 'block';
    otherGenre: 'none' | 'sometimes' | 'often';
    dislike: string; pairing: string; freeText: string;
    custom: Record<string, string>;                      // per-concept fields (registry.customFields)
    reroll: number;                                      // seed for random stats
  }
  ```
  Provider hydrates via `lib/formStateCodec.loadInitialState()` and persists on change (`saveToStorage`).
- `lib/formStateCodec.ts` (229 ln): serializes state to `localStorage['introduce:form']` (photo included) and to a share URL `?c=<base64url>` (photo **excluded** — too large). Deserialization validates keys/types/enums against `defaultState` before merging; caps: nickname 40, dislike/pairing 400, freeText 1200, custom value 400.
- `lib/captureCard.ts` (112 ln): PNG export via `modern-screenshot` (`domToBlob`). Because the SVG `foreignObject` capture context can't reach cross-origin Google Fonts, it fetches the Fonts CSS, rewrites woff2 URLs to base64 data URLs, and injects a self-contained `@font-face` stylesheet so preview and download render identically.
- `hooks/useDerived.ts` (118 ln): derives display values from form state + language — localized character/series/account labels, sprite URL, seeded pseudo-random stats (FNV-1a hash of nickname + `reroll`, xorshift-style generator), `getCustom(key, fallback)` for concept-specific fields.
- `hooks/useCardScale.ts` (68 ln): `requestAnimationFrame`-throttled `transform: scale()` of the preview card to fit its container (base 640 px); desktop ≥ 880 px hands sizing back to CSS.

### 2.3 Components (`src/components/`)
| File | Role |
|---|---|
| `Layout.tsx` (34) | `.shell` header (brand link `東` + `t.brand`, back link when not on `/`, `ThemeSwitcher`, `LangSwitcher`), `<main>`, `Footer`. |
| `Footer.tsx` (17) | Fan-site disclaimer + Majstek / GitHub links (static, not localized). |
| `FormPanel.tsx` (162) | The form: nickname input, `PhotoUpload`, `CharacterPicker`, `SeriesPicker`, `AccountTypePicker`, three `RadioGroup`s (fub / parting / otherGenre), dislike / pairing inputs, freeText textarea, plus per-concept `customFields` inputs rendered from the registry. Character-count hints via local `CharCount`. |
| `CharacterPicker.tsx` (83) | Searchable, collapsible picker over `CHARACTERS` (sprite + localized name). |
| `SeriesPicker.tsx` (70) | Grouped checkboxes (`old` / `new` / `extra`) with group toggle. |
| `AccountTypePicker.tsx` (30) | Multi-select chips over `ACCT_TYPES`. |
| `PhotoUpload.tsx` (102) | File picker → client-side resize to ≤1024 px, 4 MB cap, preview thumb + remove. |
| `RadioGroup.tsx` (32) | Generic typed radio group. |
| `ThemeSwitcher.tsx` (62) | 6-theme selector. |
| `LangSwitcher.tsx` (27) | ko / ja / en selector. |
| `DownloadButton.tsx` (34) | Captures `#preview-card` → `trchinso-<slug>.png` via `captureCard`. |
| `TweetButton.tsx` (82) | Downloads the card and opens an X/Twitter intent with the filename. |
| `ShareButton.tsx` (50) | Copies a `?c=…` share URL (state encoded, photo stripped). |

### 2.4 Data model (`src/data/`)
- `characters.ts` (193 ln): `Character { id, rel, ko, ja, en }` — **126 entries**, grouped by game (protagonists → TH06…TH20, spin-offs, manga). `rel` is a path under the sprite pack, built from prefixes `M/S/G/O`. Helpers: `spriteUrl(rel)` → `${BASE_URL}Touhou 16x16 Mini Pack Full/${rel}`, `getCharacter(id)` (falls back to first entry).
- `series.ts`: 23 `Series` (TH01–TH20 + `manga` / `music` / `spinoff`), grouped `old` (TH01–05) / `new` (TH06–20) / `extra`, each with `num`, `ko`, `ja`, `en`.
- `accountTypes.ts`: 11 `AccountType` (daily, drawing, game, story, consume, sub, cos, rt, like, chat, fan) × 3 languages.
- `i18n.ts` (433 ln): full `Messages` dictionary × 3 languages — UI strings, form labels/placeholders, and all 15 concept names/descriptions (ko: A RPG 상태창, B 스펠 카드 선언, C 타이틀 화면, D 대화창, E 설정 화면, F 분분마루 신문, G 하쿠레이 오미쿠지, H 영원정 처방전, I 코미케 서클, J 레트로 PC-98, K 요괴 도감, L 브와르 마도서, M 연회 초대장, N 겐소쿄 메신저, O 트레이딩 카드).

### 2.5 Concepts (`src/concepts/`)
- `registry.ts`: `ConceptDef { id, name(t), desc(t), slug, sprite, tag, Component, customFields?, hasRandomStats? }` + `CONCEPTS` array (a–o) + `findConcept(id)`. Slugs: `rpg-status, spell-card, title-screen, dialogue, config-menu, newspaper, fortune, prescription, circle, pc98, bestiary, grimoire, banquet, messenger, tcg`. 10 of 15 have `hasRandomStats: true` (🎲 reroll); 12 have 1–2 custom fields (level, difficulty, version, issueNo, fortune rank/lot, devotion %, space, hi-score, dexNo/danger, volume, seat/time, handle, hp/rarity).
- `ConceptA.tsx`–`ConceptO.tsx`: each renders one card theme from `useDerived()` + `useLang()`, root `.card-frame …`, and imports its own co-located `Concept<Letter>.css` (15 files, 268–471 ln each). A/B/O don't call `spriteUrl` directly (they use derived character data); C–N do. All 15 consume `useDerived`.

## 3. `public/` and `dist/` — sprite pack

### `public/Touhou 16x16 Mini Pack Full/` (git-tracked, 143 files)
- **142 PNGs + 1 `License.txt`**; 35 subdirectories; total ≈ 0.35 MB; PNG sizes 1,982–45,273 B (16×16 pixel sprites, upscaled with `image-rendering: pixelated`).
- Top-level groups: `1. Mainline Games/` (TH06–TH20 by game), `2. Spin-offs/`, `3. Manga/`, `4. Other/` (`[1] Main Characters`, `[2] Hifuu Club`, `[3] Misc`), plus `Cover.png`, `Full.png`, `License.txt`.
- Sample filenames: `4. Other/[1] Main Characters/Reimu Hakurei.png`, `1. Mainline Games/[6] Koumakyou ~ Embodiment of Scarlet Devil/Remilia Scarlet.png`, `2. Spin-offs/[12.8] Yousei Daisensou ~ Touhou Three Fairies/Sunny Milk.png`.
- **Referenced by `src`? Yes, heavily** — via `spriteUrl()` in `data/characters.ts`, `registry.ts` (15 concept thumbnails), `pages/Landing.tsx` (3 hero sprites), and concept components. Verified: **all 126 character `rel` paths and all 15 registry sprites resolve to existing files** (0 missing). Conversely **16 pack PNGs are unreferenced** by any `src` path: `Cover.png`, `Full.png`, `Ichirin & Unzan.png`, `Unzan.png`, `Shanghai Doll.png`, `EX Keine.png`, `Luna Child.png`, `Star Sapphire.png`, `Sunny Milk.png`, `Reisen.png` (manga), `Fortune Teller.png`, `Rinnosuke Morichika.png`, `Miyoi Okunoda.png`, `Mizuchi Miyadeguchi.png`, `Rin Satsuki.png`, `Tokiko.png` — available for a holiday concept without new assets.
- No other files in `public/` (no favicon, no robots.txt, no og image).

### `dist/` (local build output — **gitignored, not tracked**)
- `dist/index.html` + `dist/404.html` (byte-identical, 818 B), `dist/assets/index-*.js` (309 KB) + `index-*.css` (110 KB), and a verbatim copy of the sprite pack (143 files — Vite copies `public/`).
- Freshness: bundle probes contain the HEAD features (`introduce:form`, Tweet/트윗, reroll/다시 뽑기, `tcg`), so it looks built from current `main`; but since `dist/` is untracked there is no reliable record — treat it as disposable and rebuild before any holiday deploy check.

## 4. `prototype/` — what was tried, what is current

Static, self-contained HTML pages (no build), ~38–41 KB each, each with its own inline form + card mock:

| File | Concept | Notes |
|---|---|---|
| `prototype/index.html` (461 ln) | Landing hub linking concept-a…e | `동방 트친소 메이커` |
| `prototype/concept-a.html` | A: RPG 상태창 | Press Start 2P + Serif |
| `prototype/concept-b.html` | B: 스펠카드 | |
| `prototype/concept-c.html` | C: 타이틀화면 | Sans + Serif |
| `prototype/concept-d.html` | D: 대화창 | DotGothic16 |
| `prototype/concept-e.html` | E: 설정화면 | DotGothic16 |

**Current = the React app.** The prototypes cover only A–E; concepts F–O, all theming/i18n/persistence/download machinery, and the QA harness exist only in `src/`. Prototypes are reference-only (README says so) and are not linked from the app. A holiday concept would follow the `ConceptP.tsx` + `ConceptP.css` + registry pattern, not this folder.

## 5. `tests/visual/` — visual QA harness

- `tests/visual/capture.mjs` (187 ln, the only test file; no unit/integration tests exist).
- How it runs: spawns `vite dev` on port 5199, launches Playwright Chromium (deviceScaleFactor 2), seeds `localStorage` with `--lang`/`--theme`, visits `/introduce/concept/<id>` for each requested concept (default a–o), fills a scenario, waits for `document.fonts.ready`, then saves **two** PNGs per concept to `tests/visual/output/` (gitignored): `<id>-<lang>-<theme>-<scenario>-preview.png` (screenshot of `#preview-card`) and `-download.png` (the real file from the Download button). Reports page errors / console errors / dialogs per concept.
- Usage: `npm run qa:visual`, or `node tests/visual/capture.mjs f g`, `… f --lang=ja --theme=dark`, `… --scenario=empty|long|edge`, `--mobile` (390×844, exercises the `useCardScale` scale path), `--width=…`.
- Scenarios: `full` (default), `long` (near-max lengths), `edge` (unbreakable tokens/URLs/special chars), `empty` (defaults/fallbacks).
- **Not run in CI** (no workflow calls it). Human eyeball comparison is the assertion mechanism.

## 6. Current visual design

- **Styling approach: plain global CSS, no modules, no Tailwind.** `src/main.tsx` → `styles/global.css` (`@import './themes.css'` + `@import './concepts.css'`); each `Concept<Letter>.tsx` imports its own co-located `Concept<Letter>.css`. Theme is **CSS custom properties** on `:root[data-theme='…']` in `styles/themes.css` (`--bg`, `--bg-card`, `--fg`, `--accent`, `--border`, `--shadow-*`, `--season-accent`, `--season-glow`, `color-scheme`). Cards mostly use these variables, so seasonal themes recolor cards too.
- **Themes (6):** light (slate `#fafafa`, accent violet `#6a5acd`), dark (`#0c0b13`, lavender `#c0a8f8`), spring (pink `#fff5f8` / `#e87da3`), summer (green `#f1faf3` / `#5fb878`), autumn (amber `#fdf6ee` / `#c08050`), **winter (pale blue `#f1f8fc` / accent `#5ea3cc`, `--season-glow: rgba(150,198,226,.45)`)**. No holiday-specific palette.
- **Fonts:** UI default `Noto Sans KR/JP`; pixel accents `Press Start 2P` and `DotGothic16`; display/serif `Noto Serif KR/JP`. Loaded from Google Fonts in `index.html` (no self-hosting).
- **Layout:** header nav + footer shell (`styles/global.css`); Landing = hero + responsive concept-card grid; ConceptPage = form panel + preview panel, stacking at `max-width: 880px` (4 media queries in `global.css`). Preview card base width 640 px, scaled via `useCardScale`.
- **Sprites:** `image-rendering: pixelated` (and `crisp-edges` in one place).
- **Animations:** only inside concept CSS — E (`eopt-blink/pulse/rise`), F (`cf-print-in`, `cf-stamp-in`), G (`cg-stamp-press`, `cg-unfurl`), H (`ch-fill`, `ch-stamp-press`), J (`cj-blink`), N (`cn-rise`), O (`co-foil-shift`); A/B/C/D/I/K/L/M are static. **No global animation, no `@keyframes` in `global.css`/`concepts.css`/`themes.css`, no snowfall/particles anywhere.**
- **Holiday elements: none.** Grep for `christmas|xmas|holiday|snow|winter|크리스마스|연말|새해|new.year` hits only the generic `winter` theme (and its label). No Christmas tree, snow, Santa, countdown, or New-Year content in `src/`, `prototype/`, or README.

## 7. Stale / broken / gaps to plan around

1. **README character count stale:** “75명” vs actual **126** roster entries (`src/data/characters.ts`). (Verified all 126 sprite paths exist.)
2. **`dist/` is untracked local output** — no staleness guarantee; rebuild (`npm run build`) before relying on it. Bundle probes suggest it currently matches HEAD, but that is inference from strings, not a timestamp record.
3. **No CI verification:** `deploy.yml` builds and ships on every push to `main` with no test/lint gate; `qa:visual` is manual-only.
4. **No favicon / OG / meta description** in `index.html` — share previews will be bare (relevant if a holiday campaign wants link cards).
5. **16 unused sprite PNGs** already shipped in `public/` (see §3) — free material for a holiday concept; `Cover.png`/`Full.png` are also unreferenced.
6. **Winter theme is the only seasonal hook** — a Christmas/New-Year concept would need new palette/animation work (no snow/particle infrastructure exists), though the theme-variable system and `ConceptP` pattern make it a contained addition.
7. `tsconfig.tsbuildinfo` is present in the working tree (gitignored) — harmless build residue.
