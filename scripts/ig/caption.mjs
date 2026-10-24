#!/usr/bin/env node
// 발행 대장 caption·hashtags 가 비어 있으면 첫 장 문구로 채운다 (AUTOMATION.md 작업 2)
//   node --experimental-strip-types scripts/ig/caption.mjs <post-id> [--force]
// 본문 = captionBody()(문구·CTA·AI 라벨), 해시태그 = hashtags(p, { maxTags: 5 })

import { API_MAX_TAGS, captionBody, hashtags } from "../../src/lib/caption.ts";
import { normalizeLang } from "../../src/lib/i18n.ts";
import { findPost, readPhraseRows, readPosts, writePosts } from "./lib.mjs";

const [id] = process.argv.slice(2);
const force = process.argv.includes("--force");
if (!id) {
  console.error("사용법: caption.mjs <post-id> [--force]");
  process.exit(2);
}
const posts = readPosts();
const post = findPost(posts, id);
const first = readPhraseRows().find((p) => p.id === post.phrase_ids?.[0]);
if (!first) {
  console.error(`첫 장 문구 '${post.phrase_ids?.[0]}' 가 data/phrases.csv 에 없음`);
  process.exit(1);
}
const phrase = { ...first, lang: normalizeLang(post.lang || first.lang), tag: post.tag || first.tag };
if (force || !post.caption) post.caption = captionBody(phrase);
if (force || !post.hashtags) post.hashtags = hashtags(phrase, { maxTags: API_MAX_TAGS }).join(" ");
writePosts(posts);
console.log(`${post.caption}\n\n${post.hashtags}`);
