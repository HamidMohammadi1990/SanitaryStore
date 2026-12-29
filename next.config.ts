import type { NextConfig } from "next";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const configDir = path.dirname(fileURLToPath(import.meta.url));
const emptyPolyfill = path.join(configDir, "src/lib/empty-polyfill.ts");
const nextPolyfillModule = path.join(
  path.dirname(require.resolve("next/package.json")),
  "dist/build/polyfills/polyfill-module.js",
);

const nextConfig: NextConfig = {
  experimental: {
    /** Tailwind کوچک است؛ در production لینک CSS را به <style> تبدیل می‌کند (اولین بازدید / Lighthouse) */
    inlineCss: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [],
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85, 90],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  turbopack: {
    resolveAlias: {
      [nextPolyfillModule]: emptyPolyfill,
      "next/dist/build/polyfills/polyfill-module": emptyPolyfill,
      "next/dist/build/polyfills/polyfill-module.js": emptyPolyfill,
    },
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  webpack(config, { isServer }) {
    if (!isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        [nextPolyfillModule]: emptyPolyfill,
      };
    }
    return config;
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self'" },
        ],
      },
    ];
  },
};

export default nextConfig;
