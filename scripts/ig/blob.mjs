#!/usr/bin/env node
// 게시용 공개 URL 준비 (AUTOMATION.md 작업 3): Vercel Blob ig/<id>/NN.jpg
//   node scripts/ig/blob.mjs stage <id>     out/<id>/NN.jpg 업로드 → 공개 URL 목록(JSON) 출력 + out/<id>/urls.json
//   node scripts/ig/blob.mjs unstage <id>   ig/<id>/ 파일 삭제
// BLOB_READ_WRITE_TOKEN 이 없으면 dry-run(올리지 않고 할 일만 출력).

import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { del, list, put } from "@vercel/blob";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const dry = !process.env.BLOB_READ_WRITE_TOKEN || process.argv.includes("--dry-run");

function prefix(id) {
  if (!/^[\w-]+$/.test(id ?? "")) throw new Error(`잘못된 id: ${id}`);
  return `ig/${id}/`;
}

async function stage(id) {
  const dir = path.join(ROOT, "out", id);
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^\d\d\.jpg$/.test(f)).sort() : [];
  if (!files.length) throw new Error(`out/${id}/NN.jpg 없음 — render.mjs → to_jpeg.py 먼저`);
  const urls = [];
  for (const f of files) {
    const pathname = prefix(id) + f;
    if (dry) {
      urls.push(`dry-run://${pathname}`);
      continue;
    }
    const blob = await put(pathname, readFileSync(path.join(dir, f)), {
      access: "public",
      contentType: "image/jpeg",
      addRandomSuffix: false,
      allowOverwrite: true,
      cacheControlMaxAge: 60,
    });
    urls.push(blob.url);
  }
  writeFileSync(path.join(dir, "urls.json"), JSON.stringify(urls, null, 1) + "\n");
  console.log(JSON.stringify(urls));
}

async function unstage(id) {
  if (dry) {
    console.log(`dry-run: ${prefix(id)} 삭제 생략`);
    return;
  }
  const urls = [];
  let cursor;
  do {
    const page = await list({ prefix: prefix(id), cursor });
    urls.push(...page.blobs.map((b) => b.url));
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  if (urls.length) await del(urls);
  console.log(`${prefix(id)} ${urls.length}개 삭제`);
}

const [cmd, id] = process.argv.slice(2);
const run = { stage, unstage }[cmd];
if (!run || !id) {
  console.error("사용법: blob.mjs stage|unstage <id> [--dry-run]");
  process.exit(2);
}
run(id).catch((err) => {
  console.error(`blob ${cmd} 실패: ${err.message}`);
  process.exit(1);
});
