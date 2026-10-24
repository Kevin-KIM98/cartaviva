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

/**
 * 같은 id의 main 언어 행과 sub 언어 행을 한 장으로 합친다 (SPEC 5.9, 기본 ES+EN).
 * 짝이 된 sub 행은 빠지고, 짝 없는 행은 그대로 남는다.
 */
export function pairBilingual(phrases: Phrase[], main: Lang = "es", subLang: Lang = "en"): Phrase[] {
  const subs = new Map(phrases.filter((p) => p.lang === subLang).map((p) => [p.id, p]));
  const mains = new Set(phrases.filter((p) => p.lang === main && subs.has(p.id)).map((p) => p.id));
  return phrases
    .filter((p) => !(p.lang === subLang && mains.has(p.id)))
    .map((p) => (p.lang === main && subs.has(p.id) ? { ...p, sub: subs.get(p.id)!.text, subLang } : p));
}
