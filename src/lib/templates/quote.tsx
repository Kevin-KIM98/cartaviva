import type { Lang } from "@/lib/i18n";
import { DEFAULT_STYLE, type CardStyle } from "@/lib/style";

/** 워터마크 = 계정 핸들. 공유·스크린샷으로 퍼질 때 계정을 찾아오게 (SPEC 5.14) */
export const BRAND_HANDLE = "@cartaviva_frases";

/** 캐러셀 첫 장·마지막 장 안내 문구 (Latin-1 글자만: 모든 라틴 폰트에 있음) */
export const SWIPE_CUE = "Desliza »";
export const SAVE_CUE = "Guárdala · Compártela";

export const CARD_WIDTH = 1080;
export const CARD_HEIGHT = 1350;

const CJK = /[぀-ヿ㐀-鿿가-힯＀-￯]/;

function weightedLength(text: string): number {
  let len = 0;
  for (const ch of text) len += CJK.test(ch) ? 2 : 1;
  return len;
}

/**
 * 글자 수 기준 48~96px. CJK 글자는 폭이 넓어 2자로 센다.
 * 보조 문구(SPEC 5.9)가 있으면 그 절반 길이를 더해 본문을 줄인다.
 */
export function quoteFontSize(text: string, ...subs: string[]): number {
  const len = weightedLength(text) + subs.reduce((n, s) => n + weightedLength(s ?? ""), 0) / 2;
  const min = 48, max = 96, short = 24, long = 220;
  if (len <= short) return max;
  if (len >= long) return min;
  return Math.round(max - ((len - short) / (long - short)) * (max - min));
}

/** 보조 문구 = 본문의 50% (30~46px) */
export function subFontSize(main: number): number {
  return Math.max(30, Math.min(46, Math.round(main * 0.5)));
}

export type QuoteProps = {
  text: string;
  /** 보조 문구(영어 등, SPEC 5.9) */
  sub?: string;
  /** 보조 문구 2(한국어 등, SPEC 5.9) */
  sub2?: string;
  /** 캐러셀 위치(1부터)와 전체 장수. 있으면 쪽수·안내 문구 표시 (SPEC 5.14) */
  page?: number;
  total?: number;
  author?: string;
  lang: Lang;
  fontFamily: string;
  /** 배경 이미지(data URL). 없으면 기본 그라데이션 */
  background?: string | null;
  style?: CardStyle;
};

export function QuoteCard({
  text,
  sub,
  sub2,
  page,
  total,
  author,
  lang,
  fontFamily,
  background,
  style = DEFAULT_STYLE,
}: QuoteProps) {
  const size = style.size || quoteFontSize(text, sub ?? "", sub2 ?? "");
  const subs = [sub, sub2].filter((x): x is string => Boolean(x));
  const m = style.margin;
  const layer = {
    position: "absolute",
    top: 0,
    left: 0,
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
  } as const;
  const carousel = Boolean(page && total && total > 1);
  const cue = carousel ? (page === 1 ? SWIPE_CUE : page === total ? SAVE_CUE : "") : "";
  // 쪽수는 위쪽, 로고와 겹치지 않는 쪽 / 안내 문구는 아래쪽, 로고 반대편
  const pagePos = { top: m / 2, ...(style.logo === "tr" ? { left: m } : { right: m }) };
  const cuePos = { bottom: m / 2, ...(style.logo === "bl" ? { right: m } : { left: m }) };
  const chrome = (opacity: number) => `rgba(245,241,234,${opacity})`;
  const logoPos = {
    ...(style.logo[0] === "t" ? { top: m / 2 } : { bottom: m / 2 }),
    ...(style.logo[1] === "l" ? { left: m } : { right: m }),
  };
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
        // satori는 undefined 스타일 값에서 죽어서 키 자체를 뺀다
        ...(background
          ? {}
          : {
              backgroundImage:
                "linear-gradient(160deg, #241a3a 0%, #17122a 45%, #0b0a12 100%)",
            }),
        ...(style.radius ? { borderRadius: style.radius, overflow: "hidden" } : {}),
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
          {style.overlay ? (
            <div
              style={{
                ...layer,
                display: "flex",
                backgroundColor: `rgba(0,0,0,${style.overlay / 100})`,
              }}
            />
          ) : null}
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
      <div style={{ ...layer, display: "flex", flexDirection: "column", padding: m }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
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
          {subs.length ? (
            // satori는 Fragment 자식을 가로로 놓으므로 세로 상자로 감싼다
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div
                style={{
                  display: "flex",
                  width: 72,
                  height: 2,
                  margin: `${Math.round(size * 0.55)}px 0`,
                  backgroundColor: "rgba(245,241,234,0.45)",
                }}
              />
              {subs.map((line, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    textAlign: "center",
                    justifyContent: "center",
                    marginTop: i ? Math.round(subFontSize(size) * 0.5) : 0,
                    fontSize: subFontSize(size),
                    fontWeight: 400,
                    lineHeight: 1.35,
                    color: `rgba(245,241,234,${i ? 0.75 : 0.85})`,
                    // 한글은 단어 중간에서 끊지 않는다
                    wordBreak: /[\uac00-\ud7af]/.test(line) ? "keep-all" : "normal",
                  }}
                >
                  {line}
                </div>
              ))}
            </div>
          ) : null}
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
      {style.logoOpacity ? (
        <div
          style={{
            position: "absolute",
            ...logoPos,
            display: "flex",
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: "0.06em",
            color: `rgba(245,241,234,${style.logoOpacity / 100})`,
          }}
        >
          {BRAND_HANDLE}
        </div>
      ) : null}
      {carousel ? (
        <div
          style={{
            position: "absolute",
            ...pagePos,
            display: "flex",
            fontSize: 26,
            fontWeight: 400,
            padding: "6px 16px",
            borderRadius: 999,
            backgroundColor: "rgba(0,0,0,0.35)",
            color: chrome(0.85),
          }}
        >
          {`${page}/${total}`}
        </div>
      ) : null}
      {cue ? (
        <div
          style={{
            position: "absolute",
            ...cuePos,
            display: "flex",
            fontSize: 28,
            fontWeight: 700,
            color: chrome(0.9),
          }}
        >
          {cue}
        </div>
      ) : null}
    </div>
  );
}
