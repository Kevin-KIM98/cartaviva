import {
  allBackgrounds,
  backgroundsVersion,
  checkPassword,
  deleteBackground,
  MAX_UPLOAD_BYTES,
  uploadBackground,
  uploadEnabled,
} from "@/lib/bg-store";
import { allPrompts, BG_ASPECT_RATIO, FREE_ONLY, groupForId } from "@/lib/higgsfield";

export const dynamic = "force-dynamic";

/**
 * 배경 목록·업로드 가능 여부·프롬프트(완료 표시 포함) (SPEC 5.4).
 * 프롬프트는 higgsfield.ts에서 바로 읽으므로 코드를 고쳐 배포하면 앱도 최신이 된다.
 */
async function bgInfo() {
  const items = await allBackgrounds();
  const done = new Map(items.map((c) => [c.id, c.source]));
  const prompts = allPrompts().map((p) => ({ ...p, source: done.get(p.id) ?? null }));
  return {
    rule: { ...FREE_ONLY, aspect_ratio: BG_ASPECT_RATIO },
    version: backgroundsVersion(items),
    uploadEnabled: uploadEnabled(),
    cached: items,
    missing: prompts.filter((p) => !p.source),
    prompts,
  };
}

const NO_STORE = { headers: { "Cache-Control": "no-store" } };

export async function GET() {
  return Response.json(await bgInfo(), NO_STORE);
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

/** 본문 = 1080×1350 JPEG (브라우저에서 크롭·축소한 결과). 응답 = 최신 배경 정보 */
export async function POST(req: Request) {
  const g = guard(req);
  if (g instanceof Response) return g;
  const declared = Number(req.headers.get("content-length") ?? 0);
  if (declared > MAX_UPLOAD_BYTES) return deny(413, "2MB 이하 JPEG만 올릴 수 있어요.");
  const buf = new Uint8Array(await req.arrayBuffer());
  if (buf.byteLength > MAX_UPLOAD_BYTES) return deny(413, "2MB 이하 JPEG만 올릴 수 있어요.");
  if (!(buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff)) return deny(415, "JPEG가 아니에요.");
  try {
    // photo=1: 직접 찍은 사진(AI 아님) → 이 배경을 쓴 게시물은 AI 레이블 없음 (SPEC 5.10)
    await uploadBackground(g.id, buf, new URL(req.url).searchParams.get("photo") === "1");
  } catch (err) {
    return deny(502, `저장하지 못했어요: ${err instanceof Error ? err.message : String(err)}`);
  }
  return Response.json(await bgInfo(), NO_STORE);
}

/** 업로드한 배경만 지운다(저장소 파일은 그대로). 응답 = 최신 배경 정보 */
export async function DELETE(req: Request) {
  const g = guard(req);
  if (g instanceof Response) return g;
  try {
    await deleteBackground(g.id);
  } catch (err) {
    return deny(502, `삭제하지 못했어요: ${err instanceof Error ? err.message : String(err)}`);
  }
  return Response.json(await bgInfo(), NO_STORE);
}
