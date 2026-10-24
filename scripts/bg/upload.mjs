#!/usr/bin/env node
// 자동 생성 배경 업로드 (SPEC 5.4.1): out/bg/<id>.jpg → Vercel Blob bg/<id>-<랜덤>.jpg
// 앱의 "배경 관리" 업로드와 같은 규칙(id당 1개, 새 파일이 올라간 뒤 이전 파일 삭제) → 앱이 그대로 읽는다.
//   node scripts/bg/upload.mjs [--dry-run]     data/bg-auto.json 의 status=ok 칸만, 끝나면 uploaded

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { del, list, put } from "@vercel/blob";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const LOG = path.join(ROOT, "data/bg-auto.json");
const MAX_BYTES = 2 * 1024 * 1024;
const dry = !process.env.BLOB_READ_WRITE_TOKEN || process.argv.includes("--dry-run");

const log = JSON.parse(readFileSync(LOG, "utf8"));
let n = 0;
for (const [id, slot] of Object.entries(log.slots)) {
  const file = path.join(ROOT, "out/bg", `${id}.jpg`);
  if (slot.status !== "ok" || !existsSync(file)) continue;
  const jpeg = readFileSync(file);
  if (jpeg.length > MAX_BYTES) {
    slot.status = "error";
    slot.reason = `${jpeg.length} bytes > 2MB`;
    continue;
  }
  if (dry) {
    console.log(`dry-run: bg/${id}.jpg 업로드 생략`);
    continue;
  }
  const blob = await put(`bg/${id}.jpg`, jpeg, { access: "public", contentType: "image/jpeg", addRandomSuffix: true });
  const stale = (await list({ prefix: `bg/${id}-` })).blobs.map((b) => b.url).filter((u) => u !== blob.url);
  if (stale.length) await del(stale);
  slot.status = "uploaded";
  slot.url = blob.url;
  n++;
  console.log(`  ${id} → ${blob.url}`);
}
if (!dry) writeFileSync(LOG, JSON.stringify(log, null, 1) + "\n");
console.log(`업로드 ${n}장${dry ? " (dry-run)" : ""}`);
