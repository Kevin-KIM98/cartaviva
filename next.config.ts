import type { NextConfig } from "next";

// 화면 맨 아래 버전 표시 (SPEC 5.5.1). 빌드할 때 한 번 정해진다.
const sha = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || "local";
const builtAt = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
})
  .formatToParts(new Date())
  .reduce<Record<string, string>>((acc, p) => ({ ...acc, [p.type]: p.value }), {});
const preview = process.env.VERCEL_ENV === "preview" ? " · 미리보기" : "";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_APP_VERSION: `버전 ${sha} · ${builtAt.month}/${builtAt.day} ${builtAt.hour}:${builtAt.minute} 배포${preview}`,
  },
  // 런타임에 디스크에서 읽는 파일을 배포 번들에 포함
  outputFileTracingIncludes: {
    "/api/phrases": ["./data/**"],
    "/api/card": ["./public/bg/**"],
  },
};

export default nextConfig;
