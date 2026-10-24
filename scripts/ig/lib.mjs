// scripts/ig 공용: 문구 CSV·발행 대장 읽기/쓰기. 앱 코드(src/lib/*.ts)를 Node 타입 제거 실행으로 그대로 쓴다.
// 실행: node --experimental-strip-types scripts/ig/<script>.mjs (Node 22.6+)

import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseCsvRows } from "../../src/lib/csv.ts";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const PHRASES_CSV = path.join(ROOT, "data/phrases.csv");
export const POSTS_JSON = path.join(ROOT, "data/posts.json");

export const PHRASE_COLUMNS = ["id", "lang", "text", "author", "tag", "series", "hash", "status", "created"];

/** 헤더 기준 객체 배열. 없는 열은 "" */
export function readPhraseRows(file = PHRASES_CSV) {
  const [header = [], ...rows] = parseCsvRows(readFileSync(file, "utf8"));
  const cols = header.map((h) => h.trim().toLowerCase());
  return rows.map((r) => {
    const o = Object.fromEntries(PHRASE_COLUMNS.map((c) => [c, ""]));
    cols.forEach((c, i) => (o[c] = (r[i] ?? "").trim()));
    return o;
  });
}

function csvField(v) {
  const s = String(v ?? "");
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function writePhraseRows(rows, file = PHRASES_CSV) {
  const lines = [PHRASE_COLUMNS.join(","), ...rows.map((r) => PHRASE_COLUMNS.map((c) => csvField(r[c])).join(","))];
  writeFileSync(file, lines.join("\n") + "\n");
}

/** 문구 행 찾기: 같은 id가 언어별로 여러 행일 수 있다(SPEC 5.9). lang 행이 없으면 그 id의 첫 행 */
export function phraseRow(rows, id, lang) {
  return rows.find((r) => r.id === id && r.lang === lang) ?? (lang ? undefined : rows.find((r) => r.id === id));
}

/**
 * 게시물의 카드 한 장 문구: 본문(post.lang) + 보조 최대 2개(post.sub_langs, 기본 ["en", "ko"], SPEC 5.9).
 * 예전 항목의 sub_lang("en" 또는 "")도 읽는다.
 */
export function cardPhrase(rows, post, id) {
  const lang = post.lang || "es";
  const main = phraseRow(rows, id, lang) ?? phraseRow(rows, id);
  if (!main) return null;
  const langs = Array.isArray(post.sub_langs)
    ? post.sub_langs
    : post.sub_lang !== undefined
      ? [post.sub_lang].filter(Boolean)
      : ["en", "ko"];
  const subs = langs
    .filter((l) => l && l !== main.lang)
    .map((l) => [l, phraseRow(rows, id, l)])
    .filter(([, r]) => r)
    .slice(0, 2);
  return {
    ...main,
    sub: subs[0]?.[1].text,
    subLang: subs[0]?.[0],
    sub2: subs[1]?.[1].text,
    sub2Lang: subs[1]?.[0],
  };
}

export function readPosts(file = POSTS_JSON) {
  return JSON.parse(readFileSync(file, "utf8"));
}

export function writePosts(posts, file = POSTS_JSON) {
  writeFileSync(file, JSON.stringify(posts, null, 1) + "\n");
}

export function findPost(posts, id) {
  const p = posts.find((x) => x.id === id);
  if (!p) throw new Error(`발행 대장(data/posts.json)에 id '${id}' 가 없습니다`);
  return p;
}

/** YYYY-MM-DD (한국 시간) */
export function todayKst(d = new Date()) {
  return new Date(d.getTime() + 9 * 3600_000).toISOString().slice(0, 10);
}

export function daysBetween(a, b) {
  return Math.abs(Date.parse(a) - Date.parse(b)) / 86400_000;
}
