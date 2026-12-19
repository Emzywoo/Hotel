import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/webp"], qualities: [75, 85] },
  async rewrites() {
    const artistUrl = process.env.PRINCE_POSITIVE_SITE_URL;
    const host = artistUrl ? new URL(artistUrl).hostname : null;
    if (!host || host === "hotel-iota-tawny.vercel.app") return [];
    return {
      beforeFiles: [{
        source: "/",
        has: [{ type: "host", value: host.replaceAll(".", "\\.") }],
        destination: "/demos/prince-positive",
      }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
