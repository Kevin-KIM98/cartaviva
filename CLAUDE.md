# CARTAVIVA 작업 규칙

- 스펙: docs/SPEC.md 가 단일 진실. 모호하면 스펙을 먼저 고친 뒤 코드.
- Higgsfield 호출은 무료 생성만(use_free_gens=true, max_credits=0). 크레딧 사용 금지.
- 이미지/영상 생성은 항목당 1개. 변형 2개 생성 금지. 재생성은 영주 지시 후에만.
- 카드 렌더링은 Next.js 내장 `next/og`(ImageResponse) 사용.
- 네이티브 바이너리 의존성 금지(모바일/Codespaces 빌드 호환).
- 모든 작업 끝에 `npm run build` 통과 + 변경 요약 3줄.
- 커밋 메시지: feat/fix/chore: 한국어 한 줄.
