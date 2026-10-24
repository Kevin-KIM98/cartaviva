// 문구 정규화 (SPEC 5.6·5.7). 브라우저(추천 문구 중복 표시)·서버·scripts 공용이라 import 없이 둔다.

/** 라틴 악센트만 떼고(é→e, ñ→n) 일본어 탁점 등은 NFC로 되돌려 유지 */
export function stripAccents(s: string): string {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC");
}

/** 소문자 → 악센트 제거 → 글자·숫자 외 제거. 해시 전 단계 */
export function normalizePhrase(text: string): string {
  return stripAccents(text.toLowerCase()).replace(/[^\p{L}\p{N}]/gu, "");
}
