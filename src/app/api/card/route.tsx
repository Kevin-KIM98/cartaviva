import { normalizeLang } from "@/lib/i18n";
import { renderQuote } from "@/lib/render";
import { styleFromParams } from "@/lib/style";

function pageParams(q: URLSearchParams): { page?: number; total?: number } {
  const page = Number(q.get("page"));
  const total = Number(q.get("total"));
  if (!Number.isInteger(page) || !Number.isInteger(total) || total < 2 || total > 10 || page < 1 || page > total) return {};
  return { page, total };
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  return renderQuote(
    {
      text: searchParams.get("text") ?? "",
      sub: searchParams.get("sub") ?? "",
      sub2: searchParams.get("sub2") ?? "",
      // 캐러셀 쪽수 (SPEC 5.14). 1~10만
      ...pageParams(searchParams),
      author: searchParams.get("author") ?? "",
      lang: normalizeLang(searchParams.get("lang")),
      tag: searchParams.get("tag") ?? "",
      bg: searchParams.get("bg") || "auto",
      style: styleFromParams(searchParams),
      bgVersion: searchParams.get("bgv"),
      bgKey: searchParams.get("bgKey") ?? undefined,
      bgAvoid: (searchParams.get("bgAvoid") ?? "").split(",").filter(Boolean).slice(0, 10),
    },
    { "Cache-Control": "public, max-age=86400, immutable" },
  );
}
