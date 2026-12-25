# 東方 트친소 메이커

동방 프로젝트 테마의 트친소(트위터 친구 소개) 카드 메이커입니다.
한국어·일본어·영어를 지원하고, 세로형 포토카드 컨셉 10가지와 6가지 테마로 카드를 만들어 PNG로 저장할 수 있어요.

🔗 **데모**: https://wealthygogi.github.io/introduce/

## 기능
- **계층형 내비게이션**: 자기소개표·캐릭터 영역별 하위 메뉴와 현재 위치를 표시하며, 목록 링크는 현재 화면의 상위 목록으로 이동합니다. 관계 편집기에서는 도구 선택과 편집기 탭을 별도 단계로 제공합니다.


- **포토카드 컨셉 10가지** (세로 2:3, 화면 360×540 · PNG 1080×1620)
  - P. 크리스마스 — 비봉클럽의 밤 · Q. 새해 첫 일출 · R. 봉인된 별 — 비봉클럽 사건 기록 · S. 홍마관 초대장 · T. 겐소쿄 SNS 프로필
  - U. 메이드 폴라로이드 · V. PC-98 세이브 슬롯 · W. 영원정 전단 · X. 비봉클럽 조사파일 · Y. 스티커 다이어리
- **v1 아카이브**: 가로형 컨셉 A~O(v1)는 git 태그 `v1-final`(브랜치 `v1`)로 동결하고 https://wealthygogi.github.io/introduce/v1/ 에 그대로 배포. 예전 링크 `/concept/a`~`/concept/o`(공유 쿼리 `?c=` 포함)는 v1 사본으로 넘어갑니다
- **모바일 입력/미리보기 탭**: 880px 이하에서는 화면 위에 붙는 건 탭 바뿐이고, 미리보기 탭에서 저장 버튼과 카드 전체가 한 화면에 들어옵니다
- **입력 글자 수 상한**: 닉네임 10 · 불호 40 · 커플링 40 · 자유 120 (`src/data/limits.ts` 한 곳에서 폼·저장·공유 링크·테스트가 공유)
- **6가지 테마**: 라이트 / 다크 / 봄 / 여름 / 가을 / 겨울 (프리뷰 카드까지 시즌 컬러로 재칠)
- **3개 언어**: 한국어 / 日本語 / English (UI + 캐릭터/시리즈명 동시 전환)
- **카드 공유 링크**: 작성 내용·선택한 SNS·표시 언어를 함께 복원합니다(업로드 사진 제외).
  언어가 없는 이전 링크는 받는 사람의 언어 설정을 유지합니다.
  잘못된 공유 데이터는 무시하고 기존 작성 내용을 유지합니다.
- **캐릭터 커플링 워크스페이스**: 자유 캔버스, 단계형 키보드 릴레이, 커플 카드, 관계 매트릭스의 네 편집기를 제공합니다. 릴레이는 입력 단계를 한 번에 하나씩 보여주고, 커플 카드의 캐릭터 검색은 A/B 슬롯을 선택할 때 대화상자로 엽니다. 관계 매트릭스는 방향을 행·열 머리글로 강조하고 화살표·Home/End 키로 셀을 탐색하며, 좁은 화면에서는 관계 도구막대를 가로 스크롤합니다. 자유 캔버스는 이동·연결·선 설정을 기본 도구막대에 두며, 넓은 화면에서는 화면 조정·기록 도구도 바로 보여주고 좁은 화면에서는 더보기 메뉴로 묶습니다. 캐릭터 추가 대화상자에서는 작품을 검색·선택한 뒤 이름 검색과 카드 선택으로 여러 캐릭터를 추가합니다. 전체 배치와 초기화는 더보기 메뉴에, 삭제는 선택한 캐릭터나 관계의 하단 동작에 둡니다. 관계 종류는 커플링·친구/가족·동료/동맹·라이벌/앙숙·복잡/미정이며, 최애와 취향 아님은 관계 종류와 분리된 개인 취향 표시입니다. 선의 곡선 형태는 관계 방향 조합에 따라 자동으로 정해집니다. 각 편집기의 초안은 이 브라우저에 별도 저장되며 자기소개표 데이터와 분리됩니다. 각 편집기의 초기화 버튼은 확인 후 해당 편집기의 저장 초안만 지우고 최초 상태로 되돌립니다.
  캐릭터 목록 전체를 선택할 수 있으며, 얼굴 이미지가 없는 인물은 이름의 첫 글자로 표시합니다.
  네 편집기의 이미지 저장에는 캐릭터 얼굴과 관계 내용이 함께 포함됩니다.
- **캐릭터 취향표**: 처음에는 그룹 만들기 창에서 작품별 최애, 조건별 모음, 자유 그룹을 선택합니다. 자유 그룹은 격자 크기를 고르고, 조건별 모음은 작품 범위·개별 작품·역할·스테이지를 조합한 뒤 인물을 선택합니다. 여러 작품과 역할을 함께 고를 수 있으며, 빠진 인물은 전체 목록에서 직접 추가할 수 있습니다. 서적 검색은 언급을 포함하는 불완전한 관련 후보이며 서적 원작이나 최초 등장을 뜻하지 않습니다.
  저장된 표는 바로 복원하며, 새 표 만들기를 취소하면 기존 초안이 유지되고 완성 후 실행 취소로 되돌릴 수 있습니다. 초안과 사진은 브라우저에 저장되며 작품 버전과 함께 PNG에 반영됩니다.
  칸에 담은 인물마다 좋아하는 작품 버전을 바꾸거나 지울 수 있습니다. 버전은 이름으로 표시되며 일러스트를 자동으로 바꾸지는 않습니다.
  자동 제목·작품 칸 이름은 현재 언어로 표시하고, 직접 입력한 이름은 언어 전환 뒤에도 보존합니다. 캐릭터 검색 필터는 결과만 바꾸며 저장 버전을 변경하지 않습니다. 작품 칸에서 새 캐릭터를 고를 때만 해당 게임 버전을 처음 지정하며, 버전은 인물별로 변경하거나 해제할 수 있습니다. 편집은 즉시 저장되고 실행 취소할 수 있으며 대화상자를 닫아도 저장은 취소되지 않습니다.
  화면이 좁아 많은 열을 한 번에 표시하기 어려우면 격자만 가로로 스크롤해 이름을 읽을 수 있습니다.
- **환상향 캘린더**: 오늘·주간·월간·캐릭터별로 팬덤 기념일을 둘러봅니다. 기존 캐릭터 얼굴을 표시하고 각 태그의 pixiv 일러스트 검색, X 검색, 원문 링크를 제공합니다. 공식 생일이 아닌 2차 창작 이벤트 태그라는 안내를 포함합니다. 화면의 스냅샷 데이터는 [pixiv 백과사전 「東方キャラの日」](https://dic.pixiv.net/a/%E6%9D%B1%E6%96%B9%E3%82%AD%E3%83%A3%E3%83%A9%E3%81%AE%E6%97%A5)를 기반으로 한 v1.0.0 ICS(2026-05-25 확인)입니다.
- **반응형 편집**: 좁은 화면에서는 저장·공유 버튼을 여러 줄로 배치합니다.
  화면 크기·언어·QR 표시 변경 시 미리보기 높이를 다시 계산합니다.
- **와이드 프로필**: 4개 테마(paper / album / terminal / hifuu), 2×2 또는 1×4 배치, 캐릭터 최대 7명·통합 작품 최대 5개. 비어 있는 작품·캐릭터·교류 구역은 PNG에서 생략되고, 입력량에 따라 높이가 달라지며, 한국어 이름은 가능한 한 단어 단위로 줄바꿈합니다.
- **접이식 입력 그룹**: 기본 소개·작품·캐릭터/커플링·교류 안내를 독립적으로 열고 닫으며, 입력하지 않은 구역은 저장·공유 내용에 영향을 주지 않습니다.
- **최애 캐릭터 선택**: 75명 (touhouwiki-kr 표준명 검증). 검색·접기 가능
- **프로필 사진 업로드**: 클라이언트에서 1024px로 리사이즈, 4MB 캡
- **SNS QR 코드**: Twitter(X) / Instagram / Threads / 기타 HTTP(S) 링크 중 하나를 선택.
  프로필 사진 아래의 접을 수 있는 `SNS QR 코드`에서 계정명(`@username`)이나 프로필 URL을 입력하면
  카드 본문을 가리지 않는 하단 연결 영역이 생깁니다. PNG 저장·트윗 이미지에도 포함되며,
  `사용 안 함`을 선택하면 기존 카드만 표시합니다. 선택한 계정은 자동 저장·공유 링크에 포함됩니다.
  QR은 브라우저에서 생성하며 외부 QR 서비스에 계정 정보를 보내지 않습니다.
  QR 사용 시 포토카드 본문(360×540)은 유지하고 PNG 높이만 하단 연결 영역만큼 늘어납니다.
- **PNG 다운로드**: `modern-screenshot`으로 캡처. 웹폰트를 base64로 임베드하고,
  진입 애니메이션·멀티컬럼·세로쓰기·픽셀폰트까지 화면(프리뷰)과 동일하게 렌더

## 기술 스택

- **Vite 5** + **React 18** + **TypeScript** (strict)
- **React Router** (`basename: /introduce/`로 GitHub Pages SPA 라우팅)
- **CSS Variables** 기반 테마 (`:root[data-theme="..."]`)
- **modern-screenshot** (SVG `foreignObject` → canvas → PNG)
- **Noto Sans/Serif KR + JP**, **Press Start 2P**, **DotGothic16** 폰트 (unicode-range로 글자별 언어 매칭)
- **Playwright** — E2E 테스트(`@playwright/test`) · 비주얼 QA 하네스 (개발 의존성)

## 로컬 개발

```bash
npm install
npm run dev       # 개발 서버
npm run build     # 프로덕션 빌드 (dist/)
npm run build:site  # 배포본 전체: build + v1 아카이브(dist/v1, scripts/build-v1.sh)
npm run preview   # 빌드 결과 미리보기
npm run test:e2e    # E2E: Compact, Wide, responsiveness, persistence and PNG dimensions (Playwright)
npm run qa:visual   # Compact card renders and PNG comparisons
npm run qa:modes    # 32 Wide PNG states × theme/layout/scenario plus Compact capture
npm run test:share   # Shared drafts and legacy share compatibility
npm run test:profile # Wide selection, migration, limits and storage regression checks
npm run test:coupling # 커플링 편집·저장·반응형 회귀 검증
npm run test:taste-board # 취향표 저장·그룹·출연 필터·PNG 회귀 검증
```

`/introduce/` base path 때문에 로컬에서도 `http://localhost:5173/introduce/`로 접속합니다.

> 의존성을 추가할 때는 `--registry=https://registry.npmjs.org`로 설치하세요. lockfile에 사내 레지스트리 URL이 들어가면 Actions의 `npm ci`가 실패합니다.

출연 스냅샷은 저장된 위키 원문의 출처 메타데이터와 확인된 사실만 포함합니다. 일반 빌드에는 tdata나 Python이 필요하지 않습니다. 스냅샷 재생성과 확인에는 별도의 `../tdata` 원문 코퍼스와 해당 Python 환경이 필요합니다.

```bash
../tdata/.venv/bin/python -B scripts/build_character_categories.py --tdata-root ../tdata
../tdata/.venv/bin/python -B scripts/build_character_categories.py --tdata-root ../tdata --check
../tdata/.venv/bin/python -B -m unittest discover -s tests -p 'test_character_categories.py'
```

## E2E 테스트

`tests/e2e/`(설정: `playwright.config.ts`). 로컬은 dev 서버, `CI=true`면 `vite preview`로 `dist`를 검사하므로 CI 모드는 먼저 `npm run build:site`가 필요합니다(v1 딥링크 복원 전체 경로는 CI 모드에서만 검사).

- `render.spec.ts` — 컨셉 10종 × 시나리오(full/long/edge/ja/en/empty): 360×540 고정, 사용자 입력(`[data-clamp]`)의 가로 넘침·잘림·`.pc-z` 존 이탈 없음, 데이터 표시, 칩이 넘치면 `+N` 노출
- `download.spec.ts` — 다운로드 PNG 1080×1620, 화면 스크린샷과 픽셀 차이 ≤ 1%(Chromium) · 2%(WebKit) (diff: `tests/e2e/output/{project}-{id}-{scenario}-diff.png`)
- `download.spec.ts` · `mobile.spec.ts`는 Chromium과 WebKit(Safari) 두 엔진에서 돌고, 나머지는 Chromium만 돕니다. CI는 Chromium을 ubuntu, WebKit을 macOS 러너에서 돌리고 둘 다 통과해야 배포합니다. 로컬 첫 실행 전 `npx playwright install chromium webkit`
- `limits.spec.ts` — 입력·공유 링크·커스텀 필드 글자 수 상한
- `landing.spec.ts` · `calendar.spec.ts` · `mobile.spec.ts` — 랜딩 노출·v1 리다이렉트, 캘린더 탐색·태그 검색 링크·모바일 오버플로, 모바일 탭(입력 탭에서 미리보기 숨김·미리보기 탭에서 카드 전체 노출)·390/320px 다운로드

캘린더 스냅샷을 갱신하려면 새 ICS를 준비한 뒤 `node scripts/import_character_days.mjs <ics-path>`를 실행합니다. 이 변환기는 기존 프로필 카탈로그 이름으로 캐릭터 ID를 연결하고 `src/data/characterDays.json`을 생성합니다. 현재 공개 v1.0.0 ICS에는 607개 VEVENT가 있으며, 릴리스 설명의 595개 표기와 차이가 있어 갱신 전 원본 레코드 수와 미연결 캐릭터를 검토해야 합니다.

## 포토카드 작성 규칙

컨셉마다 레이아웃은 자유(`src/concepts/Concept{ID}.tsx/.css`, 접두사 `c{id}-`)이고, 공통으로 지키는 건 `src/concepts/photocard/`의 안전장치뿐입니다.

- `PhotoCardShell` — `#preview-card` 360×540 프레임(테두리 = 테마 색 `--season-accent`). 폭·높이·테두리는 컨셉에서 바꾸지 않습니다.
- `Clamp lines={1..6}` — 사용자 입력 텍스트는 전부 이걸로 그리고 `.pc-z` 존 안에 둡니다(가로로 넘치지 않고, 넘치는 줄은 `…`).
- `SeriesChips`/`AcctChips` — 칩 컨테이너(`.pc-series`/`.pc-acct`)에 CSS로 높이를 주면 들어가는 만큼만 보이고 나머지는 `+N`으로 접힙니다.
- `metaList(d)` · `noteList(d)` — 선택값 3종, 입력된 불호/커플링만. 빈 값은 요소째 숨깁니다.
- 프레임 밖으로 나가도 되는 장식(테이프·도장 등)은 `data-deco`.
- 캡처 불일치 이력 때문에 `:lang()`, `::first-letter`, `column-count`, 애니메이션/트랜지션 의존 표시, `position: fixed`, vw/vh는 금지입니다(언어 분기는 `.pc-frame[data-lang='ja']`).

## 비주얼 QA 하네스

`tests/visual/capture.mjs`는 실제 브라우저(Playwright)로 각 컨셉을 렌더한 뒤,
**화면 미리보기(`#card-export`, 선택한 SNS QR 포함)**와 **다운로드 버튼이 실제로 뽑는 PNG**를 나란히 저장해
"화면과 다운로드가 다른" 캡처 결함(글씨 누락·오버플로·리사이징·폰트 fallback 등)을 눈으로 대조하게 해줍니다.

```bash
node tests/visual/capture.mjs              # 포토카드 전체(p~y), ko, light
node tests/visual/capture.mjs p u          # 특정 컨셉만
node tests/visual/capture.mjs p --lang=ja --theme=dark
node tests/visual/capture.mjs --scenario=empty  # 폼 비운 기본값 렌더
```

결과는 `tests/visual/output/{id}-{lang}-{theme}-{scenario}-{preview,download}.png`로 저장됩니다(gitignore).

## 배포

`main` 브랜치에 push하면 GitHub Actions(`.github/workflows/deploy.yml`)가 `build:site` → E2E → GitHub Pages 배포 순으로 실행하고, 테스트한 `dist`를 그대로 올립니다. 테스트가 실패하면 배포되지 않고, 리포트는 `playwright-report` 아티팩트로 올라갑니다.

- SPA fallback은 `dist/index.html → dist/404.html` 복사로 처리합니다. Pages의 404는 사이트 전체에 하나라서, `index.html` 머리의 스크립트가 `/introduce/v1/…` 딥링크를 `/introduce/v1/?p=<경로>`로 넘기고 v1이 부팅 전에 주소를 복원합니다.
- v1을 고쳐야 하면 `v1` 브랜치에서 커밋한 뒤 `v1-final` 태그를 그 커밋으로 옮기고(`git tag -fa v1-final` → `git push -f origin v1-final`) main을 다시 배포합니다.

## 디렉터리 구조

```
src/
  concepts/    # 포토카드 ConceptP~Y + photocard/ 공통 셸 + registry
  components/  # CharacterPicker, PhotoUpload, DownloadButton, ThemeSwitcher 등
  contexts/    # FormState, Lang, Theme 컨텍스트
  data/        # 캐릭터/작품 카탈로그, characterDays.json/ts (기념일 캘린더), i18n.ts, limits.ts
  hooks/       # useDerived (폼 → 표시값 파생), useCardScale
  pages/       # Landing, ConceptPage
  styles/      # themes.css, global.css
scripts/
  build-v1.sh  # 태그 v1-final 을 .v1/ worktree 에서 빌드해 dist/v1 로 복사
public/
  Touhou 16x16 Mini Pack Full/  # 캐릭터 스프라이트 (Majstek)
  coupling/faces/  # 커플링 편집기용 소형 캐릭터 초상
tests/
  e2e/         # Playwright E2E 스펙 (게이트)
  visual/      # 비주얼 QA 하네스 (capture.mjs)
  coupling-regression.mjs # 커플링 편집기 브라우저 회귀 검증
prototype/     # 초기 정적 HTML 프로토타입 (참고용)
```

## 크레딧

- Touhou Project © [Team Shanghai Alice / ZUN](https://en.touhouwiki.net/wiki/ZUN)
- 16×16 스프라이트 — Majstek (Touhou 16x16 Mini Pack)
- 캐릭터 얼굴 초상 — dairi/はるか. 에이카·구작 캐릭터 등은 원본의 별칭과 카탈로그 인물 ID를 대조해 연결했습니다. 원본은 재배포 제한이 있으므로 공개 배포 전 이용 허락을 확인해야 합니다.
- 캐릭터 한국어 표기 — [touhouwiki-kr](https://thwiki.kr/) 표준 표기를 참고
