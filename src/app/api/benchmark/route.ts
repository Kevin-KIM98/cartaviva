import { BlobNotFoundError, head, put } from "@vercel/blob";
import { checkPassword } from "@/lib/bg-store";
import { benchPathname, BENCH_MAX_ACCOUNTS, BENCH_USERNAME, type BenchReport } from "@/lib/ig-status";
import repoAccounts from "../../../../data/benchmark/accounts.json";

export const dynamic = "force-dynamic";

const NO_STORE = { headers: { "Cache-Control": "no-store" } };

async function readJson<T>(pathname: string): Promise<T | null> {
  try {
    const meta = await head(pathname);
    const res = await fetch(`${meta.url}?t=${Date.now()}`, { cache: "no-store", signal: AbortSignal.timeout(10_000) });
    return res.ok ? ((await res.json()) as T) : null;
  } catch (err) {
    if (err instanceof BlobNotFoundError) return null;
    throw err;
  }
}

function denyPassword(req: Request): Response | null {
  if (process.env.ADMIN_PASSWORD && !checkPassword(req.headers.get("x-admin-password"))) {
    return Response.json({ error: "관리자 비밀번호를 입력해 주세요.", needPassword: true }, { status: 401, ...NO_STORE });
  }
  return null;
}

/** 인기 계정 벤치마크 (SPEC 5.12): 계정 목록 + 최근 결과 */
export async function GET(req: Request) {
  const denied = denyPassword(req);
  if (denied) return denied;
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) return Response.json({ accounts: repoAccounts.accounts, report: null, editable: false }, NO_STORE);
  try {
    const [list, report] = await Promise.all([
      readJson<{ accounts: string[] }>(benchPathname(token, "accounts")),
      readJson<BenchReport>(benchPathname(token, "report")),
    ]);
    return Response.json(
      { accounts: list?.accounts ?? repoAccounts.accounts, report, editable: Boolean(process.env.ADMIN_PASSWORD) },
      NO_STORE,
    );
  } catch {
    return Response.json({ error: "벤치마크를 불러오지 못했어요." }, { status: 502, ...NO_STORE });
  }
}

/** 계정 목록 저장. 관리자 비밀번호 필수 */
export async function POST(req: Request) {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token || !process.env.ADMIN_PASSWORD) {
    return Response.json({ error: "Vercel에 BLOB_READ_WRITE_TOKEN·ADMIN_PASSWORD가 있어야 저장할 수 있어요." }, { status: 503, ...NO_STORE });
  }
  if (!checkPassword(req.headers.get("x-admin-password"))) {
    return Response.json({ error: "관리자 비밀번호가 맞지 않아요.", needPassword: true }, { status: 401, ...NO_STORE });
  }
  const body = (await req.json().catch(() => ({}))) as { accounts?: unknown };
  const raw = Array.isArray(body.accounts) ? body.accounts : [];
  const accounts = [...new Set(raw.map((a) => String(a).trim().replace(/^@/, "").toLowerCase()))].filter((a) =>
    BENCH_USERNAME.test(a),
  );
  if (accounts.length > BENCH_MAX_ACCOUNTS) {
    return Response.json({ error: `최대 ${BENCH_MAX_ACCOUNTS}개까지예요.` }, { status: 400, ...NO_STORE });
  }
  await put(benchPathname(token, "accounts"), JSON.stringify({ accounts, updatedAt: new Date().toISOString() }), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 60,
  });
  return Response.json({ accounts }, NO_STORE);
}
