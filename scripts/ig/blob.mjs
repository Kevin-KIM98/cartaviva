#!/usr/bin/env node
// 게시용 공개 URL 준비 (AUTOMATION.md 작업 3): Vercel Blob ig/<id>/NN-<랜덤>.jpg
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

/** 인스타가 가져가기 전에 공개 URL이 실제 JPEG로 열리는지 확인(최대 5번, 3초 간격) */
async function assertPublic(url) {
  let last = "";
  for (let i = 0; i < 5; i++) {
    try {
      const res = await fetch(url, { method: "HEAD", cache: "no-store" });
      last = `${res.status} ${res.headers.get("content-type") ?? ""}`;
      if (res.ok && (res.headers.get("content-type") ?? "").startsWith("image/jpeg")) return;
    } catch (err) {
      last = err.message;
    }
    await new Promise((r) => setTimeout(r, 3000));
  }
  throw new Error(`공개 URL 확인 실패(${last}): ${url}`);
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
      // 실행마다 새 주소: 같은 경로를 지웠다 다시 올리면 CDN이 삭제 상태를 기억해 인스타가 못 가져온다(2026-10-30)
      addRandomSuffix: true,
      cacheControlMaxAge: 60,
    });
    await assertPublic(blob.url);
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
