import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/questions/bee-:slug", destination: "/chemistry", permanent: false }];
  },
  poweredByHeader: false, devIndicators:false, outputFileTracingRoot:process.cwd()
};

export default nextConfig;