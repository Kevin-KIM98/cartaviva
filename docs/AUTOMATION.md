# CARTAVIVA 인스타 보너스 자동화 추가 작업지시서

> 2026년 10월 24일 · @김영주

## 목표와 결론

지금의 CARTAVIVA(카드 생성기)에 기획 → 게시 → 성과 추적 세 층을 더하면, PC와 휴대폰을 켜지 않아도 하루 1~2개의 사진·캐러셀이 @cartaviva.es에 올라갑니다. 카드를 그리는 엔진은 이미 배포된 /api/card를 그대로 쓰므로, 새로 만드는 것은 서버에서 도는 스크립트와 워크플로뿐입니다.

| 추가하는 층 | 맡는 일 | 실행 위치 |
|---|---|---|
| 기획 | 자체 문구 작성, 중복 검사, 캐러셀 묶기, 캡션 | Claude 예약 작업 (매일·매주) |
| 렌더 | 배포된 /api/card로 PNG 생성 → JPEG 변환 | GitHub Actions |
| 게시 | Vercel Blob에 임시 업로드 → Graph API 게시(AI 레이블 포함) → 삭제 | GitHub Actions |
| 추적 | 게시물별 조회·저장·공유, 월 조회 합계를 보너스 기준과 비교 | GitHub Actions + 주간 Claude 분석 |

보너스는 월 조회 기준을 3개월 연속 넘겨야 자격이 생기고 지역별 기준도 다릅니다. 그래서 처음 몇 달은 수익 0원을 전제로 하고, 이 자동화는 그 기간 동안 꾸준히 원본 게시물을 쌓는 장치로 봅니다.

## 현재 CARTAVIVA 상태

Kevin-KIM98/cartaviva의 main(최신 커밋 0a2763d)을 확인했습니다. SPEC §6 프롬프트 1~5는 끝났고, 빠진 것은 '자동 게시'와 '문구 중복 차단' 두 가지입니다.

| 영역 | 지금 | 이번 작업 |
|---|---|---|
| 카드 렌더 | /api/card가 next/og로 1080×1350 PNG 생성, quote 템플릿 1종 | 그대로 재사용하고 JPEG 변환만 추가 |
| 배치 | 브라우저가 5장씩 요청해 ZIP으로 묶음 | 서버 배치 스크립트 추가(앱 화면은 그대로) |
| 배경 | public/bg 14장 + Vercel Blob 업로드, 태그별 자동 선택 | 그대로 사용. 예약 작업은 배경을 만들지 않음 |
| 문구 | data/phrases.csv 샘플 5개 | 자동 기획이 채우고, 열을 늘림 |
| 캡션 | caption.ts: 문구 + CTA + AI 안내 문구 + 해시태그 10개 | API 게시용은 해시태그 5개 |
| 중복 방지 | SPEC 5.6에 있지만 문구 해시는 미구현 | 구현 |
| 릴스 | 브라우저 ffmpeg.wasm 변환 | 이번 범위 밖 |
| 게시 | 없음(ZIP을 받아 직접 업로드) | 자동화 |

CLAUDE.md 규칙(Higgsfield 무료 생성만, 항목당 1개, 재생성은 영주 지시 후, npm run build 통과, 한국어 한 줄 커밋)은 그대로 지킵니다. '네이티브 바이너리 금지'는 앱 빌드에만 적용하고, GitHub Actions에서 도는 게시 스크립트는 예외로 CLAUDE.md에 명시합니다.

## 추가 후 전체 구조

기획은 Claude, 렌더·게시·수집은 GitHub Actions, 카드 그림과 임시 파일은 이미 있는 Vercel 앱이 맡습니다.

```
[매일] Claude 일일 기획 → PR(posts.json·phrases.csv·대기열) → 영주 승인(머지) → ig-post.yml(매시 정각)
       → render.mjs(/api/card) → to_jpeg.py → blob.mjs stage → ig_publish.py post → blob.mjs unstage
[매주] ig-metrics.yml(매일 지표) → data/metrics → Claude 주간 분석 → docs/reports → 다음 주 기획
```

윗줄이 매일 게시 흐름, 아랫줄이 매주 분석 루프입니다. 모드 B로 바꾸면 '영주 승인' 단계가 빠집니다.

## 작업 1 — 카드를 서버에서 렌더하기

새 렌더 엔진은 만들지 않습니다. GitHub Actions가 배포된 앱의 /api/card를 호출해 PNG를 받고, JPEG로 바꿔 게시 준비 폴더에 둡니다.

1. scripts/ig/render.mjs (Node 20, 새 의존성 없음): data/posts.json의 게시 항목 하나를 받아 카드마다 `${CARTAVIVA_URL}/api/card?...`를 요청합니다. 쿼리 규칙은 src/lib/batch.ts의 cardUrl()과 똑같이 맞추고, 가능하면 공용 함수로 빼서 두 곳이 같이 씁니다.
2. JPEG 변환: 인스타그램은 JPEG만 받으므로 Actions에서 Python Pillow로 품질 92 JPEG로 바꿉니다. 앱 빌드와 무관한 단계라 CLAUDE.md의 네이티브 금지 규칙과 충돌하지 않습니다.
3. 출력: out/<post-id>/01.jpg … 10.jpg. out/는 .gitignore에 넣고 커밋하지 않습니다.
4. 캐러셀 규칙: 한 게시물은 2~10장, 같은 배경 태그와 같은 스타일 프리셋으로 통일합니다. 단일 게시물은 1장입니다.
5. 실패 처리: 카드 1장 실패 시 1회 재시도, 그래도 실패하면 그 게시물은 건너뛰고 tools/ig_queue/<id>.error.txt에 사유를 남깁니다.

완료 기준: 샘플 3문구 캐러셀 → out/에 1080×1350 JPEG 3장, 앱 화면에서 만든 카드와 같은 배경·글꼴·배치.

## 작업 2 — 기획·문구·캡션 자동화

매일 아침 Claude 예약 작업이 오늘 올릴 게시물 1~2개를 기획해 저장소에 넣습니다. 문구는 전부 새로 쓴 스페인어 자체 문구이고, 기존 문구와 겹치면 기획 단계에서 걸러집니다.

### 데이터 구조

- data/phrases.csv에 열 3개 추가: hash(정규화 해시), status(new·used), created(날짜). 정규화 = 소문자화, 악센트 제거, 구두점·공백 제거 후 SHA-1.
- data/posts.json(발행 대장) 신설. 항목 예:

```json
{"id": "cv-20261025-a", "kind": "carousel", "lang": "es", "tag": "motivacion",
 "phrase_ids": ["101", "102", "103", "104", "105"], "style": "preset-sunset",
 "caption": "…", "hashtags": "#frases #motivacion #reflexiones #frasesquesuenan #cartaviva",
 "ai_generated": true, "post_after": "2026-10-26 09:30", "status": "준비중", "url": ""}
```

### 문구 규칙

- 자체 작성만. 실존 작가 명언, 노래 가사, 다른 계정 문구는 쓰지 않습니다(가사는 SOUNDCINÉ 자체 곡만, 추후 lyric 템플릿에서).
- 카드 한 장 120자 이하. 캐러셀 첫 장은 훅, 마지막 장은 저장·공유 유도 문장.
- 해시가 같으면 차단하고, 핵심 단어 3개 이상이 최근 60일 문구와 겹치면 경고 후 다시 씁니다.

캡션: caption.ts의 buildCaption()을 그대로 쓰되 maxTags 옵션을 추가해 API 게시용은 해시태그 5개로 줄입니다. ZIP용 캡션은 기존 10개 유지. 'Imagen generada con IA' 문구는 그대로 둡니다.

게시 시각: 기본 한국 시간 09:30 = 멕시코시티 전날 18:30. 주간 분석이 성과를 보고 조정을 제안합니다.

## 작업 3 — 인스타 게시 파이프라인

인스타 게시 스킬(AI YJ 계정에서 2026-10-23 검증)의 ig_publish.py와 ig-post.yml을 tools/와 .github/workflows/로 옮기고, CARTAVIVA에 맞게 네 군데만 바꿉니다.

| 바꿀 곳 | 스킬 원본 | CARTAVIVA |
|---|---|---|
| 공개 URL 준비(stage) | 저장소 공개 폴더에 커밋 → 배포 대기 | 이미 연결된 Vercel Blob에 ig/<id>/01.jpg로 업로드 → 즉시 공개, 배포 대기 없음 (@vercel/blob의 put을 쓰는 작은 Node 스크립트) |
| 정리(unstage) | 공개 폴더 삭제 커밋 | 게시 후 Blob 파일 삭제 |
| AI 레이블 | 앱에서 수동 | 컨테이너 생성 시 is_ai_generated=true(AI 배경일 때만, 그라데이션 배경은 false). 캐러셀은 부모 컨테이너에만 |
| 게시 시각 | 대기열 파일이 들어오면 즉시 | ig-post.yml에 매시 정각 cron 추가, post_after가 지난 항목만 게시 |

안전장치 두 가지를 스크립트에 넣습니다.

- 24시간 최대 2건: 게시 직전에 content_publishing_limit와 대장 기록을 보고 2건이면 한도가 풀리는 시각(가장 이른 게시 +24시간 5분)으로 미룹니다.
- 같은 게시물 이중 게시 금지: 대장 status가 이미 발행완료면 건너뜁니다(스킬 기본 동작).

승인 방식은 자동화 작업지시서와 같습니다. 처음 4주는 Claude가 PR을 열고 영주가 휴대폰에서 머지(모드 A), 이후 원하면 main 직행(모드 B). 전환은 tools/ig_config.json의 `"approval": "pr" | "auto"`.

GitHub 설정: Secrets IG_ACCESS_TOKEN · IG_USER_ID · BLOB_READ_WRITE_TOKEN, Variables CARTAVIVA_URL(Vercel 운영 주소), Actions 쓰기 권한.

## 작업 4 — 보너스 자격·성과 추적

보너스 자격 여부는 API로 알 수 없고 앱의 프로페셔널 대시보드에서만 보입니다. 그래서 자동화는 '월 조회 합계가 기준에 얼마나 다가갔는지'를 추적하고, 기준값은 영주가 대시보드를 보고 한 번 적어 둡니다.

1. Meta 앱 권한에 instagram_manage_insights를 추가하고 토큰을 다시 받습니다.
2. .github/workflows/ig-metrics.yml (매일 한국 시간 06:17): 최근 30일 게시물의 조회수·도달·저장·공유·좋아요·댓글을 받아 data/metrics/YYYY-MM.json에 기록하고, 이번 달 조회 합계를 계산합니다.
3. data/bonus.json: 영주가 대시보드에서 본 월 조회 기준과 자격 상태를 적습니다. 예: `{"monthly_views_target": 0, "status": "not_eligible", "checked": "2026-11-01"}`.
4. 주간 리포트 docs/reports/YYYY-Www.md (월요일, Claude 주간 분석): 상위·하위 게시물, 태그·형식(단일/캐러셀)·게시 시각별 평균 저장률, 보너스 기준 대비 진행률, 다음 주 기획에 반영할 점 3가지.

텍스트 카드는 좋아요보다 저장·공유로 퍼지는 형식이므로, 리포트의 핵심 지표는 좋아요가 아니라 조회 대비 저장·공유 비율로 둡니다.

## 작업 5 — 정책 가드레일

보너스와 추천 노출을 동시에 잃는 길은 대부분 '원본이 아닌 콘텐츠'와 '사람답지 않은 게시 빈도'입니다. 아래 규칙은 코드로 강제하고, CLAUDE.md에도 적습니다.

| 규칙 | 이유 | 강제 방법 |
|---|---|---|
| 자체 문구만, 해시 중복 차단 | 2026년 4월부터 사진·캐러셀도 비독창 계정은 추천 제외 | 기획 단계 해시 검사(작업 2) |
| 24시간 최대 2건 | 높은 빈도의 자동 게시는 스팸 정책 위반 소지 | 게시 스크립트 한도(작업 3) |
| 콜라보 게시물 금지 | 콜라보 게시물은 보너스 산정에서 완전히 제외 | 대장에 collab 필드 없음, 게시 스크립트가 지원하지 않음 |
| 워터마크는 자체 'CARTAVIVA'만 | 다른 플랫폼 워터마크가 있는 게시물은 이전 보너스에서 제외 | 템플릿 고정, 외부 이미지 사용 금지 |
| 협찬 게시물은 별도 관리 | 협찬 콘텐츠는 보너스 대상이 아님 | 대장 sponsored: true면 수익 집계에서 제외 |
| AI 배경이면 AI 레이블 | Meta의 AI 콘텐츠 표기 정책 | is_ai_generated 자동 설정(작업 3) |
| 같은 배경·스타일 연속 게시 금지 | 배경이 14장뿐이라 반복이 쉽게 눈에 띔 | 직전 3개 게시물과 배경 id가 겹치면 다른 배경 선택 |

배경 풀은 태그별 10장 이상으로 늘리는 것이 좋습니다. 새 배경은 지금처럼 영주가 요청할 때 Higgsfield 무료 생성(항목당 1장)으로만 만들고, 예약 작업은 배경을 생성하지 않습니다.

> 2026-10-24 변경(영주 결정): 배경은 GitHub Actions `bg-generate.yml`이 Gemini API로 주 1회 자동 생성해 그룹당 12장까지 채운다(SPEC 5.4.1). Claude 예약 작업은 여전히 배경을 만들지 않는다. Google Flow는 공식 API가 없어 쓰지 않는다.

**Vercel 요금제 확인 필요**: Vercel Hobby는 비상업 개인 용도로 제한되고, 관련된 누군가의 금전적 이익을 위한 배포는 상업적 사용으로 정의됩니다. 수익화 계정의 카드를 이 앱으로 만들면 Pro 플랜이 필요할 수 있으니, 보너스 수익이 생기기 전에 Pro 전환이나 Vercel 지원팀 문의로 정리해 둡니다.

## Claude Code에 붙여넣을 지시문

Claude Code에서 cartaviva 저장소로 새 세션을 열고 A부터 순서대로 하나씩 붙여넣습니다. 각 단계가 끝나면 빌드 통과와 3줄 요약을 확인한 뒤 다음으로 넘어갑니다.

### A — 문서와 규칙 반영
```
CLAUDE.md와 docs/SPEC.md를 읽어. 이번부터 '인스타 자동 게시'를 추가한다.
1. 이 작업지시서 내용을 docs/AUTOMATION.md 로 저장해(영주가 붙여넣은 본문 그대로).
2. SPEC §1 완료 기준에 "PR 머지 → 인스타 자동 게시"를 추가하고 §10 리스크에 Vercel Hobby 상업 사용 제한을 적어.
3. CLAUDE.md에 추가: 네이티브 금지는 앱 빌드에만 적용(scripts/ig·tools·Actions 예외),
   게시는 24시간 2건 이하, 문구는 자체 작성만, 콜라보 게시 금지, 토큰은 Secrets에만.
4. 커밋 "chore: 인스타 자동 게시 작업지시서·규칙 추가" 후 푸시.
```

### B — 문구 중복 차단과 발행 대장
```
docs/AUTOMATION.md 작업 2를 구현해.
1. data/phrases.csv에 hash,status,created 열 추가(기존 5행 채우기), src/lib/csv.ts 파서 호환 유지.
2. src/lib/phrase-hash.ts: 소문자·악센트 제거·구두점/공백 제거 후 SHA-1.
3. scripts/ig/check-phrases.mjs: 새 문구가 기존 해시와 같으면 실패, 핵심 단어 3개 이상 겹치면 경고.
4. data/posts.json(빈 배열)과 항목 형식 문서화.
5. caption.ts에 maxTags 옵션(기본 10, API 게시 5).
npm run build 통과, 3줄 요약, "feat: 문구 중복 차단과 발행 대장" 커밋·푸시.
```

### C — 서버 렌더와 Blob 준비
```
docs/AUTOMATION.md 작업 1과 작업 3의 stage/unstage를 구현해.
1. cardUrl() 쿼리 규칙을 공용 함수로 빼고 scripts/ig/render.mjs가 같은 규칙으로
   ${CARTAVIVA_URL}/api/card 를 호출해 out/<id>/NN.png 저장. out/ 은 .gitignore.
2. tools/to_jpeg.py: Pillow로 품질 92 JPEG 변환.
3. scripts/ig/blob.mjs stage <id> / unstage <id>: @vercel/blob put/del 로 ig/<id>/NN.jpg 업로드·삭제, 공개 URL 목록 출력.
4. 샘플 3문구로 로컬 시험 방법을 README에 추가.
빌드 통과, 3줄 요약, "feat: 서버 카드 렌더와 Blob 게시 준비" 커밋·푸시.
```

### D — 인스타 게시
```
instagram-graph-publish 스킬을 불러와 부록 A·C를 기반으로 tools/ig_publish.py 와
.github/workflows/ig-post.yml 을 만들고 docs/AUTOMATION.md 작업 3 표대로 바꿔:
stage/unstage는 blob.mjs 호출, is_ai_generated(캐러셀은 부모만), 매시 정각 cron + post_after(KST),
24시간 2건 한도, approval(pr|auto) 설정. tools/ig_config.json 과 tools/ig_queue/_log.md 추가.
토큰 없이 돌 수 있는 dry-run 모드를 넣고 check 명령으로 계정·쿼터 확인.
빌드 통과, 3줄 요약, "feat: 인스타 자동 게시 파이프라인" 커밋·푸시.
```

### E — 성과 추적
```
docs/AUTOMATION.md 작업 4를 구현해: .github/workflows/ig-metrics.yml(매일 06:17 KST),
data/metrics/YYYY-MM.json 기록, data/bonus.json 템플릿, 주간 리포트 양식 docs/reports/TEMPLATE.md.
빌드 통과, 3줄 요약, "feat: 게시 성과 수집" 커밋·푸시.
```

### F — 예약 작업 (Claude 채팅에서 설정)

A~E가 끝나면 이 채팅에서 "CARTAVIVA 예약 작업 만들어줘"라고 하면 됩니다. Claude가 아래 두 지시서로 예약 작업을 만들고 1회 시험 실행합니다.

```
[매일 07:41 KST — CARTAVIVA 일일 기획]
저장소 Kevin-KIM98/cartaviva 를 clone 하고 CLAUDE.md, docs/AUTOMATION.md,
최근 60일 data/phrases.csv·data/posts.json, 최신 docs/reports 를 읽는다.
오늘 게시물 1개(주 3회는 캐러셀 5~7장, 나머지는 단일)를 기획한다.
스페인어 자체 문구만 쓰고 scripts/ig/check-phrases.mjs 를 통과시킨다.
배경 태그·스타일 프리셋은 직전 3개와 겹치지 않게 고른다. 배경 이미지는 생성하지 않는다.
phrases.csv·posts.json(post_after 당일 09:30 KST, 머지가 늦으면 다음 정각)·대기열 파일을 만들고
approval 설정에 따라 PR 또는 main 푸시. 마지막에 3줄 요약.

[매주 월 07:13 KST — CARTAVIVA 주간 분석]
data/metrics, data/posts.json, data/bonus.json 을 읽고 docs/reports/YYYY-Www.md 를 쓴다:
상위·하위 게시물, 태그·형식·시각별 저장·공유율, 보너스 기준 대비 진행률, 다음 주 반영 3가지.
게시 시각 변경은 제안만 하고 바꾸지 않는다. main 에 커밋·푸시.
```

## 영주 할 일과 완료 기준

코드는 Claude Code가 쓰고, 영주는 계정·로그인·비밀값·승인처럼 본인만 할 수 있는 일을 맡습니다.

### 영주 할 일
- [ ] @cartaviva.es 인스타 계정을 프로페셔널(크리에이터)로 전환하고 Facebook 페이지와 연결 (SPEC §8)
- [ ] Meta 앱 권한 6개로 토큰 발급: 기본 5개 + instagram_manage_insights (자동화 작업지시서 2단계)
- [ ] Vercel → Storage → Blob 에서 BLOB_READ_WRITE_TOKEN 값 확인
- [ ] GitHub cartaviva 저장소에 Secrets 3개, Variable CARTAVIVA_URL, Actions 쓰기 권한 설정
- [ ] Vercel 요금제 정리(Pro 전환 또는 지원팀 문의)
- [ ] 배경 풀 확대가 필요하면 태그와 장수를 Claude에 요청(Higgsfield 무료 생성, 항목당 1장)
- [ ] 첫 PR 머지 후 게시물과 'AI 정보' 레이블 확인
- [ ] 매월 1일 프로페셔널 대시보드의 보너스 기준을 data/bonus.json에 기록

### 완료 기준
- [ ] 샘플 3문구 캐러셀이 PR 머지 후 다음 정각 게시 실행에서 올라가고, AI 정보 레이블이 붙음
- [ ] 이미 있는 문구를 넣으면 기획 단계에서 실패로 멈춤
- [ ] 24시간 안의 3번째 게시 요청은 다음 날로 밀림
- [ ] 게시 후 Blob의 ig/<id>/ 파일이 지워짐
- [ ] ig-metrics.yml이 하루 한 번 지표를 쌓고, 월요일 주간 리포트가 생김
- [ ] npm run build 통과, 앱 화면의 기존 기능(미리보기·ZIP·배경 관리·릴스)은 그대로

## 출처
- Instagram Bonuses Now Pay for Photos and Carousels, But Not Collabs (Elev8or, 2026-09-14)
- Instagram spring bonus — 제외 대상 (Tubefilter)
- Changelog for Instagram Platform — is_ai_generated
- Instagram restricts reach of content aggregators (TechCrunch, 2026-04-30)
- Vercel Fair Use Guidelines — Commercial usage
- 사진 한 장으로 인스타 보너스 수익화 (온돈남 유마드)
- Kevin-KIM98/cartaviva main 0a2763d (CLAUDE.md, docs/SPEC.md, src/lib)
- 인스타그램 완전 자동화 운영 작업지시서
