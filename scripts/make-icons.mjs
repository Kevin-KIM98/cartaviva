// PWA 아이콘 생성 (SPEC 5.5.1). 디자인을 바꿀 때만 실행: node scripts/make-icons.mjs
// 카드와 같은 next/og 렌더러를 쓴다(네이티브 의존성 없음).

import { writeFile, mkdir } from "node:fs/promises";
import { createElement as h } from "react";
import { ImageResponse } from "next/dist/compiled/@vercel/og/index.node.js";

const OUT = new URL("../public/icons/", import.meta.url);
const FAMILY = "Playfair Display";

async function loadFont() {
  const css = await (
    await fetch(
      `https://fonts.googleapis.com/css2?family=${encodeURIComponent(FAMILY)}:wght@700&text=C`,
    )
  ).text();
  const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
  if (!url) throw new Error("font not found");
  return (await fetch(url)).arrayBuffer();
}

/** maskable은 가장자리가 잘려도 되도록 글자를 안전 영역(80%) 안으로 줄인다 */
function icon(size, { maskable = false } = {}) {
  const letter = Math.round(size * (maskable ? 0.5 : 0.66));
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
        backgroundColor: "#0e0b16",
        backgroundImage: "linear-gradient(160deg, #241a3a 0%, #17122a 45%, #0b0a12 100%)",
      },
    },
    h("div", {
      style: {
        position: "absolute",
        top: -size * 0.25,
        left: -size * 0.2,
        width: size,
        height: size,
        display: "flex",
        backgroundImage:
          "radial-gradient(circle at center, rgba(214,120,90,0.35) 0%, rgba(214,120,90,0) 65%)",
      },
    }),
    h(
      "div",
      {
        style: {
          display: "flex",
          fontFamily: FAMILY,
          fontWeight: 700,
          fontSize: letter,
          color: "#f5f1ea",
          lineHeight: 1,
          marginTop: -letter * 0.08,
        },
      },
      "C",
    ),
  );
}

const font = await loadFont();
const fonts = [{ name: FAMILY, data: font, weight: 700, style: "normal" }];

const targets = [
  ["icon-192.png", 192, {}],
  ["icon-512.png", 512, {}],
  ["maskable-512.png", 512, { maskable: true }],
  ["apple-touch-icon.png", 180, {}],
];

await mkdir(OUT, { recursive: true });
for (const [name, size, opts] of targets) {
  const png = await new ImageResponse(icon(size, opts), { width: size, height: size, fonts }).arrayBuffer();
  await writeFile(new URL(name, OUT), Buffer.from(png));
  console.log(name, png.byteLength);
}
