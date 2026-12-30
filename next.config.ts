import type { NextConfig } from "next";
import { princeOrigin, princePath, santsHost } from "./lib/prince-site";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/webp"], qualities: [75, 85] },
  async rewrites() {
    const host = new URL(princeOrigin).hostname;
    if (host === santsHost) return [];
    return {
      beforeFiles: [{
        source: "/",
        has: [{ type: "host", value: host.replaceAll(".", "\\.") }],
        destination: princePath,
      }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
