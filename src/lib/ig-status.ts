// 앱에서 보는 자동 게시 현황 (SPEC 5.8). Actions(scripts/ig/status.mjs)가 쓰고 앱(/api/status)이 읽는다.
// scripts가 Node 타입 제거 실행으로 읽으므로 import는 node: 모듈만.

import { createHash } from "node:crypto";

function tokenHash(blobToken: string): string {
  return createHash("sha256").update(blobToken).digest("hex").slice(0, 16);
}

/** Blob 경로. 토큰을 아는 쪽(Actions·앱 서버)만 계산할 수 있다 */
export function statusPathname(blobToken: string): string {
  return `status/state-${tokenHash(blobToken)}.json`;
}

/** 벤치마크 계정 목록(앱이 씀)·결과(Actions가 씀) 경로 (SPEC 5.12) */
export function benchPathname(blobToken: string, kind: "accounts" | "report"): string {
  return `bench/${kind}-${tokenHash(blobToken)}.json`;
}

/** 앱에서 "직접 올림" 표시한 문구 id 목록 (SPEC 5.19) */
export function manualUsedPathname(blobToken: string): string {
  return `status/manual-used-${tokenHash(blobToken)}.json`;
}

export type ManualUsed = { items: { id: string; at: string }[] };

export const BENCH_MAX_ACCOUNTS = 15;
export const BENCH_USERNAME = /^[a-z0-9._]{1,30}$/;

export type BenchTopPost = { permalink: string; format: string; excerpt: string; likes: number | null; comments: number };

export type BenchAccount = {
  username: string;
  error?: string;
  name?: string;
  followers?: number;
  sampled?: number;
  postsPerWeek?: number;
  avgLikes?: number | null;
  avgComments?: number;
  engagement?: number | null;
  formats?: Record<string, number>;
  avgCaptionLen?: number;
  avgHashtags?: number;
  topHashtags?: string[];
  hoursMx?: Record<string, number>;
  top?: BenchTopPost[];
};

export type BenchReport = {
  updatedAt: string;
  week: string;
  accounts: BenchAccount[];
  summary: {
    accounts: number;
    formatShare: Record<string, number>;
    engagementByFormat: Record<string, number | null>;
    bestHoursMx: { hour: number; engagement: number; posts: number }[];
    medianHashtags: number | null;
    medianCaptionLen: number | null;
  } | null;
};

export type RunInfo = {
  name: string;
  status: string;
  conclusion: string | null;
  event: string;
  /** 실행한 브랜치. main 이 아닌 시험 실행은 경고에서 뺀다 */
  branch?: string;
  at: string;
  url: string;
};

/** id 하나 = 스페인어·영어·한국어 묶음 */
export type PhraseBankItem = {
  id: string;
  es: string;
  en: string;
  ko: string;
  tag: string;
  /** data/phrases.csv status (new | used) */
  status: string;
  /** 발행 대장(기획·게시)에 이미 들어간 문구 */
  inPost: boolean;
  /** 앱에서 "직접 올림" 표시함 (SPEC 5.19) */
  manual?: boolean;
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
  /** 문구 은행 (SPEC 5.18). 예전 상태 파일엔 없음 */
  phraseBank?: PhraseBankItem[];
  /** 무료 사용량 (SPEC 5.16). 예전 상태 파일엔 없음 */
  usage?: {
    actions: { month: string; minutes: number; runs: number; limit: number } | null;
    instagramQuota: number | null;
  };
};
