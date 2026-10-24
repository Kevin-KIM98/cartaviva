// 문구 중복 차단 (SPEC 5.6, AUTOMATION.md 작업 2). 서버·scripts/ig 전용(node:crypto).
// 정규화 = 소문자 → 악센트 제거 → 구두점·공백 제거, 그 결과의 SHA-1.

import { createHash } from "node:crypto";

/** 라틴 악센트만 떼고(é→e, ñ→n) 일본어 탁점 등은 NFC로 되돌려 유지 */
function stripAccents(s: string): string {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").normalize("NFC");
}

export function normalizePhrase(text: string): string {
  return stripAccents(text.toLowerCase()).replace(/[^\p{L}\p{N}]/gu, "");
}

export function phraseHash(text: string): string {
  return createHash("sha1").update(normalizePhrase(text)).digest("hex");
}

// 핵심 단어에서 뺄 기능어 (es·en). 정규화한 뒤의 형태
const STOPWORDS = new Set(
  (
    "para pero como cuando donde porque sobre entre desde hasta hacia sino aunque mientras " +
    "este esta estos estas ese esa esos esas aquel todo toda todos todas cada otro otra otros otras " +
    "mismo misma muy mas menos tambien tanto solo algo nada nunca siempre ahora aqui alli " +
    "tiene tienes tengo eres esta estas estoy sera seria hace haces hacer puede puedes " +
    "that this with from your have what when where which will just they them their there about"
  ).split(" "),
);

/** 핵심 단어: 정규화한 4글자 이상 단어(기능어 제외). CJK처럼 띄어쓰기가 없으면 덩어리 하나 */
export function keywords(text: string): Set<string> {
  const words = stripAccents(text.toLowerCase())
    .split(/[^\p{L}\p{N}]+/u)
    .filter((w) => w.length >= 4 && !STOPWORDS.has(w));
  return new Set(words);
}

export function sharedKeywords(a: string, b: string): string[] {
  const kb = keywords(b);
  return [...keywords(a)].filter((w) => kb.has(w));
}
