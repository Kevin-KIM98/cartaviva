// 브랜드 로고 PNG 생성 (docs/BRAND.md 3장). 디자인을 바꿀 때만 실행: node scripts/make-brand.mjs
// PWA 아이콘(make-icons.mjs)과 같은 next/og 렌더러를 쓴다(네이티브 의존성 없음).

import { writeFile, mkdir } from "node:fs/promises";
import { createElement as h } from "react";
import { ImageResponse } from "next/dist/compiled/@vercel/og/index.node.js";

const OUT = new URL("../public/brand/", import.meta.url);
const SERIF = "Playfair Display";
const SANS = "Inter";

// 비주얼 키트 (BRAND.md 3장)
const NOCHE = "#17122A"; // primary
const CEMPASUCHIL = "#F2A33A"; // accent
const HUESO = "#F5F1EA"; // 글자(중립색)
const BG = `linear-gradient(160deg, #241a3a 0%, ${NOCHE} 45%, #0b0a12 100%)`;

async function loadFont(family, axis, text) {
  const css = await (
    await fetch(
      `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:${axis}&text=${encodeURIComponent(text)}`,
    )
  ).text();
  const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
  if (!url) throw new Error(`font not found: ${family}`);
  return (await fetch(url)).arrayBuffer();
}

const dot = (size) =>
  h("div", {
    style: { width: size, height: size, borderRadius: size, backgroundColor: CEMPASUCHIL, display: "flex" },
  });

const glow = (size) =>
  h("div", {
    style: {
      position: "absolute",
      top: -size * 0.25,
      left: -size * 0.2,
      width: size,
      height: size,
      display: "flex",
      backgroundImage: "radial-gradient(circle at center, rgba(214,120,90,0.35) 0%, rgba(214,120,90,0) 65%)",
    },
  });

/** 프로필 사진: 기존 앱 아이콘 C + 금잔화 점. 인스타 원형 자르기 안에 들어가게 72% 안쪽 */
function avatar(size) {
  const letter = Math.round(size * 0.56);
  return h(
    "div",
    {
      style: {
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        backgroundColor: NOCHE,
        backgroundImage: BG,
      },
    },
    glow(size),
    h(
      "div",
      { style: { display: "flex", alignItems: "flex-end", marginTop: -letter * 0.08 } },
      h("div", { style: { display: "flex", fontFamily: SERIF, fontWeight: 700, fontSize: letter, color: HUESO, lineHeight: 1 } }, "C"),
      h("div", { style: { display: "flex", marginLeft: letter * 0.04, marginBottom: letter * 0.1 } }, dot(Math.round(letter * 0.16))),
    ),
  );
}

/** 워드마크: carta(정체) + viva(이탤릭) + 금잔화 점, 아래 시리즈명 */
function wordmark(w, hgt, { transparent = false } = {}) {
  const fs = Math.round(w * 0.13);
  return h(
    "div",
    {
      style: {
        width: w,
        height: hgt,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        ...(transparent ? {} : { backgroundColor: NOCHE, backgroundImage: BG }),
      },
    },
    h(
      "div",
      { style: { display: "flex", alignItems: "flex-end", fontFamily: SERIF, fontSize: fs, color: HUESO, lineHeight: 1 } },
      h("span", { style: { fontWeight: 700 } }, "carta"),
      h("span", { style: { fontWeight: 700, fontStyle: "italic" } }, "viva"),
      h("div", { style: { display: "flex", marginLeft: fs * 0.06, marginBottom: fs * 0.14 } }, dot(Math.round(fs * 0.17))),
    ),
    h(
      "div",
      {
        style: {
          display: "flex",
          marginTop: fs * 0.35,
          fontFamily: SANS,
          fontWeight: 500,
          fontSize: Math.round(fs * 0.22),
          letterSpacing: fs * 0.04,
          color: HUESO,
          opacity: 0.7,
        },
      },
      "FRASES QUE SUENAN",
    ),
  );
}

const fonts = [
  { name: SERIF, data: await loadFont(SERIF, "wght@700", "Ccarta"), weight: 700, style: "normal" },
  { name: SERIF, data: await loadFont(SERIF, "ital,wght@1,700", "viva"), weight: 700, style: "italic" },
  { name: SANS, data: await loadFont(SANS, "wght@500", "FRASES QUE SUENAN"), weight: 500, style: "normal" },
];

const targets = [
  ["avatar-1080.png", avatar(1080), 1080, 1080],
  ["wordmark-1600x600.png", wordmark(1600, 600), 1600, 600],
  ["wordmark-transparent-1600x600.png", wordmark(1600, 600, { transparent: true }), 1600, 600],
];

await mkdir(OUT, { recursive: true });
for (const [name, el, width, height] of targets) {
  const png = await new ImageResponse(el, { width, height, fonts }).arrayBuffer();
  await writeFile(new URL(name, OUT), Buffer.from(png));
  console.log(name, png.byteLength);
}
