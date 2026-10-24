// scripts/ig/*.mjs도 Node 타입 제거 실행으로 읽으므로 상대 경로 + .ts 확장자
import { normalizeLang, type Lang } from "./i18n.ts";

export type Phrase = {
  id: string;
  lang: Lang;
  text: string;
  author: string;
  tag: string;
  series: string;
  /** 보조 문구(같은 id의 다른 언어 행, SPEC 5.9) */
  sub?: string;
  subLang?: Lang;
  /** 보조 문구 2(한국어 등) */
  sub2?: string;
  sub2Lang?: Lang;
};

/** RFC 4180 CSV: 따옴표 안의 쉼표·줄바꿈, "" 이스케이프 지원 */
export function parseCsvRows(input: string): string[][] {
  const src = input.replace(/^﻿/, "");
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;

  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"') {
        if (src[i + 1] === '"') {
          field += '"';
          i++;
        } else quoted = false;
      } else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && src[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += ch;
  }
  if (field !== "" || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ""));
}

/** 헤더 행 기준으로 열을 찾는다. text가 빈 행은 건너뛴다. */
export function parsePhrases(input: string): Phrase[] {
  const [header, ...rows] = parseCsvRows(input);
  if (!header) return [];
  const col = (name: string) =>
    header.findIndex((h) => h.trim().toLowerCase() === name);
  const idx = {
    id: col("id"),
    lang: col("lang"),
    text: col("text"),
    author: col("author"),
    tag: col("tag"),
    series: col("series"),
  };
  const get = (r: string[], i: number) => (i >= 0 ? (r[i] ?? "").trim() : "");

  return rows
    .map((r, n) => ({
      id: get(r, idx.id) || String(n + 1).padStart(3, "0"),
      lang: normalizeLang(get(r, idx.lang)),
      text: get(r, idx.text),
      author: get(r, idx.author),
      tag: get(r, idx.tag),
      series: get(r, idx.series),
    }))
    .filter((p) => p.text !== "");
}

/** 보조 언어 기본값: 영어 → 한국어 (SPEC 5.9) */
export const SUB_LANGS: Lang[] = ["en", "ko"];

/**
 * 같은 id의 main 언어 행에 보조 언어 행(최대 2개)을 붙여 한 장으로 합친다 (SPEC 5.9, 기본 ES+EN+KO).
 * 붙은 보조 행은 빠지고, 짝 없는 행은 그대로 남는다.
 */
export function pairBilingual(phrases: Phrase[], main: Lang = "es", subLangs: Lang[] = SUB_LANGS): Phrase[] {
  const mainIds = new Set(phrases.filter((p) => p.lang === main).map((p) => p.id));
  const byLang = new Map(subLangs.map((l) => [l, new Map(phrases.filter((p) => p.lang === l).map((p) => [p.id, p]))]));
  return phrases
    .filter((p) => !(subLangs.includes(p.lang) && p.lang !== main && mainIds.has(p.id)))
    .map((p) => {
      if (p.lang !== main) return p;
      const found = subLangs.flatMap((l) => {
        const row = byLang.get(l)?.get(p.id);
        return row ? [{ text: row.text, lang: l }] : [];
      });
      return {
        ...p,
        sub: found[0]?.text,
        subLang: found[0]?.lang,
        sub2: found[1]?.text,
        sub2Lang: found[1]?.lang,
      };
    });
}
