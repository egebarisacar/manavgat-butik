import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages vitrin build (K1)
  ...(isStaticExport && {
    output: "export",
    basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  }),

  images: isStaticExport
    ? // Static export requires unoptimized images (no Next.js Image Optimization server)
      { unoptimized: true }
    : {
        remotePatterns: [
          {
            protocol: "https",
            hostname: "*.supabase.co",
            pathname: "/storage/v1/object/public/**",
          },
          // Önizleme modu fixture görselleri (Unsplash) — üretimde de zararsız
          {
            protocol: "https",
            hostname: "images.unsplash.com",
          },
        ],
      },
};

export default withNextIntl(nextConfig);
