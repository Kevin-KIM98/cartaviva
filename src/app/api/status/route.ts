import { BlobNotFoundError, head } from "@vercel/blob";
import { checkPassword } from "@/lib/bg-store";
import { statusPathname, type IgStatus } from "@/lib/ig-status";

export const dynamic = "force-dynamic";

const NO_STORE = { headers: { "Cache-Control": "no-store" } };
const TTL_MS = 60_000;

let cached: { at: number; body: unknown } | null = null;

async function readStatus(token: string): Promise<{ available: true; status: IgStatus } | { available: false; reason: string }> {
  try {
    const meta = await head(statusPathname(token));
    const res = await fetch(`${meta.url}?t=${Date.now()}`, { cache: "no-store", signal: AbortSignal.timeout(10_000) });
    if (!res.ok) return { available: false, reason: `상태 파일을 읽지 못했어요 (HTTP ${res.status})` };
    return { available: true, status: (await res.json()) as IgStatus };
  } catch (err) {
    if (err instanceof BlobNotFoundError) {
      return { available: false, reason: "아직 상태 기록이 없어요. 다음 정각 실행 뒤에 생겨요." };
    }
    return { available: false, reason: "상태를 불러오지 못했어요." };
  }
}

/** 자동 게시 현황 (SPEC 5.8). ADMIN_PASSWORD가 있으면 같은 비밀번호가 필요 */
export async function GET(req: Request) {
  if (process.env.ADMIN_PASSWORD && !checkPassword(req.headers.get("x-admin-password"))) {
    return Response.json({ available: false, reason: "관리자 비밀번호를 입력해 주세요.", needPassword: true }, { status: 401, ...NO_STORE });
  }
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) return Response.json({ available: false, reason: "Vercel에 Blob 저장소가 연결돼 있지 않아요." }, NO_STORE);
  const force = new URL(req.url).searchParams.has("refresh");
  if (!cached || force || Date.now() - cached.at > TTL_MS) {
    cached = { at: Date.now(), body: await readStatus(token) };
  }
  return Response.json(cached.body, NO_STORE);
}
