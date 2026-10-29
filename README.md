# CARTAVIVA

인스타그램용 텍스트 카드(이미지·캐러셀·릴스) 자동 생성 앱.
문구 CSV + Higgsfield 무료 배경 → 1080×1350 카드 대량 생성 → ZIP 다운로드.

- 스펙: [docs/SPEC.md](docs/SPEC.md)
- 작업 규칙: [CLAUDE.md](CLAUDE.md)
- 샘플 문구: [data/phrases.csv](data/phrases.csv)
- 브랜드: [docs/BRAND.md](docs/BRAND.md)

## 개발 시작
```bash
npm install
npm run dev
```

## Vercel 배포 (모바일에서)
1. vercel.com 로그인(GitHub 계정) → **Add New… → Project**
2. `Kevin-KIM98/cartaviva` **Import** → Framework는 Next.js 자동 인식, 설정·환경 변수 변경 없이 **Deploy**
3. 배포 URL을 휴대폰 브라우저로 열고 **홈 화면에 추가**(iOS: 공유 → 홈 화면에 추가 / Android: 메뉴 → 앱 설치)
4. 이후 `main`에 머지하면 자동 재배포. 다른 브랜치는 미리보기 URL이 따로 생김

- 카드 렌더는 서버(`/api/card`)가 Google Fonts에서 글자를 받아 그리므로 오프라인에서는 동작하지 않음
- 배경 이미지는 앱의 **배경 관리**에서 직접 올릴 수 있음(SPEC 5.4). 처음 한 번 설정:
  1. Vercel 프로젝트 → **Storage → Create Database → Blob** → 이 프로젝트에 연결(`BLOB_READ_WRITE_TOKEN` 자동 추가)
  2. **Settings → Environment Variables**에 `ADMIN_PASSWORD` 추가(업로드할 때 입력할 비밀번호)
  3. **Deployments → 최신 배포 ⋯ → Redeploy**
- 저장소 파일로 넣을 수도 있음: `public/bg/`에 JPEG + `data/bg-cache.json` 항목 추가 후 커밋
- PWA 아이콘을 바꾸려면 `node scripts/make-icons.mjs`

## 인스타 자동 게시 — 로컬 시험 (docs/AUTOMATION.md)
Node 22.6+(타입 제거 실행), Python 3 + Pillow(`pip install pillow`) 필요.
```bash
# 1) 앱 띄우기(또는 CARTAVIVA_URL 에 배포 주소)
npm run build && PORT=3100 npm start &
export CARTAVIVA_URL=http://localhost:3100

# 2) 샘플 3문구 캐러셀을 대장에 임시로 넣기 (커밋하지 말 것)
cat > data/posts.json <<'JSON'
[{"id": "cv-test-a", "kind": "carousel", "lang": "es", "tag": "motivacion",
  "phrase_ids": ["001", "002", "003"], "style": "preset-sunset", "bg": "",
  "caption": "", "hashtags": "", "post_after": "2026-10-25 09:30", "status": "준비중", "url": ""}]
JSON

# 3) 문구 검사 → 렌더 → JPEG → Blob(토큰 없으면 dry-run)
export NODE_OPTIONS="--experimental-strip-types --no-warnings"
node scripts/ig/check-phrases.mjs
node scripts/ig/caption.mjs cv-test-a                              # 빈 caption·hashtags(5개) 채우기
node scripts/ig/render.mjs cv-test-a   # out/cv-test-a/01~03.png + meta.json
python3 tools/to_jpeg.py out/cv-test-a                             # 01~03.jpg (품질 92)
node scripts/ig/blob.mjs stage cv-test-a                           # BLOB_READ_WRITE_TOKEN 있으면 ig/cv-test-a/NN.jpg 공개 URL
python3 tools/ig_publish.py post cv-test-a --dry-run              # 보낼 캡션·AI 레이블 확인(토큰 불필요)
python3 tools/ig_publish.py check --dry-run
node scripts/ig/blob.mjs unstage cv-test-a

git checkout data/posts.json   # 임시 항목 되돌리기
```
- 실제 게시는 GitHub Actions(`ig-post.yml`)가 한다. 필요한 설정: Secrets `IG_ACCESS_TOKEN`·`IG_USER_ID`·`BLOB_READ_WRITE_TOKEN`,
  Variable `CARTAVIVA_URL`, Settings → Actions → Workflow permissions = Read and write
- 처음 연결 점검: `tools/ig_queue/check.json`(내용 `{}`)을 main에 푸시 → `tools/ig_queue/_log.md`에 계정명·쿼터가 찍히면 완료
- `out/`은 커밋하지 않는다(.gitignore)
- 스타일 프리셋 이름은 `src/lib/style.ts`의 `STYLE_PRESETS`

## 스페인어·영어·한국어 카드 (SPEC 5.9)
- 카드 만들기의 "영어 문구(보조)"·"한국어 문구(보조 2)"에 넣으면 스페인어 아래 작게 들어감. CSV는 같은 id로 `es`·`en`·`ko` 행을 두면 일괄 생성에서 한 장으로 합쳐짐

## 배경 보충 (SPEC 5.4.1, 5.10)
- **직접 찍은 사진**: 배경 관리에서 "직접 찍은 사진(AI 아님)"을 켜고 "새 칸"에 올리기 → 그 배경을 쓴 게시물은 AI 레이블 없음
- **Flow 실사풍·Higgsfield 무료 모델**: Google Flow 또는 Higgsfield 무료 모델(휴대폰 가능)에서 4:5 배경을 만들어 앱 **배경 관리 → 그룹의 "새 칸" → 올리기**. 글자·사람·워터마크·로고가 없는 이미지만. "새 칸"을 누르면 그 칸용 프롬프트가 복사됨
- 자동 생성(아래)은 결제 연결 전까지 주간 예약이 꺼져 있음

### 자동 생성 (결제 연결 시)
- GitHub Secrets에 `GEMINI_API_KEY`(Google AI Studio → Get API key) 추가. `BLOB_READ_WRITE_TOKEN`, Variable `CARTAVIVA_URL`은 게시와 같이 씀
- Actions → **BG generate** → Run workflow(dry_run 체크)로 계획 확인 → 체크 해제하고 실행하면 최대 8장 생성·검사·업로드
- 로컬: `export NODE_OPTIONS="--experimental-strip-types --no-warnings"; node scripts/bg/plan.mjs > /tmp/plan.json; python3 tools/bg_generate.py run /tmp/plan.json --dry-run`
- 키로 쓸 수 있는 모델 확인: `GEMINI_API_KEY=... python3 tools/bg_generate.py models` → 다르면 `tools/bg_config.json`의 `model`·`check_model` 수정

## 다음 작업
SPEC §6 프롬프트 1~5 완료. 남은 배경 프롬프트(music·love·calm)는 `/api/bg`의 `missing` 참고.
