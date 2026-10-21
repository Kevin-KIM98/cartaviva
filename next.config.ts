import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /api/batch GET이 런타임에 읽는 CSV를 배포 번들에 포함
  outputFileTracingIncludes: {
    "/api/batch": ["./data/**"],
  },
};

export default nextConfig;
