#!/usr/bin/env node
// 배경 자동 생성 계획 (SPEC 5.4.1): 그룹마다 per_group_target 장이 될 때까지 빈 자동 칸(6번~)을 고른다.
//   CARTAVIVA_URL=https://... node --experimental-strip-types scripts/bg/plan.mjs > plan.json
// 한 번에 per_run_max 장까지, 부족한 그룹부터. 칸당 시도 max_attempts 회를 넘으면 영주 지시 전까지 건너뜀.

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BG_GROUPS, MANUAL_SLOTS, MAX_SLOT, autoPromptFor } from "../../src/lib/bg-prompts.ts";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const cfg = JSON.parse(readFileSync(path.join(ROOT, "tools/bg_config.json"), "utf8"));
const log = JSON.parse(readFileSync(path.join(ROOT, "data/bg-auto.json"), "utf8"));
// 수동 실행에서 장수 줄이기(시험 1장 등). 설정값보다 늘릴 수는 없다
const limit = Math.min(cfg.per_run_max, Number(process.env.PLAN_LIMIT) || cfg.per_run_max);
const base = (process.env.CARTAVIVA_URL || "").replace(/\/$/, "");
if (!/^https?:\/\//.test(base)) {
  console.error("CARTAVIVA_URL(배포된 앱 주소)이 없습니다");
  process.exit(1);
}

const info = await (await fetch(`${base}/api/bg`, { signal: AbortSignal.timeout(20_000) })).json();
const have = new Set((info.cached ?? []).map((b) => b.id));

const deficits = BG_GROUPS.map((group) => {
  const count = [...have].filter((id) => id.startsWith(`${group}-`)).length;
  const free = [];
  for (let n = MANUAL_SLOTS + 1; n <= MAX_SLOT; n++) {
    const id = `${group}-${n}`;
    if (!have.has(id) && (log.slots[id]?.attempts ?? 0) < cfg.max_attempts) free.push(id);
  }
  return { group, need: Math.max(0, cfg.per_group_target - count), free };
});

// 부족한 그룹부터 한 장씩 돌아가며
const plan = [];
while (plan.length < limit) {
  const d = deficits.filter((x) => x.need > 0 && x.free.length).sort((a, b) => b.need - a.need)[0];
  if (!d) break;
  const id = d.free.shift();
  d.need--;
  plan.push({ id, group: d.group, prompt: autoPromptFor(d.group, Number(id.split("-")[1])) });
}

for (const d of deficits) console.error(`  ${d.group}: 남은 부족 ${d.need}장`);
console.error(`계획 ${plan.length}장`);
console.log(JSON.stringify(plan, null, 1));
