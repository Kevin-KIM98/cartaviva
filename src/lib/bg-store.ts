// 앱에서 올린 배경 (SPEC 5.4 "앱에서 직접 업로드"). 서버 전용.
// Vercel Blob에 bg/{id}-{랜덤}.jpg로 저장하고, 저장소 파일(bg-cache.json)과 합쳐 쓴다.

import { createHash, timingSafeEqual } from "node:crypto";
import { del, list, put } from "@vercel/blob";
import { cachedBackgrounds, groupForId, type Background } from "@/lib/higgsfield";

const PREFIX = "bg/";
// Blob list는 Advanced Operation(무료 2,000회/월)이라 길게 캐시하고,
// 카드 URL의 bgv가 다를 때만 일찍 다시 읽는다 (SPEC 5.4)
const LIST_TTL_MS = 10 * 60_000;
const FORCED_REFRESH_GAP_MS = 60_000;
export const MAX_UPLOAD_BYTES = 2 * 1024 * 1024;

/** 업로드·삭제는 Blob 토큰과 관리자 비밀번호가 둘 다 있을 때만 */
export function uploadEnabled(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN && process.env.ADMIN_PASSWORD);
}

export function checkPassword(given: string | null): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || !given) return false;
  // 길이와 상관없이 같은 시간에 비교되도록 해시끼리 비교
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

type Uploaded = { id: string; url: string; uploadedAt: Date; photo: boolean };

/** bg/{id}-{랜덤}.jpg (AI) 또는 bg/{id}~photo-{랜덤}.jpg (직접 찍은 사진, SPEC 5.10) */
const UPLOAD_RE = /^([a-z]+-\d+)(~photo)?-[^/]+\.jpg$/;

let cached: { at: number; items: Promise<Uploaded[]> } | null = null;

/** bg/{id}-{랜덤}.jpg → id. 같은 id가 여럿이면 가장 최근 것 */
async function fetchUploaded(): Promise<Uploaded[]> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return [];
  const latest = new Map<string, Uploaded>();
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: PREFIX, cursor });
    for (const b of page.blobs) {
      const m = b.pathname.slice(PREFIX.length).match(UPLOAD_RE);
      if (!m || !groupForId(m[1])) continue;
      const prev = latest.get(m[1]);
      if (!prev || b.uploadedAt > prev.uploadedAt) {
        latest.set(m[1], { id: m[1], url: b.url, uploadedAt: b.uploadedAt, photo: Boolean(m[2]) });
      }
    }
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return [...latest.values()];
}

let lastForcedAt = 0;

function setCache(items: Promise<Uploaded[]>) {
  cached = {
    at: Date.now(),
    items: items.catch(() => {
      // Blob 장애 시 저장소 배경만으로 계속 동작하고, 다음 요청에서 다시 시도
      cached = null;
      return [] as Uploaded[];
    }),
  };
  return cached.items;
}

function uploadedList(): Promise<Uploaded[]> {
  if (!cached || Date.now() - cached.at > LIST_TTL_MS) return setCache(fetchUploaded());
  return cached.items;
}

function merge(uploaded: Uploaded[]): Background[] {
  const byId = new Map<string, Background>(cachedBackgrounds().map((b) => [b.id, b]));
  for (const u of uploaded) {
    byId.set(u.id, {
      id: u.id,
      url: u.url,
      createdAt: u.uploadedAt.toISOString().slice(0, 10),
      group: groupForId(u.id)!,
      source: "upload",
      ai: !u.photo,
    });
  }
  return [...byId.values()].sort((a, b) => a.id.localeCompare(b.id, "en", { numeric: true }));
}

/**
 * 저장소 파일 + 업로드. 같은 id는 업로드 우선.
 * wantVersion(카드 URL의 bgv)이 이 서버의 목록과 다르면, 다른 서버에서 업로드된 것이므로
 * TTL 전이라도 다시 읽는다(서버당 1분에 1번까지).
 */
export async function allBackgrounds(wantVersion?: string | null): Promise<Background[]> {
  let items = merge(await uploadedList());
  if (
    wantVersion &&
    wantVersion !== backgroundsVersion(items) &&
    Date.now() - lastForcedAt > FORCED_REFRESH_GAP_MS
  ) {
    lastForcedAt = Date.now();
    items = merge(await setCache(fetchUploaded()));
  }
  return items;
}

/** 배경 목록이 바뀌면 바뀌는 값. 카드 URL의 bgv로 CDN 캐시를 나눈다 */
export function backgroundsVersion(items: Background[]): string {
  const h = createHash("sha1");
  for (const b of items) h.update(`${b.id}=${b.url}${b.ai ? "" : "~photo"};`);
  return h.digest("hex").slice(0, 10);
}

/** 이 id로 올라간 파일 URL 전부 (pathname = bg/{id}-{랜덤}.jpg 또는 bg/{id}~photo-{랜덤}.jpg) */
async function urlsForId(id: string): Promise<string[]> {
  // 접두어 bg/calm-1 은 calm-10 도 잡으므로 id를 정확히 다시 확인
  const page = await list({ prefix: `${PREFIX}${id}` });
  return page.blobs
    .filter((b) => b.pathname.slice(PREFIX.length).match(UPLOAD_RE)?.[1] === id)
    .map((b) => b.url);
}

export async function uploadBackground(id: string, jpeg: Uint8Array, photo = false): Promise<string> {
  const blob = await put(`${PREFIX}${id}${photo ? "~photo" : ""}.jpg`, Buffer.from(jpeg), {
    access: "public",
    contentType: "image/jpeg",
    // 매번 새 URL → CDN·서버 캐시가 이전 이미지를 내주지 않는다
    addRandomSuffix: true,
  });
  // id당 1개: 새 파일이 올라간 뒤에 나머지를 지운다
  const stale = (await urlsForId(id)).filter((url) => url !== blob.url);
  if (stale.length) await del(stale);
  // 이 서버는 바로 최신 목록으로 (응답에 최신 배경 정보를 담기 위해)
  await setCache(fetchUploaded());
  return blob.url;
}

export async function deleteBackground(id: string): Promise<number> {
  const urls = await urlsForId(id);
  if (urls.length) await del(urls);
  await setCache(fetchUploaded());
  return urls.length;
}
