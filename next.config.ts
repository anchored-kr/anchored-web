import type { NextConfig } from "next";

// Serverful build (no static export): /api/roblox proxies Roblox stats server-side,
// which a static export cannot host. Live hosting is Vercel; the old GitHub Pages
// deploy (which needed `output: "export"` + a basePath) has been removed.
const nextConfig: NextConfig = {
  trailingSlash: true,
  async redirects() {
    return [
      { source: "/about/", destination: "/", permanent: true },
      { source: "/all/", destination: "/work/", permanent: true },
      { source: "/projects/", destination: "/work/", permanent: true },
    ];
  },
  async rewrites() {
    // Serve pre-rendered localized documents before the legacy home route.
    const paths = ["", "community/", "work/", "ip/", "korea/", "news/"];
    return {
      beforeFiles: ["/", "/en/", "/ja/"].flatMap(prefix => [
        ...paths.map(path => ({
          source: prefix + path,
          destination: prefix + path + "index.html",
        })),
        ...["news/:post/", "news/category/:group/"].map(path => ({
          source: prefix + path,
          destination: prefix + path + "index.html",
        })),
      ]),
      afterFiles: [],
      fallback: [],
    };
  },
  images: {
    unoptimized: true,
  },
  // Pin the workspace root to this project. Without this, a stray lockfile in $HOME
  // makes Next infer the root there, so Turbopack idents include the Korean parent
  // directory (앵커드) and its truncation panics mid-character ("not a char boundary").
  turbopack: {
    root: __dirname,
  },
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
