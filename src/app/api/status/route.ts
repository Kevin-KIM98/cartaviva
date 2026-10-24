import { checkPassword } from "@/lib/bg-store";
import { readStatus } from "@/lib/status-store";

export const dynamic = "force-dynamic";

const NO_STORE = { headers: { "Cache-Control": "no-store" } };

/** 자동 게시 현황 (SPEC 5.8). ADMIN_PASSWORD가 있으면 같은 비밀번호가 필요 */
export async function GET(req: Request) {
  if (process.env.ADMIN_PASSWORD && !checkPassword(req.headers.get("x-admin-password"))) {
    return Response.json({ available: false, reason: "관리자 비밀번호를 입력해 주세요.", needPassword: true }, { status: 401, ...NO_STORE });
  }
  const force = new URL(req.url).searchParams.has("refresh");
  return Response.json(await readStatus(force), NO_STORE);
}
