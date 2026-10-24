// 상태 파일(Blob) 읽기 — /api/status·/api/suggestions 공용 (SPEC 5.8·5.18). 서버 전용.

import { BlobNotFoundError, head } from "@vercel/blob";
import { statusPathname, type IgStatus } from "@/lib/ig-status";

const TTL_MS = 60_000;

export type StatusResult = { available: true; status: IgStatus } | { available: false; reason: string };

let cached: { at: number; body: StatusResult } | null = null;

async function fetchStatus(token: string): Promise<StatusResult> {
  try {
    const meta = await head(statusPathname(token));
    const res = await fetch(`${meta.url}?t=${Date.now()}`, { cache: "no-store", signal: AbortSignal.timeout(10_000) });
    if (!res.ok) return { available: false, reason: `상태 파일을 읽지 못했어요 (HTTP ${res.status})` };
    return { available: true, status: (await res.json()) as IgStatus };
  } catch (err) {
    if (err instanceof BlobNotFoundError) {
      return { available: false, reason: "아직 상태 기록이 없어요. 다음 예약 실행 뒤에 생겨요." };
    }
    return { available: false, reason: "상태를 불러오지 못했어요." };
  }
}

/** 서버 메모리 60초 캐시. force면 바로 다시 읽는다 */
export async function readStatus(force = false): Promise<StatusResult> {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) return { available: false, reason: "Vercel에 Blob 저장소가 연결돼 있지 않아요." };
  if (!cached || force || Date.now() - cached.at > TTL_MS) {
    cached = { at: Date.now(), body: await fetchStatus(token) };
  }
  return cached.body;
}
