import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { fontStack, loadFonts } from "@/lib/fonts";
import { allBackgrounds } from "@/lib/bg-store";
import { LOCAL_BG, pickBackgroundItem } from "@/lib/higgsfield";
import type { Lang } from "@/lib/i18n";
import { DEFAULT_STYLE, FONT_FAMILY, type CardStyle } from "@/lib/style";
import { BRAND_HANDLE, CARD_HEIGHT, CARD_WIDTH, QuoteCard, SAVE_CUE, SWIPE_CUE } from "@/lib/templates/quote";

const MAX_BG_BYTES = 8 * 1024 * 1024;

/** auto = 태그로 자동 선택, gradient = 그라데이션, 그 밖 = 배경 id 지정(없는 id면 auto) */
export type BgMode = "auto" | "gradient" | (string & {});

export type QuoteInput = {
  text: string;
  /** 보조 문구(영어 등, SPEC 5.9) */
  sub?: string;
  /** 보조 문구 2(한국어 등) */
  sub2?: string;
  /** 캐러셀 위치·전체 장수 (SPEC 5.14) */
  page?: number;
  total?: number;
  author?: string;
  lang: Lang;
  tag?: string;
  bg?: BgMode;
  style?: CardStyle;
  /** 화면이 알고 있는 배경 목록 version (SPEC 5.4) */
  bgVersion?: string | null;
  /** 자동 선택 기준 문자열(기본 = 문구). 캐러셀은 게시물 id로 전 장 같은 배경 */
  bgKey?: string;
  /** 자동 선택에서 피할 배경 id */
  bgAvoid?: string[];
};

/** 실제로 쓴 배경 id 또는 gradient. 서버 렌더(scripts/ig/render.mjs)가 AI 레이블 판단에 쓴다 */
export const BG_HEADER = "x-cartaviva-bg";
/** 그 배경이 AI 이미지인지(1|0). 직접 찍은 사진 업로드는 0 (SPEC 5.10) */
export const BG_AI_HEADER = "x-cartaviva-bg-ai";

const bgCache = new Map<string, Promise<string | null>>();

/** next/og는 PNG/JPEG만 그린다. 매직 바이트로 확인 */
function imageMime(buf: Uint8Array): string | null {
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return "image/png";
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  return null;
}

async function readBytes(url: string): Promise<Uint8Array | null> {
  // 저장소 파일(public/bg)은 디스크에서 바로 읽는다
  if (LOCAL_BG.test(url)) {
    return new Uint8Array(await readFile(path.join(process.cwd(), "public", url)));
  }
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) return null;
  return new Uint8Array(await res.arrayBuffer());
}

async function fetchBackground(url: string): Promise<string | null> {
  const buf = await readBytes(url);
  if (!buf) return null;
  const mime = buf.byteLength <= MAX_BG_BYTES ? imageMime(buf) : null;
  if (!mime) return null;
  return `data:${mime};base64,${Buffer.from(buf).toString("base64")}`;
}

/** 배경 이미지를 data URL로 받아 프로세스 안에서 재사용. 실패하면 null(그라데이션) */
function loadBackground(url: string): Promise<string | null> {
  let p = bgCache.get(url);
  if (!p) {
    p = fetchBackground(url).catch(() => null);
    // 실패는 캐시하지 않아 다음 요청에서 다시 시도
    p.then((v) => v ?? bgCache.delete(url));
    bgCache.set(url, p);
    if (bgCache.size > 30) bgCache.delete(bgCache.keys().next().value!);
  }
  return p;
}

export async function renderQuote(
  {
    text,
    sub,
    sub2,
    page,
    total,
    author,
    lang,
    tag,
    bg = "auto",
    style = DEFAULT_STYLE,
    bgVersion,
    bgKey,
    bgAvoid,
  }: QuoteInput,
  headers?: Record<string, string>,
): Promise<ImageResponse> {
  const body = text.trim().slice(0, 300) || " ";
  // 작가가 브랜드명이면 줄을 빼고 워터마크 핸들로 대신한다 (SPEC 5.18)
  const by = (author ?? "").trim().replace(/^cartaviva$/i, "").slice(0, 60);
  const second = (sub ?? "").trim().slice(0, 200);
  const third = (sub2 ?? "").trim().slice(0, 200);
  let picked = null;
  if (bg !== "gradient") {
    const all = await allBackgrounds(bgVersion);
    picked =
      (bg !== "auto" && all.find((b) => b.id === bg)) ||
      pickBackgroundItem(all, tag, bgKey || body, bgAvoid);
  }
  const latin = FONT_FAMILY[style.font];

  const [fonts, background] = await Promise.all([
    loadFonts(
      lang,
      {
        700: body + BRAND_HANDLE + SWIPE_CUE + SAVE_CUE,
        400: (by ? `— ${by}` : "") + second + third + "0123456789/",
      },
      latin,
    ),
    picked ? loadBackground(picked.url) : null,
  ]);

  return new ImageResponse(
    (
      <QuoteCard
        text={body}
        sub={second || undefined}
        sub2={third || undefined}
        page={page}
        total={total}
        author={by || undefined}
        lang={lang}
        fontFamily={fontStack(lang, latin).map((f) => `"${f}"`).join(", ")}
        background={background}
        style={style}
      />
    ),
    {
      width: CARD_WIDTH,
      height: CARD_HEIGHT,
      fonts,
      headers: {
        ...headers,
        [BG_HEADER]: background && picked ? picked.id : "gradient",
        [BG_AI_HEADER]: background && picked && picked.ai ? "1" : "0",
      },
    },
  );
}
