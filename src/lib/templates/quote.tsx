import type { Lang } from "@/lib/i18n";

export const CARD_WIDTH = 1080;
export const CARD_HEIGHT = 1350;
const SAFE = 96;

const CJK = /[぀-ヿ㐀-鿿가-힯＀-￯]/;

/** 글자 수 기준 48~96px. CJK 글자는 폭이 넓어 2자로 센다. */
export function quoteFontSize(text: string): number {
  let len = 0;
  for (const ch of text) len += CJK.test(ch) ? 2 : 1;
  const min = 48, max = 96, short = 24, long = 220;
  if (len <= short) return max;
  if (len >= long) return min;
  return Math.round(max - ((len - short) / (long - short)) * (max - min));
}

export type QuoteProps = {
  text: string;
  author?: string;
  lang: Lang;
  fontFamily: string;
  /** 배경 이미지(data URL). 없으면 기본 그라데이션 */
  background?: string | null;
};

/** 배경 이미지 위 검정 오버레이 (SPEC 5.4) */
const OVERLAY = 0.45;

export function QuoteCard({ text, author, lang, fontFamily, background }: QuoteProps) {
  const size = quoteFontSize(text);
  const layer = {
    position: "absolute",
    top: 0,
    left: 0,
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
  } as const;
  return (
    // 바깥 상자에는 padding을 두지 않는다. satori가 absolute 자식을 padding 안쪽 기준으로 놓아서
    // 배경 레이어가 밀린다. 여백은 안쪽 콘텐츠 상자에 준다.
    <div
      style={{
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        display: "flex",
        position: "relative",
        color: "#f5f1ea",
        fontFamily,
        backgroundColor: "#0e0b16",
        // satori는 backgroundImage: undefined 에서 죽어서 키 자체를 뺀다
        ...(background
          ? {}
          : {
              backgroundImage:
                "linear-gradient(160deg, #241a3a 0%, #17122a 45%, #0b0a12 100%)",
            }),
      }}
    >
      {background ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img
            src={background}
            width={CARD_WIDTH}
            height={CARD_HEIGHT}
            style={{ ...layer, objectFit: "cover" }}
          />
          <div style={{ ...layer, display: "flex", backgroundColor: `rgba(0,0,0,${OVERLAY})` }} />
        </>
      ) : (
        /* 은은한 빛 번짐 */
        <div
          style={{
            position: "absolute",
            top: -200,
            left: -160,
            width: 900,
            height: 900,
            display: "flex",
            backgroundImage:
              "radial-gradient(circle at center, rgba(214,120,90,0.28) 0%, rgba(214,120,90,0) 65%)",
          }}
        />
      )}
      <div style={{ ...layer, display: "flex", flexDirection: "column", padding: SAFE }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              textAlign: "center",
              justifyContent: "center",
              fontSize: size,
              fontWeight: 700,
              lineHeight: 1.3,
              letterSpacing: "-0.01em",
              wordBreak: lang === "ko" ? "keep-all" : "normal",
            }}
          >
            {text}
          </div>
        </div>
        {author ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              fontSize: 36,
              fontWeight: 400,
              color: "rgba(245,241,234,0.75)",
              marginBottom: 56,
            }}
          >
            {`— ${author}`}
          </div>
        ) : null}
      </div>
      <div
        style={{
          position: "absolute",
          right: SAFE,
          bottom: SAFE / 2,
          display: "flex",
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: "0.3em",
          color: "rgba(245,241,234,0.45)",
        }}
      >
        CARTAVIVA
      </div>
    </div>
  );
}
