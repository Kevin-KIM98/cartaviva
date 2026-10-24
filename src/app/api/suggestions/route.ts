import { BlobNotFoundError, head, put } from "@vercel/blob";
import { checkPassword } from "@/lib/bg-store";
import { manualUsedPathname, type ManualUsed } from "@/lib/ig-status";
import { readStatus } from "@/lib/status-store";

export const dynamic = "force-dynamic";

const NO_STORE = { headers: { "Cache-Control": "no-store" } };

async function readManual(token: string): Promise<ManualUsed> {
  try {
    const meta = await head(manualUsedPathname(token));
    const res = await fetch(`${meta.url}?t=${Date.now()}`, { cache: "no-store", signal: AbortSignal.timeout(10_000) });
    return res.ok ? ((await res.json()) as ManualUsed) : { items: [] };
  } catch (err) {
    if (err instanceof BlobNotFoundError) return { items: [] };
    throw err;
  }
}

/**
 * 카드 만들기의 추천 문구 (SPEC 5.18·5.19): 상태 파일의 문구 은행(자체 작성 문구, ES·EN·KO 묶음)
 * + 앱에서 "직접 올림" 표시한 id는 사용됨으로. 문구만 담겨 있어 비밀번호 없이 연다.
 */
export async function GET() {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const [r, manual] = await Promise.all([readStatus(), token ? readManual(token).catch(() => ({ items: [] })) : { items: [] }]);
  const marked = new Set(manual.items.map((m) => m.id));
  const items = (r.available ? (r.status.phraseBank ?? []) : []).map((b) =>
    marked.has(b.id) ? { ...b, status: "used", manual: true } : b,
  );
  return Response.json({ items, updatedAt: r.available ? r.status.updatedAt : null }, NO_STORE);
}

/** "직접 올림" 표시: { id }. 관리자 비밀번호 필수. 다음 예약 실행 때 data/phrases.csv 에 used 로 반영 */
export async function POST(req: Request) {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token || !process.env.ADMIN_PASSWORD) {
    return Response.json({ error: "Vercel에 BLOB_READ_WRITE_TOKEN·ADMIN_PASSWORD가 있어야 표시할 수 있어요." }, { status: 503, ...NO_STORE });
  }
  if (!checkPassword(req.headers.get("x-admin-password"))) {
    return Response.json({ error: "관리자 비밀번호가 맞지 않아요.", needPassword: true }, { status: 401, ...NO_STORE });
  }
  const { id } = (await req.json().catch(() => ({}))) as { id?: unknown };
  if (typeof id !== "string" || !/^[\w-]{1,20}$/.test(id)) {
    return Response.json({ error: "문구 id가 올바르지 않아요." }, { status: 400, ...NO_STORE });
  }
  const manual = await readManual(token);
  if (!manual.items.some((m) => m.id === id)) manual.items.push({ id, at: new Date().toISOString() });
  await put(manualUsedPathname(token), JSON.stringify(manual), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 60,
  });
  return Response.json({ ok: true, count: manual.items.length }, NO_STORE);
}
