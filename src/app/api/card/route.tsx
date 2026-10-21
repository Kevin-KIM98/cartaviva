import { ImageResponse } from "next/og";
import { fontStack, loadFonts, type Lang } from "@/lib/fonts";
import { CARD_HEIGHT, CARD_WIDTH, QuoteCard } from "@/lib/templates/quote";

const LANGS: Lang[] = ["es", "en", "ja", "ko"];
const WATERMARK = "CARTAVIVA";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const text = (searchParams.get("text") ?? "").trim().slice(0, 300) || " ";
  const author = (searchParams.get("author") ?? "").trim().slice(0, 60);
  const langParam = searchParams.get("lang") as Lang | null;
  const lang: Lang = langParam && LANGS.includes(langParam) ? langParam : "es";

  const fonts = await loadFonts({
    700: text + WATERMARK,
    400: author ? `— ${author}` : "",
  });

  return new ImageResponse(
    (
      <QuoteCard
        text={text}
        author={author || undefined}
        lang={lang}
        fontFamily={fontStack(lang).map((f) => `"${f}"`).join(", ")}
      />
    ),
    {
      width: CARD_WIDTH,
      height: CARD_HEIGHT,
      fonts,
      headers: { "Cache-Control": "public, max-age=86400, immutable" },
    },
  );
}
