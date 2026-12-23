import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false, devIndicators:false, outputFileTracingRoot:process.cwd()
};

export default nextConfig;