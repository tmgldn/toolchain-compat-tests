import type { NextConfig } from "next";

// Set STATIC_BASE (e.g. "/nextjs") to build a static export served from that subpath.
const staticBase = process.env.STATIC_BASE;

const nextConfig: NextConfig = staticBase
  ? {
      output: "export",
      basePath: staticBase,
    }
  : {
      /* config options here */
      cacheComponents: true,
      partialPrefetching: true,
    };

export default nextConfig;
