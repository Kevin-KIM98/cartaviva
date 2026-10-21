import {
  allBackgrounds,
  backgroundsVersion,
  checkPassword,
  deleteBackground,
  MAX_UPLOAD_BYTES,
  uploadBackground,
  uploadEnabled,
} from "@/lib/bg-store";
import { allPrompts, FREE_ONLY, groupForId } from "@/lib/higgsfield";

export const dynamic = "force-dynamic";

/** 배경 목록·업로드 가능 여부·아직 없는 프롬프트 (SPEC 5.4) */
export async function GET() {
  const items = await allBackgrounds();
  const done = new Set(items.map((c) => c.id));
  return Response.json(
    {
      rule: FREE_ONLY,
      version: backgroundsVersion(items),
      uploadEnabled: uploadEnabled(),
      cached: items,
      missing: allPrompts().filter((p) => !done.has(p.id)),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

function deny(status: number, error: string) {
  return Response.json({ error }, { status });
}

/** 업로드·삭제 공통 검사: 기능 켜짐 → 비밀번호 → 알려진 id */
function guard(req: Request): { id: string } | Response {
  if (!uploadEnabled()) {
    return deny(503, "업로드가 꺼져 있어요. Vercel에 BLOB_READ_WRITE_TOKEN·ADMIN_PASSWORD를 설정해 주세요.");
  }
  if (!checkPassword(req.headers.get("x-admin-password"))) {
    return deny(401, "관리자 비밀번호가 맞지 않아요.");
  }
  const id = new URL(req.url).searchParams.get("id") ?? "";
  if (!groupForId(id)) return deny(400, `알 수 없는 배경 id: ${id}`);
  return { id };
}

/** 본문 = 1080×1350 JPEG (브라우저에서 크롭·축소한 결과) */
export async function POST(req: Request) {
  const g = guard(req);
  if (g instanceof Response) return g;
  const declared = Number(req.headers.get("content-length") ?? 0);
  if (declared > MAX_UPLOAD_BYTES) return deny(413, "2MB 이하 JPEG만 올릴 수 있어요.");
  const buf = new Uint8Array(await req.arrayBuffer());
  if (buf.byteLength > MAX_UPLOAD_BYTES) return deny(413, "2MB 이하 JPEG만 올릴 수 있어요.");
  if (!(buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff)) return deny(415, "JPEG가 아니에요.");
  try {
    const url = await uploadBackground(g.id, buf);
    return Response.json({ id: g.id, url });
  } catch (err) {
    return deny(502, `저장하지 못했어요: ${err instanceof Error ? err.message : String(err)}`);
  }
}

/** 업로드한 배경만 지운다(저장소 파일은 그대로) */
export async function DELETE(req: Request) {
  const g = guard(req);
  if (g instanceof Response) return g;
  try {
    return Response.json({ id: g.id, deleted: await deleteBackground(g.id) });
  } catch (err) {
    return deny(502, `삭제하지 못했어요: ${err instanceof Error ? err.message : String(err)}`);
  }
}
