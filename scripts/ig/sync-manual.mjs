#!/usr/bin/env node
// 앱 "직접 올림" 표시 → data/phrases.csv status=used (SPEC 5.19)
//   node --experimental-strip-types scripts/ig/sync-manual.mjs   바뀐 행 수 출력(0이면 그대로)
// 매일 기획이 이미 직접 올린 문구를 다시 고르지 않게 한다. BLOB_READ_WRITE_TOKEN 이 없으면 아무것도 안 함.

import { head } from "@vercel/blob";
import { manualUsedPathname } from "../../src/lib/ig-status.ts";
import { readPhraseRows, writePhraseRows } from "./lib.mjs";

const token = process.env.BLOB_READ_WRITE_TOKEN;
let ids = [];
if (token) {
  try {
    const meta = await head(manualUsedPathname(token));
    ids = ((await (await fetch(`${meta.url}?t=${Date.now()}`)).json()).items ?? []).map((m) => m.id);
  } catch {
    // 표시한 문구가 아직 없음
  }
}
const marked = new Set(ids);
const rows = readPhraseRows();
let changed = 0;
for (const r of rows) {
  if (marked.has(r.id) && r.status !== "used") {
    r.status = "used";
    changed++;
  }
}
if (changed) writePhraseRows(rows);
console.log(`직접 올림 반영 ${changed}행 (표시 ${marked.size}개)`);
