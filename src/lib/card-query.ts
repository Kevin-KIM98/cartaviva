// /api/card 쿼리 규칙. 브라우저 배치(batch.ts)와 서버 렌더(scripts/ig/render.mjs)가 같이 쓴다.
// scripts/ig가 Node 타입 제거 실행으로 읽으므로 상대 경로 + .ts 확장자만 import.

import type { Lang } from "./i18n.ts";
import { DEFAULT_STYLE, setStyleParams, type CardStyle } from "./style.ts";

export type CardInput = {
  text: string;
  /** 보조 문구(영어 등, SPEC 5.9) */
  sub?: string;
  /** 보조 문구 2(한국어 등) */
  sub2?: string;
  /** 캐러셀 위치(1부터)·전체 장수 (SPEC 5.14) */
  page?: number;
  total?: number;
  author?: string;
  lang: Lang;
  tag?: string;
  /** "auto"(생략) | "gradient" | 배경 id */
  bg?: string;
  /** 자동 선택 기준(기본 = 문구). 캐러셀은 게시물 id */
  bgKey?: string;
  /** 자동 선택에서 피할 배경 id */
  bgAvoid?: readonly string[];
};

export function cardQuery(
  { text, sub, sub2, page, total, author, lang, tag, bg, bgKey, bgAvoid }: CardInput,
  style: CardStyle = DEFAULT_STYLE,
  bgVersion = "",
): URLSearchParams {
  const q = new URLSearchParams({ text, lang });
  if (sub) q.set("sub", sub);
  if (sub2) q.set("sub2", sub2);
  if (page && total && total > 1) {
    q.set("page", String(page));
    q.set("total", String(total));
  }
  if (author) q.set("author", author);
  if (tag) q.set("tag", tag);
  setStyleParams(q, style);
  if (bg && bg !== "auto") q.set("bg", bg);
  if (bgKey) q.set("bgKey", bgKey);
  if (bgAvoid?.length) q.set("bgAvoid", bgAvoid.join(","));
  // 배경 목록이 바뀌면 다른 URL → CDN에 캐시된 이전 카드를 받지 않는다 (SPEC 5.4)
  if (bgVersion) q.set("bgv", bgVersion);
  return q;
}

/** base = "" 이면 같은 출처 상대 경로 */
export function cardUrl(
  input: CardInput,
  style: CardStyle = DEFAULT_STYLE,
  bgVersion = "",
  base = "",
): string {
  return `${base.replace(/\/$/, "")}/api/card?${cardQuery(input, style, bgVersion).toString()}`;
}
