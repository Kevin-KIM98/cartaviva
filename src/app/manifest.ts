import type { MetadataRoute } from "next";

// SPEC 5.5.1 PWA (홈 화면 설치용, 서비스 워커 없음)
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CARTAVIVA",
    short_name: "CARTAVIVA",
    description: "인스타그램 텍스트 카드 생성기",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#0e0b16",
    theme_color: "#0e0b16",
    lang: "ko",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
