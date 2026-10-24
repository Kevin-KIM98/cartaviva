import { readStatus } from "@/lib/status-store";

export const dynamic = "force-dynamic";

/**
 * 카드 만들기의 추천 문구 (SPEC 5.18): 상태 파일의 문구 은행(자동 생성된 자체 문구, ES·EN·KO 묶음).
 * 문구만 담겨 있어 비밀번호 없이 연다.
 */
export async function GET() {
  const r = await readStatus();
  const items = r.available ? (r.status.phraseBank ?? []) : [];
  return Response.json({ items, updatedAt: r.available ? r.status.updatedAt : null }, { headers: { "Cache-Control": "no-store" } });
}
