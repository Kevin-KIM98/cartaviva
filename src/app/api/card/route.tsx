import { normalizeLang } from "@/lib/i18n";
import { renderQuote } from "@/lib/render";
import { styleFromParams } from "@/lib/style";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  return renderQuote(
    {
      text: searchParams.get("text") ?? "",
      sub: searchParams.get("sub") ?? "",
      sub2: searchParams.get("sub2") ?? "",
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
