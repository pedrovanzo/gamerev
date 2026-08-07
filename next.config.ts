import type { NextConfig } from "next";

const isStaticExport = process.env.STATIC_EXPORT === "true";

const nextConfig: NextConfig = {
  /* config options here */
  ...(isStaticExport && {
    output: "export",
    basePath: "/gamerev",
    images: { unoptimized: true },
    trailingSlash: true,
  }),
};

export default nextConfig;
