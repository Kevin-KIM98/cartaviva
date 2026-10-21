import { ImageResponse } from "next/og";
import { fontStack, loadFonts } from "@/lib/fonts";
import type { Lang } from "@/lib/i18n";
import { CARD_HEIGHT, CARD_WIDTH, QuoteCard } from "@/lib/templates/quote";

const WATERMARK = "CARTAVIVA";

export type QuoteInput = { text: string; author?: string; lang: Lang };

export async function renderQuote(
  { text, author, lang }: QuoteInput,
  headers?: Record<string, string>,
): Promise<ImageResponse> {
  const body = text.trim().slice(0, 300) || " ";
  const by = (author ?? "").trim().slice(0, 60);

  const fonts = await loadFonts(lang, {
    700: body + WATERMARK,
    400: by ? `— ${by}` : "",
  });

  return new ImageResponse(
    (
      <QuoteCard
        text={body}
        author={by || undefined}
        lang={lang}
        fontFamily={fontStack(lang).map((f) => `"${f}"`).join(", ")}
      />
    ),
    { width: CARD_WIDTH, height: CARD_HEIGHT, fonts, headers },
  );
}
