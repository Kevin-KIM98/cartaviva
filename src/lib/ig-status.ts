// 앱에서 보는 자동 게시 현황 (SPEC 5.8). Actions(scripts/ig/status.mjs)가 쓰고 앱(/api/status)이 읽는다.
// scripts가 Node 타입 제거 실행으로 읽으므로 import는 node: 모듈만.

import { createHash } from "node:crypto";

/** Blob 경로. 토큰을 아는 쪽(Actions·앱 서버)만 계산할 수 있다 */
export function statusPathname(blobToken: string): string {
  return `status/state-${createHash("sha256").update(blobToken).digest("hex").slice(0, 16)}.json`;
}

export type RunInfo = {
  name: string;
  status: string;
  conclusion: string | null;
  event: string;
  at: string;
  url: string;
};

export type IgStatus = {
  updatedAt: string;
  source: { workflow: string; url: string };
  setup: { igToken: boolean; blob: boolean; gemini: boolean; appUrl: string };
  account: { username: string; mediaCount: number; quotaUsage: number | null } | { error: string } | null;
  dailyLimit: number;
  published24h: number;
  queue: { id: string; postAfter: string; kind: string; error: string | null }[];
  posts: { id: string; kind: string; status: string; postAfter: string; publishedAt: string; url: string; firstLine: string }[];
  log: string[];
  runs: RunInfo[];
  metrics: {
    month: string;
    updated: string;
    views: number | null;
    target: number;
    progress: number | null;
    bonusStatus: string;
    saveRate: number | null;
    shareRate: number | null;
    posts: number;
  } | null;
  phrases: { total: number; unused: number };
  backgrounds: { autoSlots: number; uploaded: number };
};
