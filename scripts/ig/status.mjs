#!/usr/bin/env node
// 앱 "자동 게시 현황"용 상태 파일 (SPEC 5.8): 저장소 데이터 + Actions 실행 목록 + IG 계정 → Blob status/state-*.json
//   node --experimental-strip-types scripts/ig/status.mjs [--print]
// 비밀값은 넣지 않는다(등록 여부만). BLOB_READ_WRITE_TOKEN 이 없으면 출력만.

import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { put } from "@vercel/blob";
import { ACTIONS_FREE_MINUTES } from "../../src/lib/free-plan.ts";
import { statusPathname } from "../../src/lib/ig-status.ts";
import { readPhraseRows, readPosts, ROOT } from "./lib.mjs";

const env = process.env;
const cfg = JSON.parse(readFileSync(path.join(ROOT, "tools/ig_config.json"), "utf8"));
const Q = path.join(ROOT, cfg.queue_dir);
const DONE = cfg.done_status;

function kst(d = new Date()) {
  return new Date(d.getTime() + 9 * 3600_000).toISOString().slice(0, 16).replace("T", " ");
}

function readJson(rel, fallback) {
  const f = path.join(ROOT, rel);
  try {
    return existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : fallback;
  } catch {
    return fallback;
  }
}

/** 최근 Actions 실행 (GITHUB_TOKEN, actions: read) */
async function runs() {
  if (!env.GITHUB_TOKEN || !env.GITHUB_REPOSITORY) return [];
  try {
    const res = await fetch(`https://api.github.com/repos/${env.GITHUB_REPOSITORY}/actions/runs?per_page=12`, {
      headers: { authorization: `Bearer ${env.GITHUB_TOKEN}`, accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(15_000),
    });
    const j = await res.json();
    return (j.workflow_runs ?? []).map((r) => ({
      name: r.name,
      status: r.status,
      conclusion: r.conclusion,
      event: r.event,
      branch: r.head_branch,
      at: kst(new Date(r.run_started_at ?? r.created_at)),
      url: r.html_url,
    }));
  } catch {
    return [];
  }
}

/**
 * 이번 달 Actions 사용 분(추정, SPEC 5.16): 실행마다 (끝 - 시작)을 분 단위로 올림해 합친다.
 * 결제 API는 GITHUB_TOKEN으로 볼 수 없어 실행 시간으로 계산한다.
 */
async function actionsUsage() {
  if (!env.GITHUB_TOKEN || !env.GITHUB_REPOSITORY) return null;
  const month = kst().slice(0, 7);
  let minutes = 0;
  let count = 0;
  try {
    for (let page = 1; page <= 10; page++) {
      const res = await fetch(
        `https://api.github.com/repos/${env.GITHUB_REPOSITORY}/actions/runs?per_page=100&page=${page}&created=%3E%3D${month}-01`,
        { headers: { authorization: `Bearer ${env.GITHUB_TOKEN}`, accept: "application/vnd.github+json" }, signal: AbortSignal.timeout(15_000) },
      );
      const runs = (await res.json()).workflow_runs ?? [];
      for (const r of runs) {
        if (r.conclusion === "skipped") continue;
        const start = Date.parse(r.run_started_at ?? r.created_at);
        const end = r.status === "completed" ? Date.parse(r.updated_at) : Date.now();
        minutes += Math.max(1, Math.ceil((end - start) / 60_000));
        count++;
      }
      if (runs.length < 100) break;
    }
  } catch {
    return null;
  }
  return { month, minutes, runs: count, limit: ACTIONS_FREE_MINUTES };
}

/** IG 계정·24시간 사용량 (토큰 있을 때만, 호출 2번) */
async function account() {
  if (!env.IG_ACCESS_TOKEN || !env.IG_USER_ID) return null;
  const api = `https://graph.facebook.com/${cfg.api_version}`;
  const q = `access_token=${encodeURIComponent(env.IG_ACCESS_TOKEN)}`;
  try {
    const me = await (await fetch(`${api}/${env.IG_USER_ID}?fields=username,media_count&${q}`)).json();
    if (me.error) return { error: me.error.message ?? "계정 조회 실패" };
    const lim = await (await fetch(`${api}/${env.IG_USER_ID}/content_publishing_limit?fields=quota_usage&${q}`)).json();
    return { username: me.username, mediaCount: me.media_count ?? 0, quotaUsage: lim.data?.[0]?.quota_usage ?? null };
  } catch (err) {
    return { error: String(err.message ?? err) };
  }
}

function metrics() {
  const dir = path.join(ROOT, "data/metrics");
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^\d{4}-\d{2}\.json$/.test(f)).sort() : [];
  if (!files.length) return null;
  const doc = readJson(`data/metrics/${files.at(-1)}`, {});
  const rows = Object.values(doc.posts ?? {}).filter((r) => !r.sponsored);
  const avg = (k) => {
    const xs = rows.map((r) => r[k]).filter((x) => typeof x === "number");
    return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null;
  };
  const bonus = doc.bonus ?? {};
  return {
    month: doc.month ?? files.at(-1).slice(0, 7),
    updated: doc.updated ?? "",
    views: bonus.views ?? doc.account?.views_mtd ?? null,
    target: bonus.target ?? 0,
    progress: bonus.progress ?? null,
    bonusStatus: bonus.status ?? readJson("data/bonus.json", {}).status ?? "unknown",
    saveRate: avg("save_rate"),
    shareRate: avg("share_rate"),
    posts: rows.length,
  };
}

const posts = readPosts();
const now = Date.now();
const parse = (s) => Date.parse(`${(s ?? "").replace(" ", "T")}:00+09:00`);
const phraseRows = readPhraseRows();
// 같은 id의 첫 행(보통 es)만
const firstText = new Map();
for (const p of phraseRows) if (!firstText.has(p.id)) firstText.set(p.id, p.text);
const queueIds = existsSync(Q) ? readdirSync(Q).filter((f) => f.endsWith(".json") && f !== "check.json").map((f) => f.slice(0, -5)) : [];
const bgAuto = readJson("data/bg-auto.json", { slots: {} });
const logLines = existsSync(path.join(Q, "_log.md"))
  ? readFileSync(path.join(Q, "_log.md"), "utf8").split("\n").filter((l) => l.startsWith("- ") || l.startsWith("  "))
  : [];

const status = {
  updatedAt: kst(),
  source: {
    workflow: env.GITHUB_WORKFLOW ?? "local",
    url: env.GITHUB_RUN_ID ? `${env.GITHUB_SERVER_URL}/${env.GITHUB_REPOSITORY}/actions/runs/${env.GITHUB_RUN_ID}` : "",
  },
  setup: {
    igToken: Boolean(env.IG_ACCESS_TOKEN && env.IG_USER_ID),
    blob: Boolean(env.BLOB_READ_WRITE_TOKEN),
    gemini: Boolean(env.GEMINI_API_KEY),
    appUrl: env.CARTAVIVA_URL ?? "",
  },
  account: await account(),
  dailyLimit: cfg.daily_limit,
  published24h: posts.filter((p) => p.status === DONE && now - parse(p.published_at) < 86400_000).length,
  queue: queueIds
    .map((id) => {
      const p = posts.find((x) => x.id === id) ?? {};
      const err = path.join(Q, `${id}.error.txt`);
      return {
        id,
        postAfter: p.post_after ?? "",
        kind: p.kind ?? "",
        error: existsSync(err) ? readFileSync(err, "utf8").trim().split("\n").slice(-3).join(" / ") : null,
      };
    })
    .sort((a, b) => a.postAfter.localeCompare(b.postAfter)),
  posts: [...posts]
    .sort((a, b) => (b.post_after ?? "").localeCompare(a.post_after ?? ""))
    .slice(0, 10)
    .map((p) => ({
      id: p.id,
      kind: p.kind ?? "",
      status: p.status ?? "",
      postAfter: p.post_after ?? "",
      publishedAt: p.published_at ?? "",
      url: p.url ?? "",
      firstLine: (firstText.get(p.phrase_ids?.[0]) ?? "").slice(0, 80),
    })),
  log: logLines.slice(-10),
  runs: await runs(),
  metrics: metrics(),
  phrases: { total: phraseRows.length, unused: phraseRows.filter((p) => p.status !== "used").length },
  usage: null,
  backgrounds: {
    autoSlots: Object.keys(bgAuto.slots ?? {}).length,
    uploaded: Object.values(bgAuto.slots ?? {}).filter((s) => s.status === "uploaded").length,
  },
};

// 문구 은행: 앱 "추천 문구"와 중복 표시에 쓴다 (SPEC 5.18). 최근 400개 id
{
  const inPost = new Set(posts.flatMap((p) => p.phrase_ids ?? []));
  const byId = new Map();
  for (const r of phraseRows) {
    const it = byId.get(r.id) ?? { id: r.id, es: "", en: "", ko: "", tag: "", status: "", inPost: inPost.has(r.id) };
    if (r.lang === "es" || r.lang === "en" || r.lang === "ko") it[r.lang] = r.text;
    if (r.lang === "es" || !it.tag) {
      it.tag = r.tag;
      it.status = r.status;
    }
    byId.set(r.id, it);
  }
  status.phraseBank = [...byId.values()].slice(-400);
}

status.usage = {
  actions: await actionsUsage(),
  instagramQuota: status.account && "quotaUsage" in status.account ? status.account.quotaUsage : null,
};

if (process.argv.includes("--print") || !env.BLOB_READ_WRITE_TOKEN) {
  console.log(JSON.stringify(status, null, 1));
}
if (env.BLOB_READ_WRITE_TOKEN) {
  await put(statusPathname(env.BLOB_READ_WRITE_TOKEN), JSON.stringify(status), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 60,
  });
  console.log(`상태 갱신 ${status.updatedAt} (대기열 ${status.queue.length} · 실행 ${status.runs.length})`);
}
