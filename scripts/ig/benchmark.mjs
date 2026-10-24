#!/usr/bin/env node
// 인기 계정 벤치마크 (SPEC 5.12): Business Discovery로 공개 프로페셔널 계정의 최근 게시물 패턴을 모은다.
//   node --experimental-strip-types scripts/ig/benchmark.mjs
// 문구·이미지는 저장하지 않는다(캡션 앞 60자 발췌·링크만). 패턴 비교용.
// 계정 목록: Blob bench/accounts-*.json(앱에서 편집) → 없으면 data/benchmark/accounts.json
// 결과: data/benchmark/YYYY-Www.json·latest.json + Blob bench/report-*.json

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { head, put } from "@vercel/blob";
import { benchPathname, BENCH_MAX_ACCOUNTS, BENCH_USERNAME } from "../../src/lib/ig-status.ts";
import { ROOT } from "./lib.mjs";

const env = process.env;
const cfg = JSON.parse(readFileSync(path.join(ROOT, "tools/ig_config.json"), "utf8"));
const API = `https://graph.facebook.com/${cfg.api_version}`;
const DAYS = 30;
const OUT = path.join(ROOT, "data/benchmark");

const kst = (d = new Date()) => new Date(d.getTime() + 9 * 3600_000).toISOString().slice(0, 16).replace("T", " ");
// 멕시코시티는 2022년부터 서머타임 없음(UTC-6)
const mxHour = (iso) => (new Date(iso).getUTCHours() + 24 - 6) % 24;

/** ISO 주차 YYYY-Www (KST 기준): 그 주 목요일이 속한 해, 1월 1일부터 센 주 */
function isoWeek(d = new Date()) {
  const t = new Date(d.getTime() + 9 * 3600_000);
  t.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 6) % 7) + 3);
  const y = t.getUTCFullYear();
  const w = 1 + Math.floor((t - Date.UTC(y, 0, 1)) / 86400_000 / 7);
  return `${y}-W${String(w).padStart(2, "0")}`;
}

const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
const median = (xs) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const round = (x, n = 2) => (x == null ? null : Math.round(x * 10 ** n) / 10 ** n);

function format(m) {
  if (m.media_type === "CAROUSEL_ALBUM") return "carousel";
  if (m.media_type === "VIDEO") return m.media_product_type === "REELS" ? "reel" : "video";
  return "single";
}

async function accountsList() {
  if (env.BLOB_READ_WRITE_TOKEN) {
    try {
      const meta = await head(benchPathname(env.BLOB_READ_WRITE_TOKEN, "accounts"));
      const j = await (await fetch(`${meta.url}?t=${Date.now()}`)).json();
      if (Array.isArray(j.accounts)) return j.accounts;
    } catch {
      // 앱에서 아직 저장하지 않음 → 저장소 파일
    }
  }
  return JSON.parse(readFileSync(path.join(OUT, "accounts.json"), "utf8")).accounts ?? [];
}

async function discover(username) {
  const fields =
    `business_discovery.username(${username}){username,name,followers_count,media_count,` +
    `media.limit(30){caption,like_count,comments_count,media_type,media_product_type,timestamp,permalink}}`;
  const url = `${API}/${env.IG_USER_ID}?fields=${encodeURIComponent(fields)}&access_token=${encodeURIComponent(env.IG_ACCESS_TOKEN)}`;
  const j = await (await fetch(url, { signal: AbortSignal.timeout(30_000) })).json();
  if (j.error) throw new Error(j.error.error_user_msg || j.error.message || "조회 실패");
  return j.business_discovery;
}

function analyze(bd) {
  const since = Date.now() - DAYS * 86400_000;
  const all = bd.media?.data ?? [];
  const recent = all.filter((m) => Date.parse(m.timestamp) >= since);
  const posts = recent.length >= 3 ? recent : all;
  const followers = bd.followers_count ?? 0;
  const spanDays = posts.length > 1
    ? Math.max(1, (Date.parse(posts[0].timestamp) - Date.parse(posts.at(-1).timestamp)) / 86400_000)
    : DAYS;
  const likes = posts.map((m) => m.like_count).filter((x) => typeof x === "number");
  const eng = (m) => (followers ? ((m.like_count ?? 0) + (m.comments_count ?? 0)) / followers : null);
  const formats = {};
  const hours = {};
  const tags = {};
  for (const m of posts) {
    formats[format(m)] = (formats[format(m)] ?? 0) + 1;
    const h = mxHour(m.timestamp);
    hours[h] = (hours[h] ?? 0) + 1;
    for (const t of (m.caption ?? "").toLowerCase().match(/#[\p{L}\p{N}_]+/gu) ?? []) tags[t] = (tags[t] ?? 0) + 1;
  }
  const top = [...posts]
    .sort((a, b) => (b.like_count ?? 0) + (b.comments_count ?? 0) - ((a.like_count ?? 0) + (a.comments_count ?? 0)))
    .slice(0, 3)
    .map((m) => ({
      permalink: m.permalink,
      format: format(m),
      // 패턴 파악용 짧은 발췌만(문구를 옮겨 쓰지 않는다)
      excerpt: (m.caption ?? "").replace(/\s+/g, " ").slice(0, 60),
      likes: m.like_count ?? null,
      comments: m.comments_count ?? 0,
    }));
  return {
    analyzed: {
      name: bd.name,
      followers,
      sampled: posts.length,
      postsPerWeek: round((posts.length / spanDays) * 7, 1),
      avgLikes: likes.length ? Math.round(mean(likes)) : null,
      avgComments: Math.round(mean(posts.map((m) => m.comments_count ?? 0)) ?? 0),
      engagement: round(mean(posts.map(eng).filter((x) => x != null)), 4),
      formats,
      avgCaptionLen: Math.round(mean(posts.map((m) => (m.caption ?? "").length)) ?? 0),
      avgHashtags: round(mean(posts.map((m) => ((m.caption ?? "").match(/#[\p{L}\p{N}_]+/gu) ?? []).length)), 1),
      topHashtags: Object.entries(tags).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([t]) => t),
      hoursMx: hours,
      top,
    },
    rows: posts.map((m) => ({ format: format(m), hour: mxHour(m.timestamp), eng: eng(m) })),
  };
}

function summarize(results) {
  const rows = results.flatMap((r) => r.rows ?? []);
  const ok = results.filter((r) => r.analyzed);
  if (!rows.length) return null;
  const formatShare = {};
  const byFormat = {};
  const byHour = {};
  for (const r of rows) {
    formatShare[r.format] = (formatShare[r.format] ?? 0) + 1;
    if (r.eng != null) {
      (byFormat[r.format] ??= []).push(r.eng);
      (byHour[r.hour] ??= []).push(r.eng);
    }
  }
  for (const k of Object.keys(formatShare)) formatShare[k] = round(formatShare[k] / rows.length, 3);
  return {
    accounts: ok.length,
    formatShare,
    engagementByFormat: Object.fromEntries(Object.entries(byFormat).map(([k, v]) => [k, round(mean(v), 4)])),
    bestHoursMx: Object.entries(byHour)
      .filter(([, v]) => v.length >= 2)
      .map(([h, v]) => ({ hour: Number(h), engagement: round(mean(v), 4), posts: v.length }))
      .sort((a, b) => b.engagement - a.engagement)
      .slice(0, 5),
    medianHashtags: median(ok.map((r) => r.analyzed.avgHashtags).filter((x) => x != null)),
    medianCaptionLen: median(ok.map((r) => r.analyzed.avgCaptionLen)),
  };
}

const accounts = (await accountsList())
  .map((a) => String(a).trim().replace(/^@/, "").toLowerCase())
  .filter((a) => BENCH_USERNAME.test(a))
  .slice(0, BENCH_MAX_ACCOUNTS);

const results = [];
for (const username of accounts) {
  if (!env.IG_ACCESS_TOKEN || !env.IG_USER_ID) {
    results.push({ username, error: "인스타 토큰 없음(IG_ACCESS_TOKEN·IG_USER_ID)" });
    continue;
  }
  try {
    const r = analyze(await discover(username));
    results.push({ username, ...r });
    console.log(`  @${username}: 팔로워 ${r.analyzed.followers} · ${r.analyzed.sampled}개 · 반응률 ${r.analyzed.engagement}`);
  } catch (err) {
    results.push({ username, error: String(err.message ?? err) });
    console.log(`  @${username}: 실패 — ${err.message ?? err}`);
  }
}

const report = {
  updatedAt: kst(),
  week: isoWeek(),
  accounts: results.map((r) => (r.analyzed ? { username: r.username, ...r.analyzed } : { username: r.username, error: r.error })),
  summary: summarize(results),
};

mkdirSync(OUT, { recursive: true });
const body = JSON.stringify(report, null, 1) + "\n";
writeFileSync(path.join(OUT, `${report.week}.json`), body);
writeFileSync(path.join(OUT, "latest.json"), body);
if (env.BLOB_READ_WRITE_TOKEN) {
  await put(benchPathname(env.BLOB_READ_WRITE_TOKEN, "report"), JSON.stringify(report), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 60,
  });
}
console.log(`벤치마크 ${report.week} · 계정 ${accounts.length}개 (성공 ${report.summary?.accounts ?? 0})`);
