// 무료 범위 운영 정보 (SPEC 5.15·5.16). 브라우저·서버·scripts 공용이라 import 없이 둔다.

/** GitHub Actions 비공개 저장소 무료 분 (SPEC 5.15) */
export const ACTIONS_FREE_MINUTES = 2000;

/**
 * 서비스별 무료 운영 상태 (SPEC 5.15·5.16). 화면 "무료 사용량"에 그대로 보인다.
 * 측정할 수 있는 값(Actions 분, 인스타 24시간 사용량)은 상태 파일 usage에서 채운다.
 */
export const FREE_SERVICES = [
  { key: "instagram", name: "인스타그램 API", plan: "무료", note: "게시·지표·벤치마크 조회. 24시간 게시 2건 한도(자체 규칙)" },
  { key: "actions", name: "GitHub Actions", plan: "무료 월 2,000분", note: "게시 확인 하루 5번 · 지표 매일 · 벤치마크 매주" },
  { key: "vercel", name: "Vercel (앱·카드)", plan: "Hobby 무료", note: "앱 변경 커밋만 배포. 비상업 조건 — 수익 발생 전 Pro 검토" },
  { key: "blob", name: "Vercel Blob", plan: "Hobby 무료 한도", note: "배경·게시 임시 파일·현황 파일. 캐시로 호출 최소화" },
  { key: "gemini", name: "Gemini API", plan: "결제 없음", note: "배경 자동 생성 꺼짐. 초과 시 오류(요금 없음)" },
  { key: "higgsfield", name: "Higgsfield", plan: "무료 생성만", note: "자동화에 쓰지 않음. 크레딧 사용 금지" },
  { key: "claude", name: "Claude 예약 작업", plan: "요금제 사용량 안", note: "매일 기획 1번 · 매주 분석 1번" },
] as const;
