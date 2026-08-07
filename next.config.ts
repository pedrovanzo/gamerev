import type { NextConfig } from "next";

const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

const nextConfig: NextConfig = {
  /* config options here */
  ...(isStaticExport && {
    output: "export",
    basePath: "/gamerev",
    images: { unoptimized: true },
    trailingSlash: true,
    turbopack: {
      // Swap the Server Action modules for their client-store-backed
      // counterparts so the static-export bundle never compiles a "use
      // server" file (Next.js refuses to export a build with a reachable
      // Server Action, regardless of whether it's actually called).
      resolveAlias: {
        "@/lib/games-actions": "./lib/games-actions.static.ts",
        "@/lib/reviews-actions": "./lib/reviews-actions.static.ts",
      },
    },
  }),
};

export default nextConfig;
