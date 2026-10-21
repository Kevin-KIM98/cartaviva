import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 런타임에 디스크에서 읽는 파일을 배포 번들에 포함
  outputFileTracingIncludes: {
    "/api/phrases": ["./data/**"],
    "/api/card": ["./public/bg/**"],
  },
};

export default nextConfig;
