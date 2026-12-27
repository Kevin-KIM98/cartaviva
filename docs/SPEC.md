# CARTAVIVA — 텍스트 카드 자동 생성 앱 작업지시서

> 작성일 2026-10-21 · 발주 영주 · 개발 Claude Code (모바일)
> 목적: Higgsfield 무료 생성 이미지 + 자체 문구로 인스타그램용 텍스트 카드(이미지·캐러셀·릴스)를 대량 생산해 인스타 보너스·구독·디지털 상품 수익화 파이프라인을 만든다.

---

## 0. 이름 확정

| 항목 | 확정안 | 비고 |
|---|---|---|
| 앱/프로젝트명 | **CARTAVIVA** (까르타비바) | 스페인어 carta(카드·편지) + viva(살아있는). 도메인·핸들 확보 쉬움 |
| GitHub 저장소 | `Kevin-KIM98/cartaviva` | private 로 시작 |
| 인스타그램 계정 | **@cartaviva_frases** (2026-10-24 개설 확정) | 스페인어권 타깃. 1순위 `@cartaviva.es`는 사용 불가였음. 캡션 CTA(`src/lib/caption.ts`)도 이 핸들 |
| 콘텐츠 시리즈명 | *Frases que suenan* ("울리는 문구") | SOUNDCINÉ 음악과 연결 |
| 대안 후보 | FRASEO / VERSOLAB / LUMICARTA | 핸들 점유 시 순서대로 시도 |

---

## 1. 결과물 정의 (완료 기준)

1. 구글시트(또는 CSV) 문구 100개 → 버튼 하나로 카드 PNG 100장 생성 (1080×1350, 1080×1080, 1080×1920)
2. 언어 열(ES/EN/JA/KO)만 바꿔 동일 디자인으로 재생성
3. 배경 = Higgsfield **무료 생성 이미지** (크레딧 0) 또는 로컬 그라데이션 중 선택
4. 스타일 조절: 글자 크기·폰트·그라데이션 오버레이·로고 워터마크·여백
5. 캐러셀 묶음(5~10장) 자동 넘버링, 릴스용 5초 MP4 변환(옵션)
6. 모바일 브라우저에서 동작(PWA), Vercel 배포, 생성물 ZIP 다운로드
7. 중복 업로드 방지: 생성 이력 해시 저장(같은 이미지 재업로드 차단)
8. **PR 머지 → 인스타 자동 게시** (2026-10-24 추가): 발행 대장(`data/posts.json`) 항목이 main에 머지되면 GitHub Actions가 `post_after`(KST) 이후 정각에 카드 렌더 → Blob 임시 업로드 → Graph API 게시 → 정리. 상세는 [docs/AUTOMATION.md](AUTOMATION.md)

---

## 2. 기술 스택 (모바일 개발 최적)

- **프론트/서버**: Next.js 15 (App Router) + TypeScript + Tailwind → Vercel 무료 배포
- **카드 렌더링**: `next/og`(ImageResponse, Next 내장·satori 기반) — HTML/CSS로 카드 디자인, 서버에서 PNG 출력. 네이티브 의존성 없어 모바일·Codespaces에서 빌드 쉬움
- **배경 이미지**: Higgsfield MCP `generate_image`(use_free_gens=true, max_credits=0) → URL 저장. 폴백: CSS 그라데이션
- **데이터**: Google Sheets CSV 공개 링크 fetch 또는 `/data/phrases.csv`
- **릴스 변환(옵션)**: `ffmpeg.wasm` 브라우저 내 변환 (서버 비용 0)
- **상태/이력**: SQLite(better-sqlite3) 대신 Vercel KV 무료 또는 JSON 파일 → 처음엔 JSON
- **개발 환경**: Claude Code (모바일 앱/웹) + GitHub Codespaces 또는 Claude Code 클라우드 세션

---

## 3. 저장소 생성 — 모바일에서 하는 법 (3분)

**A. GitHub 모바일 앱**
1. GitHub 앱 → 프로필 → Repositories → `+`
2. Name `cartaviva`, Private, "Add README" 체크, .gitignore `Node`, License MIT → Create
3. 저장소 → `⋯` → Codespaces → Create codespace (브라우저에서 바로 터미널)

**B. Claude Code (모바일)에서**
1. Claude Code 앱/웹 → 새 세션 → 저장소 연결 `Kevin-KIM98/cartaviva`
2. 첫 프롬프트: 아래 §6 "Claude Code 프롬프트 1" 붙여넣기

**C. 터미널이 있다면**
```bash
gh repo create Kevin-KIM98/cartaviva --private --clone --add-readme
cd cartaviva && npx create-next-app@latest . --ts --tailwind --app --eslint --src-dir --import-alias "@/*"
```

**저장소 초기 파일**: 이 지시서를 `docs/SPEC.md`로, 아래 §7 `CLAUDE.md`를 루트에 넣는다.

---

## 4. 폴더 구조

```
cartaviva/
├─ CLAUDE.md                 # Claude Code 작업 규칙
├─ docs/SPEC.md              # 이 지시서
├─ data/phrases.csv          # id,lang,text,author,tag,series
├─ public/brand/logo.png     # 워터마크
├─ src/app/
│  ├─ page.tsx               # 모바일 UI: 시트 붙여넣기 → 스타일 → 생성 → ZIP
│  ├─ api/card/route.tsx     # next/og 카드 1장 렌더
│  ├─ api/phrases/route.ts   # 샘플 data/phrases.csv 제공
│  └─ api/bg/route.ts        # 배경 목록 조회·업로드·삭제(생성은 하지 않음)
├─ src/lib/
│  ├─ templates/             # 카드 템플릿 (quote, list, tip, lyric)
│  ├─ batch.ts               # 브라우저 배치: /api/card 병렬 5 요청 → ZIP
│  ├─ higgsfield.ts          # 무료 전용 호출 파라미터·프롬프트 템플릿·배경 캐시 선택
│  ├─ hash.ts                # 중복 방지 해시
│  └─ i18n.ts                # 언어 열 선택
└─ scripts/export-reels.ts   # 옵션: PNG→MP4
```

---

## 5. 기능 상세

### 5.1 입력
- 시트 URL 붙여넣기(공개 CSV) 또는 직접 텍스트 붙여넣기(한 줄 = 한 카드)
- 열: `id, lang, text, author, tag, series`(+ 자동 게시용 `hash, status, created`, 5.7). `lang` 미지정 시 기본 `es`. 앱은 모르는 열을 무시한다
- **언어 선택**: 한 행 = 한 언어(long 형식). 일괄 생성 화면에서 ES/EN/JA/KO 칩으로 생성할 언어를 고른다(기본: CSV에 있는 언어 전부).
  같은 `id`를 언어별 행으로 두면 언어만 바꿔 같은 디자인으로 재생성된다(1.2)

### 5.2 템플릿 (4종, 처음엔 quote 1종만 완성 후 확장)
- `quote`: 중앙 큰 문구 + 하단 작가/시리즈 + 로고
- `list`: 제목 + 3~5줄 불릿 (캐러셀 1장당 1항목 분할 옵션)
- `tip`: 상단 라벨(TIP/DATO) + 본문
- `lyric`: SOUNDCINÉ 곡 한 줄 + 재생 유도 문구 (저작권: 자체 AI 곡만)

### 5.3 스타일 패널
- 폰트(Google Fonts: Inter, Playfair Display, Noto Sans KR/JP), 크기 자동 맞춤(글자 수 기준 48~96px)
- 오버레이 그라데이션 강도 0~80%, 코너 라운드, 안전 여백 96px
- 로고 위치 4곳, 투명도
- 프리셋 저장(localStorage)
- **확정 파라미터** (`/api/card` 쿼리, 기본값이면 생략)

  | 쿼리 | 값 | 기본 | 비고 |
  |---|---|---|---|
  | `font` | `noto` \| `inter` \| `playfair` | `noto` | 라틴 글자만 선택 폰트. JA/KO 글자는 항상 Noto Sans JP/KR |
  | `size` | `0`(자동) 또는 48~96 | `0` | 자동 = 글자 수 기준 48~96px |
  | `overlay` | 0~80 (%) | 45 | **배경 이미지에만** 적용하는 검정 오버레이. 그라데이션 배경엔 적용 안 함. 성능 때문에 단색(그라데이션 오버레이는 장당 +0.25초) |
  | `radius` | 0~120 (px) | 0 | 카드 모서리. 바깥은 투명 PNG |
  | `margin` | 48~160 (px) | 96 | 안전 여백 |
  | `logo` | `tl` \| `tr` \| `bl` \| `br` | `br` | 워터마크 위치. 로고 파일이 생기기 전까지 계정 핸들 `@cartaviva_frases` 글자(5.14) |
  | `logoOpacity` | 0~100 (%) | 45 | 0이면 숨김 |
- 프리셋: 이름 붙여 localStorage에 저장·불러오기·삭제. 마지막 스타일은 자동 저장. 저장 실패(사파리 비공개 모드 등)해도 동작

### 5.4 배경 (Higgsfield 무료)
- 프롬프트 템플릿: `"soft abstract gradient, warm latin sunset tones, bokeh, no text, no people, minimal, 4:5"` 등 태그별 5개 고정
- 호출 규칙: `use_free_gens=true, max_credits=0`. 무료 잔량 0이면 **크레딧으로 넘어가지 말고** 그라데이션 폴백
- 생성 URL은 `data/bg-cache.json`에 저장해 재사용(한 배경을 여러 문구에 재활용)
- 이미지당 1개만 생성(변형 2개 금지)
- **생성 위치**: Higgsfield MCP는 작업 세션(Claude 등)의 도구라 배포된 앱이 런타임에 호출할 수 없다.
  생성은 앱 밖에서 하고, 결과 URL을 `data/bg-cache.json`에 넣어 커밋·배포하면 앱이 읽어 쓴다.
  - 무료 생성이 되는 커넥터에서만 생성한다. (2026-10-21 확인: 이 계정은 ChatGPT(OpenAI) Higgsfield 커넥터에서만 무료 생성 가능, Claude Code 커넥터는 불가 → 생성 0장)
- **프롬프트 템플릿**: 그룹 4개(motivation, music, love, calm) × 5개 = 20개, `src/lib/higgsfield.ts`에 id(`motivation-1` 등)로 고정.
  `tag` 열 → 그룹 매핑(예: motivacion/motivation/동기부여 → motivation). 매핑 없으면 calm
- **bg-cache.json 형식**: `{ "items": [{ "id": "motivation-1", "url": "https://...", "createdAt": "2026-10-21" }] }`
  - `id` = 프롬프트 id. 같은 id는 첫 항목만 사용(프롬프트당 1개). 이미지 형식은 PNG/JPEG만(next/og 제약)
  - `url`은 외부 `https://` 주소 또는 저장소 파일 `/bg/{id}.jpg`(= `public/bg/`). 파일로 받은 이미지는
    4:5 가운데 크롭 → 1080×1350 JPEG(품질 85)로 줄여 `public/bg/`에 넣는다(원본 PNG는 수십 MB라 커밋하지 않음)
- **앱에서 직접 업로드** (2026-10-21 추가): 화면의 "배경 관리"에서 프롬프트 id(슬롯)를 골라 이미지를 올린다
  - 브라우저가 4:5 가운데 크롭 → 1080×1350 JPEG(품질 85)로 줄인 뒤 `POST /api/bg?id={id}`(헤더 `x-admin-password`)로 보낸다
  - 저장: Vercel Blob `bg/{id}-{랜덤}.jpg`(public). 같은 id를 다시 올리면 새 파일로 바꾸고 이전 파일은 지운다(id당 항상 1개)
  - 삭제: `DELETE /api/bg?id={id}`. 업로드한 것만 지울 수 있고 저장소 파일(`public/bg`)은 지울 수 없다
  - 같은 id에 저장소 파일과 업로드가 둘 다 있으면 **업로드가 우선**
  - 환경 변수: `BLOB_READ_WRITE_TOKEN`(Vercel에서 Blob 저장소를 프로젝트에 연결하면 자동), `ADMIN_PASSWORD`(직접 설정). 둘 중 하나라도 없으면 업로드·삭제는 꺼지고 목록만 보인다
  - 서버는 업로드 목록을 **10분** 동안 메모리에 캐시한다(Blob `list`는 무료 한도 2,000회/월인 Advanced Operation이라 아껴 쓴다)
  - 업로드·삭제한 서버는 목록을 바로 새로 읽고, 응답으로 최신 배경 정보(`/api/bg` GET과 같은 형식)를 돌려준다. 화면은 그 정보를 바로 쓴다
  - `/api/bg` GET의 `version`(배경 목록 해시)을 카드 URL에 `bgv`로 붙인다. 배경이 바뀌면 카드 CDN 캐시도 새로 받는다.
    카드를 그리는 서버의 목록 version이 `bgv`와 다르면 TTL과 상관없이 목록을 다시 읽는다(서버당 최대 1분에 1번)
  - JPEG만, 2MB 이하. 관리자 비밀번호는 해당 브라우저 localStorage에만 저장
- **앱에서 프롬프트 보기**: 화면의 "이미지 생성 프롬프트"에서 20개 프롬프트를 그룹별로 보고 복사한다
  - 내용은 `/api/bg` GET의 `prompts`(= `src/lib/higgsfield.ts`)에서 받는다. 화면에 따로 적어 두지 않으므로 코드의 프롬프트를 고쳐 배포하면 앱도 자동으로 최신이 된다
  - 칸마다 완료(저장소/업로드)·비어 있음 표시, 개별 복사, "빈 칸 프롬프트 전체 복사"(`id: 프롬프트` 줄 단위), 생성 설정(4:5·1장·무료 생성만) 표시
  - 앱이 다시 화면에 보일 때(탭 전환·앱 복귀) 배경 정보를 다시 받아 완료 표시도 최신으로 유지한다
- **카드 적용**: `/api/card`의 `bg` = `auto`(기본) | `gradient`, `tag` = 문구의 tag 열
  - `auto`: 태그 그룹의 캐시 이미지 중 문구 해시로 1장 고정 선택 → 없으면 전체 캐시 → 없으면 그라데이션
  - 이미지 위에 검정 오버레이 45%(5.3 스타일 패널에서 조절 예정). 이미지 다운로드 실패·형식 불일치 시 그라데이션

### 5.4.1 배경 자동 생성 — Gemini API (2026-10-24 추가)
- 목적: 배경 풀을 그룹(태그)당 12장 이상으로 늘려 반복 노출을 줄인다(AUTOMATION.md 작업 5). Google Flow는 공식 API가 없어 쓰지 않는다
- 실행: `.github/workflows/bg-generate.yml` 수동 실행(dry_run). 주간 예약(일요일 03:23 KST)은 **중지**
  - 2026-10-24 확인: 결제 없는 키는 이미지 모델(gemini-2.5-flash-image·3.1-flash-image·3.1-flash-lite-image) 모두 첫 요청부터 429(무료 사용량 없음).
    영주 결정으로 **무료 운영 = Google Flow에서 영주가 직접 만들어 앱 "새 칸"에 업로드**. 결제를 연결하면 워크플로 schedule 주석을 풀어 다시 켠다
  - 시험: `mode=try` → 모델을 순서대로 시도해 처음 성공한 모델로 1장만(업로드 없음, 결과는 아티팩트 `bg-test`)
- 칸: id `{group}-{n}`. 1~5 = 고정 프롬프트(수동 생성·업로드, 5.4), 6~45 = 자동 칸.
  프롬프트 = 실사풍 `PHOTO_PROMPTS[(n-6)%5]` + `PHOTO_VARIANTS[floor((n-6)/5)]` + 실사 공통 문구(`src/lib/bg-prompts.ts`, 5.10). 앱 업로드도 자동 칸 id를 받는다
- 계획 `scripts/bg/plan.mjs`: `/api/bg`의 현재 배경 수로 그룹별 부족분(목표 `per_group_target` 12) 계산 → 부족한 그룹부터 빈 칸을 골라 한 번에 `per_run_max`(8)장까지. 시도 `max_attempts`(2)회를 넘긴 칸은 건너뜀
- 생성 `tools/bg_generate.py run`: 칸당 1장. 모델 `tools/bg_config.json`의 `model`(기본 `gemini-2.5-flash-image` — 이 키에서 Imagen은 목록에 없음)
  - `imagen-*`: `:predict`, `aspectRatio 3:4`, `personGeneration dont_allow` → 4:5 가운데 크롭
  - 그 밖(Gemini 이미지 모델): `:generateContent`, `responseModalities [IMAGE]`, `imageConfig.aspectRatio 4:5`
  - 1080×1350 JPEG(품질 85) → `out/bg/<id>.jpg`
- 검사: `check_model`(Gemini 텍스트·비전 모델)에 이미지를 보내 `{text, people, watermark, logo}` JSON. 하나라도 true(또는 해석 실패)면 탈락. 탈락·오류 칸은 그 실행에서 다시 만들지 않음
- 업로드 `scripts/bg/upload.mjs`: 5.4 앱 업로드와 같은 규칙(Blob `bg/{id}-{랜덤}.jpg`, id당 1개). 앱은 목록 캐시(10분) 뒤 자동 반영
- 기록 `data/bg-auto.json`: `{slots: {id: {attempts, last, model, prompt, status: ok|uploaded|rejected|error, reason?, url?}}}`. 워크플로가 main에 커밋
- 비용: 주 최대 8장(+ 검사 8회). 단가는 Google 가격표 기준(구현 시점 비공식 집계로 Imagen 4 Fast 약 $0.02/장) — 키를 만든 뒤 AI Studio에서 확인
- 비밀: `GEMINI_API_KEY`(GitHub Secrets). **결제 수단을 연결하지 않은 키**를 쓴다 → 무료 사용량을 넘으면 요금 대신 오류로 멈춤(비용 0 보장).
  무료 사용량에 이미지 모델이 없으면 생성만 실패하고, 배경은 앱 업로드(아래)로 채운다
- 수동 실행 입력: `mode` = `run`(생성) | `models`(키로 쓸 수 있는 모델 목록만, 생성 없음), `limit` = 이번 장수(시험 1), `dry_run`. 기록 커밋은 main 실행에서만
- 쓸 수 있는 모델 확인 `python3 tools/bg_generate.py models`
- **앱 업로드 "새 칸"**: 배경 관리에서 그룹마다 비어 있는 첫 자동 칸(6번~)을 "새 칸"으로 보여 준다. Google Flow·Higgsfield 무료 모델 등에서 영주가 직접 만든 이미지를 올리면 배경이 한 장 늘어난다(Flow 자동 조작은 하지 않음). 자동 생성은 채워진 칸을 건너뛴다
- **받은편지함 `bg-inbox/`**(2026-10-25): 앱 업로드가 어려울 때 영주가 채팅으로 이미지를 보내면 Claude가 검사(글자·사람·워터마크·로고)하고 4:5 가운데 크롭 1080×1350 JPEG로 맞춰 `bg-inbox/<id>.jpg`(직접 찍은 사진은 `<id>~photo.jpg`)로 main 에 넣는다. `.github/workflows/bg-inbox.yml`이 `scripts/bg/inbox.mjs`로 Blob 칸에 올리고(앱 업로드와 같은 이름 규칙) 받은편지함을 비운다. 칸 번호는 앱 "새 칸" 순서(프롬프트 번호)와 맞춘다
- AI 레이블: 자동 배경도 AI 이미지 → 게시 시 `is_ai_generated=true`(5.7)

### 5.5 배치·출력
- 100장 기준 60초 이내(서버 렌더 병렬 5)
  - 배치는 **브라우저가 진행**한다(방식 A): CSV 파싱 → `/api/card`를 동시 5개씩 요청 → 브라우저에서 ZIP으로 묶어 다운로드.
    카드 1장 = 서버 요청 1번이라 함수 제한 시간(60초)에 걸리지 않는다. 서버에서 ZIP을 만드는 API는 두지 않는다.
  - 실패한 카드는 1번 재시도, 그래도 실패하면 ZIP에서 빼고 화면에 id를 보여준다
- 파일명 `{series}_{lang}_{id}.png`, 캐러셀은 `_01~_10`
  - `series`는 슬러그로 변환: 소문자, 공백→`-`, 글자·숫자·`-` 외 제거(유니코드 글자는 유지). 예: `Frases que suenan` → `frases-que-suenan`. 비어 있으면 `cartaviva`
- ZIP 다운로드 + 캡션 TXT 자동 생성(문구 + 해시태그 10개 + CTA)
  - 카드마다 같은 이름의 `.txt` 1개. 순서: 문구 / `— 작가` / CTA / AI 라벨(5.6) / 해시태그 10개(`tag` 열 + 언어별 고정 태그, 중복 제거)
  - 입력: CSV 붙여넣기 / CSV 파일 선택 / 샘플 불러오기(`/api/phrases` = `data/phrases.csv`)
  - `text`가 빈 행은 건너뜀. 같은 파일명이 겹치면 `_2`, `_3` 접미사

### 5.5.1 PWA·배포
- `manifest.webmanifest`(Next `app/manifest.ts`): 이름 CARTAVIVA, `display: standalone`, 테마 `#0e0b16`, 아이콘 192/512 + maskable 512, iOS용 apple-touch-icon 180
- 서비스 워커는 두지 않는다(오프라인 캐시 불필요, 카드 렌더는 서버 필요). 설치(홈 화면 추가)만 지원
- Vercel: 저장소 import → 기본 설정(Next.js) 그대로 배포. 환경 변수 없음. README에 모바일 배포 절차
- **버전 표시**: 화면 맨 위 제목(CARTAVIVA) 바로 아래 `버전 {커밋 7자리} · {MM/DD HH:mm} 배포`(한국 시간). 미리보기 배포면 `· 미리보기`를 붙인다
  - 값은 빌드할 때 `next.config.ts`가 Vercel 시스템 환경 변수(`VERCEL_GIT_COMMIT_SHA`, `VERCEL_ENV`)와 빌드 시각으로 만들어 넣는다. 로컬 빌드는 `local`
  - 머지 후 안내하는 커밋 번호와 화면 번호가 같으면 새 버전이 반영된 것

### 5.5.2 릴스 MP4 (옵션, 프롬프트 5) — 2026-10-25 앱에서 제거(5.20)
- 입력: 화면의 현재 카드 또는 직접 고른 PNG 1장. 버튼 하나로 5초 MP4 1개
- 출력: H.264 MP4, **1080×1920(9:16)**, 30fps, 5초, 무음. 파일명 = 원본 이름 또는 `cartaviva_{lang}_{시각}.mp4`
  - 카드(4:5)는 가운데에 두고 위아래 빈 곳은 같은 카드를 흐리게·어둡게 깐 배경으로 채운다(브라우저가 canvas blur를 지원하지 않으면 단색 `#0e0b16`)
  - 카드 줌인 1.00 → 1.05배(5초 동안 선형, 가운데 기준)
- 방식: 프레임 150장은 브라우저 canvas로 그리고(부드러운 소수점 줌), 인코딩만 `ffmpeg.wasm`(싱글스레드 core, `libx264 -preset ultrafast -crf 20`)
  - core(~31MB)는 첫 사용 때 unpkg CDN에서 받는다(저장소·번들에 넣지 않음). SharedArrayBuffer·COOP/COEP 헤더 불필요
  - 서버 비용 0. 휴대폰에서는 수십 초 걸릴 수 있어 진행률 표시

### 5.6 안전장치
- 중복 해시 차단, 타인 문구 금지 체크박스(원문 작성 확인), AI 라벨 문구 캡션 자동 삽입("Imagen generada con IA")

### 5.7 자동 게시 데이터 (2026-10-24, [AUTOMATION.md](AUTOMATION.md))
- **문구 해시**: `src/lib/phrase-hash.ts` — 소문자 → 라틴 악센트 제거(é→e, ñ→n) → 글자·숫자 외(구두점·공백) 제거 → SHA-1(hex)
- **data/phrases.csv 추가 열**
  | 열 | 값 | 비고 |
  |---|---|---|
  | `hash` | 정규화 SHA-1 | 비워 두면 `check-phrases.mjs --write`가 채움. 문구를 고치면 비우고 다시 |
  | `status` | `new` \| `used` | 게시되면 `used` |
  | `created` | `YYYY-MM-DD`(KST) | 최근 60일 비교 기준 |
- **중복 검사** `node --experimental-strip-types scripts/ig/check-phrases.mjs [--write] [--text "후보"]`
  - 실패: 해시가 같은 문구, 120자 초과, id 중복, hash 칸 불일치
  - 경고: 핵심 단어(정규화한 4글자 이상, 기능어 제외) 3개 이상이 최근 60일 문구와 겹침 → 다시 쓴다
- **발행 대장 `data/posts.json`** (배열, 들여쓰기 1칸)
  | 필드 | 값 | 비고 |
  |---|---|---|
  | `id` | `cv-YYYYMMDD-a` | 대기열 파일명과 같음 |
  | `kind` | `single` \| `carousel` | single = 카드 1장, carousel = 2~10장 |
  | `lang` | `es` 등 | |
  | `tag` | phrases.csv tag | 배경 그룹 결정. 캐러셀은 한 태그로 통일 |
  | `phrase_ids` | `["101", ...]` | 카드 순서. 캐러셀 첫 장은 훅, 마지막 장은 저장·공유 유도 |
  | `style` | `preset-*` | `src/lib/style.ts`의 `STYLE_PRESETS`. 캐러셀 전 장 같은 프리셋 |
  | `bg` | `""` \| 배경 id \| `gradient` | 비우면 렌더 때 태그 그룹에서 직전 3개 게시물과 겹치지 않게 고름 |
  | `caption` | 본문 | 해시태그 제외. `captionBody()`(문구·CTA·AI 라벨) |
  | `hashtags` | `#a #b ...` | 최대 5개(`hashtags(p, { maxTags: 5 })`) |
  | `ai_generated` | bool | AI 배경이면 true, 그라데이션이면 false. 렌더 결과로 덮어씀 |
  | `post_after` | `YYYY-MM-DD HH:mm` (KST) | 이 시각이 지난 뒤 첫 정각 실행에서 게시 |
  | `status` | `준비중` \| `발행완료` | 발행완료면 다시 게시하지 않음 |
  | `url` | 게시물 링크 | 게시 후 기록 |
  | `sponsored` | bool(선택) | true면 수익 집계 제외 |
  | `bg_used` | 배경 id \| `gradient` | 렌더 결과. 다음 게시물이 피할 배경 |
  | `media_id`, `published_at`, `memo` | | 게시 스크립트가 기록 |
  - `collab` 필드는 두지 않는다(콜라보 게시 금지)
- **서버 렌더** (AUTOMATION.md 작업 1): `scripts/ig/render.mjs <id>` → `${CARTAVIVA_URL}/api/card` → `out/<id>/NN.png` + `meta.json`,
  `tools/to_jpeg.py` → 품질 92 JPEG, `scripts/ig/blob.mjs stage|unstage <id>` → Vercel Blob `ig/<id>/NN-<랜덤>.jpg`(public, 실행마다 새 주소 — 같은 경로 재업로드 시 CDN 삭제 캐시로 인스타가 못 가져오는 문제 방지, 올린 뒤 HEAD 로 JPEG 확인). 토큰 없으면 dry-run
  - 쿼리 규칙은 `src/lib/card-query.ts` 하나(앱 배치와 공용)
  - `/api/card` 추가 쿼리: `bg` = `auto`(기본) | `gradient` | 배경 id(없는 id면 auto), `bgKey` = 자동 선택 기준(기본 문구, 캐러셀은 게시물 id → 전 장 같은 배경),
    `bgAvoid` = 피할 배경 id 쉼표 목록(직전 3개 게시물의 `bg_used`). 모두 피하면 남는 게 없을 때만 무시
  - 응답 헤더 `x-cartaviva-bg` = 실제로 쓴 배경 id 또는 `gradient` → `meta.json`의 `ai_generated`(그라데이션만이면 false)
  - 카드 1장 실패 시 1회 재시도, 그래도 실패하면 `tools/ig_queue/<id>.error.txt`에 사유 남기고 그 게시물 건너뜀
- **게시** (AUTOMATION.md 작업 3): `.github/workflows/ig-post.yml` 하루 5번(KST 10·12·15·18·21시, 5.15) + 대기열 푸시 + 수동 실행(dry_run 선택)
  - 대기열 `tools/ig_queue/<id>.json`(내용 `{}` 또는 승인 메모) + 대장 `post_after` 지남 + `<id>.error.txt` 없음 → 게시 대상(`ig_publish.py due`)
  - 순서: `caption.mjs`(빈 칸만 채움) → `render.mjs` → `to_jpeg.py` → `blob.mjs stage` → `ig_publish.py post --yes` → `blob.mjs unstage`(실패해도 실행)
  - `is_ai_generated` = `meta.json`의 `ai_generated`. 캐러셀은 부모 컨테이너에만. API가 필드를 거절하면 빼고 다시 만들고 대장 memo에 "AI 레이블 수동 필요"
  - 24시간 한도 `daily_limit`(2): 대장 `published_at` 24시간 안 건수와 API `content_publishing_limit` 중 큰 값이 한도면 `post_after`를 한도가 풀리는 시각(가장 이른 집계 게시 +24시간 5분)으로 미루고 exit 3. 대장으로 시각을 못 구하면(API 쿼터만 한도) 다음 날 같은 시각
  - 게시 후 대장 `status=발행완료, url, media_id, published_at, bg_used, ai_generated`, 문구 `status=used`, 대기열 파일 삭제, `_log.md`에 링크
  - `media_publish` 오류(예: 403 2207051 `Application request limit reached`)를 받으면 실패로 적기 전에 실제 게시 여부를 확인한다: 10초 간격 최대 6번, 컨테이너 상태와 최근 게시물 5개(같은 캡션 시작·게시 시작 이후 시각)를 본다. 게시돼 있으면 발행완료로 기록(2026-11-19~22 오류 응답에도 실제 게시된 일 반영)
  - 게시되지 않았고 오류가 400 2207006(`미디어를 찾을 수 없음`, 12-19·12-22 발생)이면 30초 뒤 컨테이너를 새로 만들어 한 번만 다시 게시한다. 그래도 2207006이면 오류 파일 대신 `post_after`를 2시간 뒤로 미루고 memo에 `2207006로 미룸`을 적는다(다음 예약 실행이 다시 게시, 12-19·22·27 모두 11:42 실행만 실패하고 몇 시간 뒤 재실행은 성공). 항목당 최대 2번 미루고, 세 번째도 2207006이면 오류 파일을 남긴다(게시는 그대로 1건, 매 실행 24시간 2건 한도를 다시 확인)
  - 실패하면 `<id>.error.txt`(그 id는 파일을 지울 때까지 건너뜀), `_log.md`에 실패 기록
  - 점검: `tools/ig_queue/check.json` 푸시 → `_log.md`에 계정·쿼터. 로컬은 `python3 tools/ig_publish.py check [--dry-run]`
  - `tools/ig_config.json`: `approval` = `pr`(Claude가 PR, 영주가 머지 = 승인) | `auto`(main 직행). 예약 작업(기획)이 읽는다. 현재 `auto`(2026-10-25 영주 지시, 완전 자동). 게시 워크플로는 main만 본다
  - 콜라보·스토리·릴스 게시는 지원하지 않는다(사진·캐러셀만)
- **성과 수집** (AUTOMATION.md 작업 4): `.github/workflows/ig-metrics.yml` 매일 06:17 KST → `python3 tools/ig_metrics.py collect`
  - 최근 30일 게시물의 views·reach·saved·shares·likes·comments + `save_rate`·`share_rate`(조회 대비), 날짜별 조회 `history`
  - 파일 `data/metrics/YYYY-MM.json`: `{month, updated, posts: {media_id: {...}}, account: {views_mtd, reach_mtd}, posts_views_mtd, bonus}`.
    대장과 `media_id`로 연결(id·tag·kind·style·sponsored). sponsored는 합계·리포트에서 제외
  - `data/bonus.json`: 영주가 매월 1일 대시보드에서 본 `monthly_views_target`·`status`(not_eligible|invited|eligible|paused)·`checked`·`streak_months`
  - 주간 리포트 `docs/reports/YYYY-Www.md` = `docs/reports/TEMPLATE.md` 양식, 표는 `ig_metrics.py summary --month YYYY-MM`
  - 토큰에 `instagram_manage_insights` 권한 필요
- **캡션 해시태그 수**: `buildCaption(p, { maxTags })` — ZIP은 10(기본), API 게시는 5

### 5.8 앱에서 자동 게시 현황 보기 (2026-10-24)
- 목적: 휴대폰 앱 안에서 설정 상태·대기열·게시 결과·Actions 실행·성과를 한 번에 본다(GitHub에 들어가지 않고)
- **상태 파일**: GitHub Actions가 실행 끝에 `scripts/ig/status.mjs`로 `status.json`을 만들어 Vercel Blob에 덮어쓴다
  - 경로 `status/state-{sha256(BLOB_READ_WRITE_TOKEN) 앞 16자}.json`(public, 덮어쓰기, 캐시 60초). 토큰을 아는 Actions·앱 서버만 경로를 계산할 수 있다(`src/lib/ig-status.ts`)
  - 쓰는 곳: IG publish(예약 실행·시험 실행 포함), IG metrics(매일), BG generate(실행 시). 비밀값은 넣지 않고 "등록됨/없음"만
  - 내용: `updatedAt`, `source`(워크플로·실행 링크), `setup`(IG 토큰·Blob·Gemini·CARTAVIVA_URL 등록 여부), `account`(IG 사용자명·게시물 수·24시간 사용량, 토큰 있을 때만),
    `queue`(대기열 id·post_after·오류 여부), `posts`(최근 10건 id·형식·상태·링크·게시 시각), `published24h`, `log`(`_log.md` 최근 10줄),
    `runs`(최근 Actions 실행 12개: 이름·결과·시각·링크), `metrics`(이번 달 조회·보너스 기준·진행률·평균 저장률/공유율), `phrases`(전체·미사용 수), `backgrounds`(자동 칸 기록 수)
- **앱 API** `GET /api/status`: Blob `head`로 상태 파일 URL을 찾아 읽어 그대로 돌려준다(서버 메모리 캐시 60초, 응답 no-store)
  - `ADMIN_PASSWORD`가 설정돼 있으면 헤더 `x-admin-password`가 맞아야 한다(배경 관리와 같은 비밀번호·같은 localStorage 키)
  - Blob 토큰이 없거나 상태 파일이 아직 없으면 `{ available: false, reason }`
- **화면** "자동 게시 현황"(맨 위, 접힘): 펼치거나 새로고침·앱 복귀 때 다시 읽는다. 마지막 갱신 시각이 14시간 넘게 지나면 "예약 실행이 멈췄을 수 있음" 경고(밤사이 13시간 간격이 정상)
  - 실패 경고는 main 실행·24시간 안·그 뒤 같은 워크플로 성공이 없는 것만(브랜치 시험 실행·해결된 실패 제외). `runs[].branch`
  - 설정 체크리스트 · 계정·24시간 게시 n/2 · 다음 게시 예정 · 최근 게시(인스타 링크) · 실패 표시 · 최근 Actions 실행(✓/✗, 링크) · 이번 달 성과 · GitHub Actions 바로가기
  - 화면에서 워크플로를 실행하지는 않는다(GitHub 토큰을 앱에 두지 않음)

### 5.9 스페인어·영어·한국어 함께 표시 (2026-10-25, 영주 결정 A안 + 한국어 추가)
- **카드**: 스페인어 문구(큰 글씨) 아래 짧은 구분선 + 영어 문구(작은 글씨, 400, 투명도 85%) + 한국어 문구(같은 크기, 투명도 75%, 단어 단위 줄바꿈).
  `/api/card` 쿼리 `sub`(보조 1 = 영어), `sub2`(보조 2 = 한국어), 각 200자까지
  - 글자 크기 자동: 본문 + 보조 문구들 절반 길이를 합쳐 48~96px에서 계산(보조가 있으면 작아짐). 보조 문구 = 본문 크기의 50%(30~46px)
- **데이터**: `data/phrases.csv`는 한 행 = 한 언어(5.1) 그대로. 같은 `id`의 `es`·`en`·`ko` 행이 짝. 중복 검사·120자 제한은 언어별로 하고, id 중복은 `id+lang`으로 본다
  - 발행 대장 `sub_langs`(기본 `["en", "ko"]`, 빈 배열이면 보조 없음. 예전 `sub_lang`도 읽음): 렌더·캡션이 같은 id의 그 언어 행을 보조 문구로 쓴다(최대 2개)
- **캡션**(보조가 있을 때): 스페인어 문구 / 영어 문구 / 한국어 문구 / — 작가 / ES CTA / EN CTA / AI 라벨 "Imagen generada con IA · Image generated with AI" / 해시태그(ES·EN 번갈아, API 5개). 한국어는 문구만(CTA·해시태그 없음)
- **앱**: 단일 카드 입력에 "영어 문구(보조)"·"한국어 문구(보조 2)" 칸(CSV 일괄 생성은 5.13에서 뺌)
- 일일 기획 예약 작업은 스페인어 문구마다 자연스러운 영어·한국어 번역 행(같은 id, lang `en`·`ko`)을 함께 만든다

### 5.10 실사 사진 배경 (2026-10-25, 영주 결정 ①+②)
- ① **직접 찍은 사진**: 배경 관리에서 "직접 찍은 사진(AI 아님)"을 켜고 올린다 → Blob `bg/{id}~photo-{랜덤}.jpg`. 이 배경을 쓴 게시물은 AI 레이블을 붙이지 않는다(캡션 AI 라벨 줄도 뺌)
- ② **Flow 실사풍**: 자동 칸(6번~) 프롬프트를 실사 사진풍으로 바꾼다(`bg-prompts.ts` `PHOTO_PROMPTS`·`PHOTO_VARIANTS`). 1~5번 고정 칸 프롬프트·이미지는 그대로. AI 이미지라 AI 레이블 유지
- ③ **Higgsfield 무료 모델**(2026-10-25 영주 지시): 영주가 Higgsfield(웹·휴대폰)에서 무료 생성분으로 직접 만든 이미지를 ②와 같은 칸·프롬프트로 올린다. 크레딧 사용 금지, 칸당 1장. AI 이미지라 AI 레이블 유지. Claude는 대신 생성하지 않는다
- 배경 항목에 `ai`(boolean): 저장소(public/bg)·일반 업로드·자동 생성 = true, `~photo` 업로드 = false. `/api/card` 응답 헤더 `x-cartaviva-bg-ai: 1|0` → `meta.json`의 `ai_generated` = AI 배경을 하나라도 썼을 때만 true
- 스톡 사진(Unsplash 등)은 쓰지 않는다(작업 5 "외부 이미지 사용 금지")

### 5.11 화면 배치 (2026-10-25)
- 모바일(1024px 미만): 한 줄. 제목 → 자동 게시 현황(접힘) → 카드 만들기 → 일괄·배경·프롬프트
- PC(1024px 이상): 두 줄. 왼쪽 440px = 카드 만들기(미리보기 고정), 오른쪽 = 자동 게시 현황(처음부터 펼침) · 일괄·배경·프롬프트. 최대 폭 1200px
- 가독성: 본문 15px 이상, 보조 글씨는 neutral 색(다크 모드에서도 대비 확보), 상태는 색 배지(성공·실패·진행)로, 패널은 카드형 섹션

### 5.12 인기 계정 벤치마크 (2026-10-25)
- 목적: 인기 스페인어 문구 계정의 **패턴**(형식·게시 빈도·시각·캡션 길이·해시태그 수·반응률)을 매주 비교해 기획에 반영. **문구·이미지는 절대 가져오지 않는다**(원본성, AUTOMATION.md 작업 5)
- 수집: 인스타 Graph API **Business Discovery**(`{IG_USER_ID}?fields=business_discovery.username(X){…}`) — 프로페셔널(비즈니스·크리에이터) 공개 계정만, 기존 토큰 권한(instagram_basic·pages_read_engagement)으로 조회
- 대상 계정 목록: 앱 "인기 계정 벤치마크"에서 영주가 추가·삭제(관리자 비밀번호) → Blob `bench/accounts-{토큰 해시}.json`. 없으면 `data/benchmark/accounts.json`. 최대 15개, 사용자명 `[a-z0-9._]{1,30}`
- 실행: `.github/workflows/ig-benchmark.yml` 매주 월요일 06:47 KST(주간 분석 07:13 전) + 수동. `scripts/ig/benchmark.mjs`
  - 계정별 최근 30개 게시물(30일 안): 팔로워, 주당 게시 수, 평균 좋아요·댓글, 반응률((좋아요+댓글)/팔로워), 형식 비율(단일·캐러셀·릴스), 평균 캡션 길이, 평균 해시태그 수, 자주 쓴 해시태그, 게시 시각(멕시코시티) 분포, 반응 상위 3개(링크·형식·캡션 앞 60자)
  - 전체 요약: 형식별 평균 반응률, 반응률이 높은 게시 시각(멕시코시티·한국), 해시태그·캡션 길이 중앙값
  - 결과: `data/benchmark/YYYY-Www.json`·`latest.json` 커밋 + Blob `bench/report-{토큰 해시}.json`(앱 표시)
  - 조회 실패 계정(개인 계정·없는 이름)은 `error`로 남기고 계속
- 주간 리포트(월 07:13)는 `data/benchmark/latest.json`을 읽어 "벤치마크" 칸을 쓴다(패턴만, 문구 인용 금지)
- 앱 패널: 계정 목록 편집, 계정별 표, 전체 요약, 상위 게시물 링크. 화면에서 수집을 실행하지는 않는다(GitHub Actions에서 수동 실행 가능)

### 5.13 앱 화면 정리 (2026-10-25)
- CSV 일괄 생성(ZIP) 패널과 `/api/phrases`를 앱에서 뺀다(영주 결정: 자동 게시로 대체). 5.5의 브라우저 배치는 더 이상 화면에 없다

### 5.14 바이럴 점검 반영 (2026-10-25)
- **워터마크 = 계정 핸들 `@cartaviva_frases`**(5.3의 "CARTAVIVA" 글자 대체). 스크린샷·스토리 공유로 퍼질 때 계정을 찾아오게. 위치·투명도는 스타일 그대로
- **캐러셀 표시**(1.5 자동 넘버링): `/api/card` `page`·`total`(2~10) → 위쪽에 `n/전체` 쪽수(로고와 다른 쪽), 첫 장 아래 "Desliza »"(넘겨 보기), 마지막 장 아래 "Guárdala · Compártela"(저장·공유). `render.mjs`가 캐러셀이면 자동으로 붙인다
- **캡션**(자동 게시, `captionBody(p, { kind })`):
  - 댓글·태그 유도 한 줄(스페인어): 단일 "¿A quién se la dedicarías? Etiquétala 👇", 캐러셀 "¿Cuál es la tuya? Cuéntanos en comentarios 👇"
  - 캐러셀 CTA: "Desliza, guarda la que más te llegue…" / "Swipe, save your favorite…"
- **API 해시태그 5개**(스페인어 본문): 주제 태그 + #frases + #reflexiones + (#quotes 또는 #frasesbonitas) + #frasesquesuenan. 초대형 태그만 몰리지 않게 중간 크기·시리즈 태그를 섞는다(ZIP 10개 규칙은 그대로)
- 점검했지만 바꾸지 않은 것: 게시 시각(멕시코시티 전날 18:30 = 저녁 반응 시간대, 벤치마크 결과로 조정), 하루 1건·24시간 2건 한도, 릴스(음악을 API로 붙일 수 없어 사진·캐러셀 유지)

### 5.15 무료 범위 운영 (2026-10-25, 영주 결정)
- 원칙: 유료 결제가 필요한 설정을 켜지 않는다. 한도에 닿으면 기능을 줄이고, 요금제를 올리지 않는다(올리는 건 영주 결정)
- **GitHub Actions**(비공개 저장소 무료 월 2,000분): 실행 1번 = 최소 1분 과금 기준으로 월 약 200분 목표
  - IG publish 예약 하루 5번(KST 10·12·15·18·21시) ≈ 150분 + 대기열 푸시·수동 실행. 기획 PR 머지(대기열 푸시) 때는 바로 실행되므로 게시가 늦어지지 않는다
  - IG metrics 매일 ≈ 30분, IG benchmark 매주 ≈ 4분, BG generate 예약 꺼짐(5.4.1)
- **Vercel Hobby**: 앱에 영향 없는 커밋은 배포하지 않는다(`vercel.json` `ignoreCommand` → `scripts/vercel-ignore.sh`)
  - 배포하는 변경: `src/`·`public/`·`package*.json`·`next.config.ts`·`tsconfig.json`·`postcss.config.mjs`·`vercel.json`·`data/bg-cache.json`·`data/benchmark/accounts.json`
  - 배포하지 않는 변경: 게시 대장·지표·벤치마크 결과·문구 CSV·문서·워크플로·스크립트(봇 커밋 대부분), `plan/*`·`report/*`·`bank/*` 브랜치 미리보기
  - 이전 커밋을 비교할 수 없으면(얕은 복제 등) 안전하게 배포한다
  - Blob: 카드 CDN 캐시(1일)·배경 목록 캐시(10분)·상태 파일 덮어쓰기로 무료 한도 안
  - Hobby는 비상업 용도 — 수익이 생기기 전에 Pro 전환 또는 문의(§10). 코드로 해결되지 않는 항목
- **Gemini**: 결제 없는 키만(초과 시 오류, 요금 없음). **Higgsfield**: 무료 생성만. **Meta Graph API**: 무료
- **Claude 예약 작업**: 매일 1번·매주 1번만. 요금제 사용량 안에서 돈다(추가 결제 없음)

### 5.16 앱에서 무료 사용량 보기 (2026-10-25)
- "자동 게시 현황"에 **무료 사용량** 칸: 서비스별(인스타 API·GitHub Actions·Vercel·Blob·Gemini·Higgsfield·Claude 예약 작업) 요금제·운영 규칙·현재 상태 배지
  - 목록은 `src/lib/free-plan.ts` `FREE_SERVICES`(5.15와 같은 내용) 한 곳에서 관리
- 측정하는 값(상태 파일 `usage`): GitHub Actions 이번 달 사용 분(추정) = 이번 달 실행마다 (끝−시작)을 분 단위 올림해 합침(건너뛴 실행 제외, 무료 2,000분 대비 막대: 50% 노랑·80% 빨강), 인스타 24시간 게시 수
  - 결제 API는 GITHUB_TOKEN으로 볼 수 없어 추정치. Vercel·Blob·Claude 사용량은 앱에서 잴 수 없어 규칙 기준으로 표시
- 상태 파일이 갱신될 때(예약 실행·지표·벤치마크) 함께 갱신

### 5.17 스타일 자동 추천 (2026-10-25)
- 기본 모드 = **자동 추천**. 화면은 프리셋 칩(✨자동 추천 · 감성 세리프 · 모던 산세리프 · 나이트 · 여백 넉넉 · 클래식)만 보이고, 5.3의 세부 옵션은 "세부 조정" 안에 접어 둔다. 세부 조정을 건드리면 "직접" 모드
- 자동 규칙(`style.ts` `autoPresetKey(text, tag, sub)`, 2025~26 텍스트 카드 흐름):
  | 조건 | 프리셋 | 모양 |
  |---|---|---|
  | 길이(본문 + 보조 절반) 110자 초과 | `preset-soft` 여백 넉넉 | Noto, 여백 128, 오버레이 35 — 긴 문구 가독성 |
  | 사랑·위로 주제(태그·문구에 amor/corazón/calma/paz 등) | `preset-sunset` 감성 세리프 | Playfair, 오버레이 40 |
  | 음악 주제(música/canción 등) | `preset-night` 나이트 | Playfair, 오버레이 60, 로고 좌하 |
  | 그 밖(동기부여 등) | `preset-bold` 모던 산세리프 | Inter, 오버레이 55, 여백 120 |
- 모드·직접 조정 값은 localStorage(`cartaviva.styleMode`, `cartaviva.style`)에 저장. 막혀 있어도 자동 추천으로 동작
- 자동 게시: 대장 `style`이 비었거나 `"auto"`면 첫 장 문구·태그로 같은 규칙 적용(캐러셀 전 장 같은 스타일). 프리셋 이름을 넣으면 그대로

### 5.18 추천 문구·입력 단순화 (2026-10-25)
- **문구 은행**: 상태 파일 `phraseBank`(최근 400개 id) = `data/phrases.csv`의 같은 id를 ES·EN·KO 한 묶음으로, `status`(new·used), `inPost`(발행 대장에 이미 들어감)
  - 앱 `GET /api/suggestions`(비밀번호 없음, 문구만): 상태 파일과 같은 Blob에서 읽음(60초 캐시). `src/lib/status-store.ts` 공용
- **카드 만들기**: 처음 열면 미사용(status new·대장에 없음) 문구 하나로 세 칸(ES·EN·KO)이 채워진다(읽기 전용, 5.19). "🔀 다른 문구"로 다음 미사용 문구
- 화면에서 **작가·언어 입력 칸을 뺀다**: 본문은 스페인어 고정, 작가 줄 없음
- **작가 줄**: 카드·캡션에서 작가가 브랜드명(CARTAVIVA)이면 표시하지 않는다(워터마크·CTA의 `@cartaviva_frases`로 대신). 다른 작가명은 그대로
- 문구 은행 보충: 2026-10-25 자체 작성 24묶음(006~029, 동기부여·사랑·위로·음악) 추가. 이후는 매일 기획 예약 작업이 채운다

### 5.19 문구는 자동 생성만 (2026-10-25, 영주 결정)
- 문구는 Claude 예약 작업만 만든다: **주간 보충**(매주 일요일 07:27 KST, 자체 작성 25세트 ES·EN·KO, 미사용 60세트 이상이면 건너뜀)과 **매일 기획**(은행의 미사용 문구를 먼저 쓰고, 모자랄 때만 새로 씀)
  - 주제 배분(주간): 동기부여 7 · 사랑 6 · 위로 7 · 음악 5 (유머는 2026-10-25 영주 지시로 제외, tag `humor` 쓰지 않음). 최신 주간 리포트·벤치마크 패턴 참고(문구 인용 금지)
- 앱은 문구를 **고르기만** 한다(카드 만들기의 세 칸은 읽기 전용, "🔀 다른 문구"). 화면에서 직접 쓰거나 "직접 올림" 표시는 하지 않는다
- 중복 방지 3단계: ① 생성 때 `check-phrases --text`(해시 같으면 버림, 핵심 단어 3개↑ 겹치면 다시 씀) ② 행 추가 후 `--write` 실패 0 ③ `.github/workflows/phrases-check.yml`이 `data/phrases.csv`를 바꾸는 PR·main 푸시마다 다시 검사(실패하면 머지하지 않음)
- 게시되면 `ig_publish.py`가 그 문구를 `used`로 바꾸고, 매일 기획·추천은 used·대장에 든 문구를 고르지 않는다

### 5.20 릴스 변환 제거 (2026-10-25, 영주 결정)
- 앱의 "릴스 MP4(5초)"·"PNG 골라서 변환" 버튼과 `ffmpeg.wasm`(`@ffmpeg/ffmpeg`·`@ffmpeg/util`) 의존성을 뺀다. 운영은 자동 게시(사진·캐러셀)만
- 이유: API로 올린 릴스에는 인기 음악을 붙일 수 없고, 직접 올리기 흐름도 쓰지 않는다(5.19). 첫 사용 31MB 다운로드도 없어진다

### 5.21 벤치마크 반영 (2026-10-25, 영주 지시 · 2026-W43 수집 11~12개 계정)
- 근거(패턴만, 문구·이미지 인용 금지): 형식별 반응률 단일 4.30% > 캐러셀 1.86% > 릴스 0.87%. 반응 좋은 시각 멕시코시티 21시(= KST 12시, 38.7%) > 15시(= KST 06시). 반응률 상위(@frases.motivacionales.diarias 19.9% 단일 93% · @elvirasastre 7.0% 캐러셀 67% · @ange__cano 4.9%)는 짧은 한 줄 훅 + 저장형 문구. 해시태그 중앙값 0개(상위 1곳만 15개↑)
- **형식**: 단일 위주, **캐러셀은 주 2회(월·목) 5~7장**, 나머지 요일 단일 1장(KST). 캐러셀은 저장 유도용(첫 장 훅, 마지막 장 저장·공유)
- **게시 시각**: 매일 기획 `post_after` = **당일 11:30 KST** → 12시 예약 실행에서 게시(= 멕시코시티 전날 21시). 이미 지났으면 다음 예약 시각
- **게시 방아쇠(2026-10-26)**: GitHub 예약 실행(cron)은 이 저장소에서 자주 빠진다(10-25~26 예정 8번 중 2번만 실행). 그래서 **매일 기획 예약 작업을 11:41 KST에 돌리고**, 기획이 main 에 푸시되는 순간(대기열 파일 푸시 → `ig-post.yml` push 실행, 이건 매번 바로 실행됨) `post_after` 11:30 이 이미 지나 있으므로 바로 게시한다(≈ KST 11:45 = 멕시코시티 전날 20:45). cron 은 빠졌을 때를 위한 예비로 남긴다
- **예약 실행 분**: GitHub 정각 예약 지연(2026-10-25 12시 실행이 2시간 38분 늦음)을 줄이려고 `ig-post.yml` cron 을 **매시 7분**(KST 10:07·12:07·15:07·18:07·21:07)으로 옮긴다
- **해시태그**: 지금처럼 5개 유지(주제 1 + 공통 4). 늘리지 않는다
- **문구**: 한 줄 훅(짧고 저장하고 싶은 문장)을 우선. 주제는 5.19 배분(유머 제외)
- **벤치마크 계정**: 유머·밈 계정(@_memesmexico, @memesgraciosos.mx) 제외 → 10개

### 5.22 전자책 소개 게시 (2026-10-28, 영주 결정: 판매 없이 반응만 본다)
- 전자책 2종: `docs/ebooks/30-dias-para-volver-a-ti.md`(30일 다이어리), `docs/ebooks/la-tienda-de-las-frases-perdidas.md`(연작 소설 12장). 원고가 단일 진실, PDF는 `docs/ebooks/pdf/`(판매용 ES+EN, 검토용 `-revision-ko` 한국어 포함), 빌더 `python3 tools/ebook/build_ebook.py`(Chromium 렌더, 목차 쪽 번호·하루 1쪽·빈 쪽 자동 검사. 글꼴은 Google Fonts 에서 받아 `tools/ebook/.fonts`, .gitignore)
- **지금은 판매하지 않는다.** 인스타에서 책 문구 카드로만 소개하고 저장·댓글 반응을 본다. 캡션에 가격·판매처·"link en la bio" 없음. 판매 시작은 영주 지시 후 SPEC 에 추가
- **문구**: 책 본문 문구를 `data/phrases.csv`에 id `L01`~(es·en·ko 짝, tag 책 주제)로 올린다. 5.19 예외: 책 문구는 영주 지시로 원고와 함께 쓴 자체 문구이며 `check-phrases` 통과. **소개 게시물에 넣은 문구만** 은행에 올리고 바로 대장에 등록해 매일 기획이 집어 가지 않게 한다
- **게시**: 대장 4건(`cv-YYYYMMDD-b`, memo "전자책 소개"), **09:30 KST**(10:07 예약 실행 = 멕시코시티 전날 19:07). 일정은 영주 지시로 당김(2026-10-28): 10/29 다이어리 캐러셀 · 10/31 소설 캐러셀 · 11/3 다이어리 단일 · 11/6 소설 단일. 캐러셀 6장(책마다 1건) + 단일 1장(책마다 1건). 월·목 매일 기획 캐러셀과 겹쳐도 24시간 2건 한도 안이면 둘 다 나간다. 캡션은 자체 작성: 첫 장 문구 3개 언어 + 책 소개 두 줄(ES·EN) + 질문 + 캐러셀 CTA + AI 라벨. 해시태그 5개 규칙 그대로
- 24시간 2건 한도는 그대로. 같은 날 매일 기획 게시물이 한도에 걸리면 한도가 풀리는 시각 뒤 첫 예약 실행으로 밀린다(정상, 한도를 풀지 않는다)
- 반응 보기: 주간 리포트에서 소개 게시물(memo "전자책 소개")의 저장률·댓글을 일반 게시물과 비교. `sponsored` 아님

### 5.23 브랜드 아이덴티티 (2026-10-29, 영주 지시)
- 8단계 브랜드 프롬프트를 적용한 최소 실행 브랜드: [docs/BRAND.md](BRAND.md) (핵심 메시지·비주얼 키트·프로필 카피·체크리스트·2주 개선 계획)
- 비주얼 키트: primary Noche `#17122A` · accent Cempasúchil `#F2A33A` · 글자 Hueso `#F5F1EA`, 폰트 Playfair Display + Inter(+ Noto Sans KR). 카드 렌더러에 이미 있는 폰트만
- 로고: 워드마크 `carta`+`viva`(이탤릭)+금잔화 점, 프로필 사진 = 앱 아이콘 C + 점. `public/brand/`, 다시 만들기 `node scripts/make-brand.mjs`(next/og)
- 카드 디자인·워터마크(`@cartaviva_frases`, 5.14)는 바꾸지 않는다. 프로필 사진·bio 교체는 영주가 인스타 앱에서 직접
- 같은 8단계를 다른 사이트·상품에 쓰는 스킬: `.claude/skills/brand-identity-8-steps/SKILL.md`(계정 스킬로도 등록 가능한 같은 파일)

---

## 6. Claude Code 프롬프트 (순서대로 붙여넣기)

**프롬프트 1 — 스캐폴딩**
```
docs/SPEC.md를 읽고 CARTAVIVA를 Next.js 15 + TS + Tailwind로 스캐폴딩해.
next/og로 /api/card?text=...&lang=es 호출 시 1080x1350 PNG를 반환하는
quote 템플릿 1개만 먼저 완성하고, 모바일 폭 기준 page.tsx에
텍스트 붙여넣기→미리보기→다운로드까지 동작하게 만들어. 완료 후 npm run build 통과 확인.
```

**프롬프트 2 — 배치**
```
data/phrases.csv를 파싱해 /api/batch가 모든 행을 카드로 렌더해 ZIP으로 돌려주도록 구현.
캡션 TXT 동봉, 파일명 규칙은 SPEC 5.5. 병렬 5개 제한.
```
> 2026-10-21 변경: 서버 ZIP은 100장 기준 60초에 근접해 브라우저 배치(5.5 방식 A)로 대체.

**프롬프트 3 — Higgsfield 배경**
```
src/lib/higgsfield.ts를 만들어 Higgsfield MCP generate_image를 use_free_gens=true,
max_credits=0으로만 호출하고 결과 URL을 data/bg-cache.json에 캐시해.
무료 잔량이 없으면 그라데이션 폴백. 이미지는 프롬프트당 1개만 생성해.
```
> 2026-10-21 변경: 앱은 캐시 읽기·폴백만 담당, 생성은 앱 밖에서(5.4 생성 위치).

**프롬프트 4 — 스타일·다국어·PWA**
```
스타일 패널(SPEC 5.3)과 lang 열 선택을 추가하고 PWA manifest 넣어 Vercel에 배포 준비.
```

**프롬프트 5 — 릴스(옵션)**
```
ffmpeg.wasm으로 선택한 PNG를 5초 MP4(줌인 1.05배)로 변환하는 버튼 추가.
```

---

## 7. CLAUDE.md (루트에 저장)

```md
# CARTAVIVA 작업 규칙
- 스펙: docs/SPEC.md 가 단일 진실. 모호하면 스펙을 먼저 고친 뒤 코드.
- Higgsfield 호출은 무료 생성만(use_free_gens=true, max_credits=0). 크레딧 사용 금지.
- 이미지/영상 생성은 항목당 1개. 변형 2개 생성 금지. 재생성은 영주 지시 후에만.
- 네이티브 바이너리 의존성 금지(모바일/Codespaces 빌드 호환).
- 모든 작업 끝에 npm run build 통과 + 변경 요약 3줄.
- 커밋 메시지: feat/fix/chore: 한국어 한 줄.
```

---

## 8. 인스타그램 계정 생성 절차 (@cartaviva_frases)

1. 인스타 앱 → 새 계정 → 이메일은 채널 전용 주소 사용(개인 계정과 분리)
2. 사용자명 `cartaviva.es` → 점유 시 `cartaviva_frases` → `cartaviva.latam`
3. 프로필 → **프로페셔널 계정 전환 → 크리에이터** (보너스·인사이트 필수)
4. 카테고리 "디지털 크리에이터", 소개(ES):
   `Frases que suenan 🎧 · Cards & música latina hecha con IA · Nuevo cada día ↓`
5. 링크 1개: 디지털 상품/링크트리 (SOUNDCINÉ 유튜브 포함)
6. 프로필 사진: CARTAVIVA 로고(원형, 단색 배경)
7. 첫 주: 카드 9장 선업로드(그리드 완성) → 이후 1일 2~3개 + 스토리
8. Meta Business Suite 연결 → 예약 게시 사용(모바일에서 주 1회 몰아 예약)
9. 보너스 초대 조건 추적: 팔로워 1,000 / 릴스 5개↑ / 30일 조회 5만↑ → 알림 오면 크리에이터 도구 활성화·계좌·세금 정보 입력

---

## 9. 일정

| 주차 | 산출물 |
|---|---|
| 1주 | 저장소·스캐폴딩·quote 템플릿·단일 카드 다운로드 |
| 2주 | 배치 ZIP·캡션·Higgsfield 무료 배경·중복 해시 |
| 3주 | 스타일 패널·다국어·PWA·Vercel 배포·인스타 계정 오픈 |
| 4주 | 릴스 변환·캐러셀·예약 게시 루틴 안착 |

## 10. 리스크

- Higgsfield 무료 생성 한도 변동 → 그라데이션 폴백 필수
- Gemini API 모델 이름·가격 변경(이미지 모델은 자주 교체됨) → `tools/bg_config.json`의 `model`만 바꾸면 되게 둠. 생성 실패는 기존 배경으로 계속 동작
- 인스타 보너스는 초대제·수시 변경 → 구독·디지털 상품 레이어 동시 준비
- 타인 문구 재탕 시 계정 제재 → 자체 문구만, 시트에 작성자 열 필수
- Vercel Hobby는 비상업 개인 용도 전용. 관련된 누군가의 금전적 이익을 위한 배포는 상업적 사용 → 수익화 계정 카드를 이 앱으로 만들면 Pro 플랜이 필요할 수 있음. 보너스 수익이 생기기 전에 Pro 전환 또는 Vercel 지원팀 문의로 정리
- 자동 게시 빈도·비독창 콘텐츠는 추천 제외·보너스 제외 위험 → 24시간 2건 이하, 문구 해시 중복 차단, 콜라보 게시 금지(AUTOMATION.md 작업 5)
