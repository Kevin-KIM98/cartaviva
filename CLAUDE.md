# CARTAVIVA 작업 규칙

- 스펙: docs/SPEC.md 가 단일 진실. 모호하면 스펙을 먼저 고친 뒤 코드.
- Higgsfield 호출은 무료 생성만(use_free_gens=true, max_credits=0). 크레딧 사용 금지.
- 이미지/영상 생성은 항목당 1개. 변형 2개 생성 금지. 재생성은 영주 지시 후에만.
  예외: 배경 자동 생성(아래)은 검사 탈락 칸을 다음 주 실행에서 `max_attempts`(2)회까지만 자동 재시도.
- 카드 렌더링은 Next.js 내장 `next/og`(ImageResponse) 사용.
- 네이티브 바이너리 의존성 금지(모바일/Codespaces 빌드 호환). 앱 빌드에만 적용 — `scripts/ig/`·`tools/`·GitHub Actions(Pillow 등)는 예외.
- 모든 작업 끝에 `npm run build` 통과 + 변경 요약 3줄.
- 커밋 메시지: feat/fix/chore: 한국어 한 줄.

## 인스타 자동 게시 (docs/AUTOMATION.md)
- 게시는 24시간 2건 이하. 게시 스크립트 한도를 풀지 않는다.
- 문구는 자체 작성만(실존 작가 명언·노래 가사·다른 계정 문구 금지). `scripts/ig/check-phrases.mjs` 통과 필수.
- 문구는 자동 생성만(주간 보충 25세트·매일 기획, SPEC 5.19). 매일 기획은 문구 은행(미사용·대장에 없음)을 먼저 쓴다. 앱은 고르기만 한다.
- 카드·캡션은 스페인어 + 영어 + 한국어(SPEC 5.9). 스페인어 행마다 같은 id의 영어·한국어 번역 행(lang `en`·`ko`)을 함께 만든다.
- 배경은 직접 찍은 사진, Flow 실사풍, 또는 Higgsfield 무료 모델로 영주가 직접 만든 이미지(SPEC 5.10). 스톡·외부 사진 금지.
- 인기 계정 벤치마크(SPEC 5.12)는 패턴만 참고. 다른 계정의 문구·이미지를 인용·각색해 쓰지 않는다.
- 콜라보 게시 금지(대장에 collab 필드를 만들지 않는다). 협찬은 `sponsored: true`.
- 토큰·비밀값은 GitHub Secrets(또는 .gitignore된 tools/.ig_env)에만. 채팅·커밋 금지.
- Claude 예약 작업(기획·분석)은 배경 이미지를 생성하지 않는다.

## 배경 자동 생성 (SPEC 5.4.1)
- Gemini API(`GEMINI_API_KEY`, GitHub Secrets)로 GitHub Actions `bg-generate.yml`만 생성한다. 한 번에 `per_run_max`(8)장 이하.
- 지금은 주간 예약 중지(무료 사용량 없음). 배경 보충은 영주가 Google Flow 또는 Higgsfield 무료 모델(휴대폰 가능)로 직접 만들어 앱 "새 칸"에 올린다. 예약 재개는 영주가 결제를 연결한 뒤 지시할 때만.
- 칸당 1장(sampleCount 1). 글자·사람·워터마크·로고 검사를 통과한 것만 Blob에 올린다.
- 생성 칸은 그룹별 6번부터(1~5번 고정 칸은 수동). 그룹당 `per_group_target`(12)장을 넘겨 만들지 않는다.
- Google Flow 등 웹 화면 자동 조작(브라우저 자동화)으로 이미지를 만들지 않는다.
- 설정 변경(모델·장수·목표)은 tools/bg_config.json 에서, 영주 지시 후.
