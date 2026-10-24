#!/usr/bin/env node
// 서버 카드 렌더 (AUTOMATION.md 작업 1): 발행 대장 항목 하나 → 배포된 /api/card → out/<id>/NN.png
//   CARTAVIVA_URL=https://... node --experimental-strip-types scripts/ig/render.mjs <post-id>
// 쿼리 규칙은 앱과 같은 src/lib/card-query.ts. 새 렌더 엔진 없음.
// 결과: out/<id>/01.png … + meta.json {bg, ai_generated, cards}
// 실패: 카드마다 1번 재시도, 그래도 실패하면 tools/ig_queue/<id>.error.txt 에 사유 + exit 1

import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { cardUrl } from "../../src/lib/card-query.ts";
import { normalizeLang } from "../../src/lib/i18n.ts";
import { autoPresetKey, STYLE_PRESETS, stylePreset } from "../../src/lib/style.ts";
import { cardPhrase, findPost, readPhraseRows, readPosts, ROOT } from "./lib.mjs";

export const BG_HEADER = "x-cartaviva-bg";
export const BG_AI_HEADER = "x-cartaviva-bg-ai";
const CARD_W = 1080;
const CARD_H = 1350;

function fail(id, msg) {
  const dir = path.join(ROOT, "tools/ig_queue");
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, `${id}.error.txt`), `render 실패 ${new Date().toISOString()}\n${msg}\n`);
  console.error(`render 실패: ${msg}`);
  process.exit(1);
}

/** PNG IHDR에서 크기 */
function pngSize(buf) {
  if (buf.length < 24 || buf.readUInt32BE(0) !== 0x89504e47) return null;
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
}

/** 직전 3개 게시물이 쓴 배경 id (같은 배경 연속 게시 금지, 작업 5) */
export function recentBackgrounds(posts, id, n = 3) {
  const me = posts.find((p) => p.id === id);
  return posts
    .filter((p) => p.id !== id && (p.bg_used || p.bg) && (!me?.post_after || (p.post_after ?? "") <= me.post_after))
    .sort((a, b) => (b.post_after ?? "").localeCompare(a.post_after ?? ""))
    .slice(0, n)
    .map((p) => p.bg_used || p.bg)
    .filter((b) => b && b !== "gradient");
}

/** 대장 항목 → 카드 요청 목록. 규칙 위반은 throw */
export function planCards(post, phrases, base, bgVersion = "", avoid = []) {
  const ids = post.phrase_ids ?? [];
  if (post.kind === "single" && ids.length !== 1) throw new Error(`single 은 카드 1장 (지금 ${ids.length})`);
  if (post.kind === "carousel" && (ids.length < 2 || ids.length > 10)) throw new Error(`carousel 은 2~10장 (지금 ${ids.length})`);
  if (!["single", "carousel"].includes(post.kind)) throw new Error(`kind 는 single | carousel (지금 ${post.kind})`);
  if (post.style && post.style !== "auto" && !(post.style in STYLE_PRESETS)) throw new Error(`모르는 style: ${post.style}`);
  if (post.collab) throw new Error("콜라보 게시는 지원하지 않음(작업 5)");
  // style 비었거나 "auto" → 첫 장 문구·태그로 자동 추천(캐러셀 전 장 같은 스타일, SPEC 5.17)
  let style;
  if (post.style && post.style !== "auto") style = stylePreset(post.style);
  else {
    const first = cardPhrase(phrases, post, ids[0]);
    style = stylePreset(autoPresetKey(first?.text ?? "", post.tag ?? "", first?.sub ?? ""));
  }
  return ids.map((pid, i) => {
    const p = cardPhrase(phrases, post, pid);
    if (!p) throw new Error(`data/phrases.csv 에 문구 id '${pid}' 가 없음`);
    // 캐러셀은 같은 태그·같은 배경으로 통일: 태그는 게시물 것, 자동 선택 기준은 게시물 id
    return cardUrl(
      {
        text: p.text,
        sub: p.sub,
        sub2: p.sub2,
        // 캐러셀 쪽수·첫 장 "Desliza »"·마지막 장 저장 안내 (SPEC 5.14)
        page: ids.length > 1 ? i + 1 : undefined,
        total: ids.length > 1 ? ids.length : undefined,
        author: p.author,
        lang: normalizeLang(post.lang || p.lang),
        tag: post.tag || p.tag,
        bg: post.bg || "auto",
        bgKey: post.id,
        bgAvoid: avoid,
      },
      style,
      bgVersion,
      base,
    );
  });
}

async function fetchCard(url) {
  for (let attempt = 0; ; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(60_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      const size = pngSize(buf);
      if (!size || size.w !== CARD_W || size.h !== CARD_H) throw new Error(`PNG ${CARD_W}×${CARD_H} 아님`);
      return { buf, bg: res.headers.get(BG_HEADER) || "", ai: res.headers.get(BG_AI_HEADER) === "1" };
    } catch (err) {
      if (attempt >= 1) throw err;
    }
  }
}

async function main() {
  const id = process.argv[2];
  const base = (process.env.CARTAVIVA_URL || "").replace(/\/$/, "");
  if (!id) throw new Error("사용법: render.mjs <post-id>");
  if (!/^https?:\/\//.test(base)) fail(id, "CARTAVIVA_URL(배포된 앱 주소)이 없습니다");

  const posts = readPosts();
  const post = findPost(posts, id);
  let bgVersion = "";
  try {
    const info = await (await fetch(`${base}/api/bg`, { signal: AbortSignal.timeout(20_000) })).json();
    bgVersion = info.version ?? "";
  } catch {
    // 목록을 못 받아도 카드는 그려진다(서버가 배경을 고른다)
  }

  let urls;
  try {
    urls = planCards(post, readPhraseRows(), base, bgVersion, recentBackgrounds(posts, id));
  } catch (err) {
    fail(id, err.message);
  }

  const dir = path.join(ROOT, "out", id);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const used = new Set();
  let ai = false;
  for (const [i, url] of urls.entries()) {
    const name = `${String(i + 1).padStart(2, "0")}.png`;
    try {
      const card = await fetchCard(url);
      writeFileSync(path.join(dir, name), card.buf);
      used.add(card.bg || "unknown");
      ai ||= card.ai;
      console.log(`  ${name} ← 배경 ${card.bg || "?"}${card.ai ? "" : " (AI 아님)"}`);
    } catch (err) {
      fail(id, `카드 ${i + 1}/${urls.length}: ${err.message}\n${url}`);
    }
  }
  // 배경 한 가지면 그 id, 섞였으면 첫 번째. AI 레이블은 AI 배경을 하나라도 썼을 때만
  // (그라데이션·직접 찍은 사진만이면 false, SPEC 5.10)
  const bgs = [...used];
  const meta = {
    cards: urls.length,
    bg: bgs.find((b) => b !== "gradient") ?? "gradient",
    ai_generated: ai,
  };
  writeFileSync(path.join(dir, "meta.json"), JSON.stringify(meta, null, 1) + "\n");
  console.log(`out/${id}/ 카드 ${urls.length}장 · 배경 ${meta.bg} · AI ${meta.ai_generated}`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
