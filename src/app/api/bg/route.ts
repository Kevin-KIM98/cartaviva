import { allPrompts, cachedBackgrounds, FREE_ONLY } from "@/lib/higgsfield";

/** 배경 캐시 현황과 프롬프트 템플릿. 생성은 하지 않는다(SPEC 5.4). */
export async function GET() {
  const cached = cachedBackgrounds();
  const done = new Set(cached.map((c) => c.id));
  return Response.json({
    rule: FREE_ONLY,
    cached,
    missing: allPrompts().filter((p) => !done.has(p.id)),
  });
}
