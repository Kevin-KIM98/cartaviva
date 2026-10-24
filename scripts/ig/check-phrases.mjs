#!/usr/bin/env node
// 문구 중복 차단 (AUTOMATION.md 작업 2)
//   node --experimental-strip-types scripts/ig/check-phrases.mjs            data/phrases.csv 전체 검사
//   ... check-phrases.mjs --write                                            빈 hash·status·created 채우고 저장
//   ... check-phrases.mjs --text "새 문구" [--text "..."] [--lang en]        CSV에 넣기 전 후보 문구 검사(기본 es)
// 실패(exit 1): 해시가 같은 문구 / 120자 초과 / hash 칸이 문구와 다름
// 경고: 핵심 단어 3개 이상이 최근 60일 문구와 겹침 → 다시 쓰기 권장

import { normalizePhrase, phraseHash, sharedKeywords } from "../../src/lib/phrase-hash.ts";
import { daysBetween, readPhraseRows, todayKst, writePhraseRows } from "./lib.mjs";

const MAX_LEN = 120;
const OVERLAP_WARN = 3;
const RECENT_DAYS = 60;

const args = process.argv.slice(2);
const write = args.includes("--write");
const candidates = args.flatMap((a, i) => (a === "--text" && args[i + 1] ? [args[i + 1]] : []));
// 후보 문구 언어(기본 es). 중복·겹침은 같은 언어끼리만 본다
const langArg = args.includes("--lang") ? args[args.indexOf("--lang") + 1] ?? "es" : "es";

const today = todayKst();
const rows = readPhraseRows();
const errors = [];
const warnings = [];

for (const r of rows) {
  const h = phraseHash(r.text);
  if (!r.hash) {
    if (write) r.hash = h;
  } else if (r.hash !== h) {
    errors.push(`[${r.id}] hash 칸이 문구와 다름 (${r.hash.slice(0, 8)} ≠ ${h.slice(0, 8)}) — 문구를 고쳤다면 hash 칸을 비우고 --write`);
  }
  if (write && !r.status) r.status = "new";
  if (write && !r.created) r.created = today;
  if ([...r.text].length > MAX_LEN) errors.push(`[${r.id}] ${[...r.text].length}자 — 카드 한 장 ${MAX_LEN}자 이하`);
}

// 검사 대상: 후보 문구(--text) 또는 CSV의 모든 행
const subjects = candidates.length
  ? candidates.map((text, i) => ({ id: `후보${i + 1}`, lang: langArg, text, created: today, candidate: true }))
  : rows;

const seenIds = new Set();
// 같은 id는 언어별로 한 행씩(es·en 짝, SPEC 5.9)
for (const r of candidates.length ? [] : rows) {
  const key = `${r.id}|${r.lang}`;
  if (seenIds.has(key)) errors.push(`[${r.id}] ${r.lang} 행 중복`);
  seenIds.add(key);
}

for (const s of subjects) {
  if (!normalizePhrase(s.text)) {
    errors.push(`[${s.id}] 빈 문구`);
    continue;
  }
  if (s.candidate && [...s.text].length > MAX_LEN) errors.push(`[${s.id}] ${[...s.text].length}자 — ${MAX_LEN}자 이하`);
  // CSV 행끼리는 앞쪽 행과만 비교(같은 쌍을 두 번 보고하지 않도록)
  const before = s.candidate ? rows : rows.slice(0, rows.indexOf(s));
  const others = before.filter((r) => (r.lang || "es") === (s.lang || "es"));
  const h = phraseHash(s.text);
  const same = others.filter((r) => phraseHash(r.text) === h);
  if (same.length) {
    errors.push(`[${s.id}] 이미 있는 문구 (해시 같음: ${same.map((r) => r.id).join(", ")}) — "${s.text}"`);
  }
  for (const r of others) {
    if (same.includes(r) || daysBetween(r.created || today, s.created || today) > RECENT_DAYS) continue;
    const shared = sharedKeywords(s.text, r.text);
    if (shared.length >= OVERLAP_WARN) {
      warnings.push(`[${s.id}] [${r.id}]와 핵심 단어 ${shared.length}개 겹침 (${shared.join(", ")}) — 다시 쓰기 권장`);
    }
  }
}

for (const w of warnings) console.warn(`경고 ${w}`);
for (const e of errors) console.error(`실패 ${e}`);

if (write && !errors.length) {
  writePhraseRows(rows);
  console.log(`data/phrases.csv 저장 (${rows.length}행)`);
}
console.log(`${subjects.length}개 검사 · 실패 ${errors.length} · 경고 ${warnings.length}`);
process.exit(errors.length ? 1 : 0);
