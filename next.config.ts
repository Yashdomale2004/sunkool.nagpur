import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This app is rewritten in under sunkool.in/nagpur (see that project's
  // next.config.ts). Without assetPrefix its JS/CSS/images resolve to
  // /_next/... on whatever origin proxies it, colliding with that origin's
  // own build — hence the 404s / unstyled page. Its rewrite already expects
  // this exact "/nagpur" prefix.
  assetPrefix: "/nagpur",
  // assetPrefix does NOT cover the built-in image optimizer endpoint (a
  // long-standing Next.js gap) — next/image keeps emitting plain
  // /_next/image URLs, which would hit the proxying origin's own image
  // route instead of this app's. images.path repoints the optimizer's own
  // base path to match the assetPrefix so those requests get proxied too.
  images: {
    path: "/nagpur/_next/image",
  },
};

export default nextConfig;
