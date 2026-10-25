#!/usr/bin/env node
// 배경 받은편지함 (SPEC 5.4.1): bg-inbox/<id>.jpg → Vercel Blob bg/<id>-<랜덤>.jpg (사진은 <id>~photo.jpg → bg/<id>~photo-<랜덤>.jpg)
// 앱 "새 칸" 업로드와 같은 규칙(id당 1개, 새 파일이 올라간 뒤 이전 파일 삭제) → 앱이 그대로 읽는다.
// 올린 파일은 bg-inbox 에서 지운다. 1080×1350 JPEG·2MB 이하만.
//   node scripts/bg/inbox.mjs [--dry-run]

import { readdirSync, readFileSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { del, list, put } from "@vercel/blob";
import { groupOfId } from "../../src/lib/bg-prompts.ts";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const DIR = path.join(ROOT, "bg-inbox");
const MAX_BYTES = 2 * 1024 * 1024;
const NAME_RE = /^([a-z]+-\d+)(~photo)?\.jpg$/;
const dry = !process.env.BLOB_READ_WRITE_TOKEN || process.argv.includes("--dry-run");

/** JPEG SOF 마커에서 가로·세로 */
function jpegSize(buf) {
  for (let i = 2; i + 9 < buf.length; ) {
    if (buf[i] !== 0xff) return null;
    const m = buf[i + 1];
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) {
      return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    }
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return null;
}

let files = [];
try {
  files = readdirSync(DIR).filter((f) => f.endsWith(".jpg"));
} catch {
  // 폴더 없음 = 올릴 것 없음
}
let n = 0;
let bad = 0;
for (const f of files) {
  const m = f.match(NAME_RE);
  const jpeg = readFileSync(path.join(DIR, f));
  const size = jpegSize(jpeg);
  const why = !m || !groupOfId(m[1]) ? "이름은 <그룹>-<번호>.jpg 또는 <그룹>-<번호>~photo.jpg"
    : jpeg.length > MAX_BYTES ? `${jpeg.length} bytes > 2MB`
    : !size || size.w !== 1080 || size.h !== 1350 ? `크기 ${size ? `${size.w}×${size.h}` : "?"} ≠ 1080×1350`
    : "";
  if (why) {
    console.log(`  ! ${f}: ${why}`);
    bad++;
    continue;
  }
  const [, id, photo] = m;
  if (dry) {
    console.log(`dry-run: ${f} → bg/${id}${photo ?? ""}-….jpg`);
    continue;
  }
  const blob = await put(`bg/${id}${photo ?? ""}.jpg`, jpeg, { access: "public", contentType: "image/jpeg", addRandomSuffix: true });
  // bg/{id}-… 와 bg/{id}~photo-… 둘 다 (bg/calm-1 접두어는 calm-10 도 잡으므로 정확히 확인)
  const stale = (await list({ prefix: `bg/${id}` })).blobs
    .filter((b) => b.pathname.match(/^bg\/([a-z]+-\d+)(~photo)?-[^/]+\.jpg$/)?.[1] === id)
    .map((b) => b.url)
    .filter((u) => u !== blob.url);
  if (stale.length) await del(stale);
  rmSync(path.join(DIR, f));
  n++;
  console.log(`  ${id}${photo ? " (사진)" : ""} → ${blob.url}`);
}
console.log(`받은편지함 업로드 ${n}장${dry ? " (dry-run)" : ""}${bad ? ` · 형식 오류 ${bad}장` : ""}`);
process.exit(bad ? 1 : 0);
