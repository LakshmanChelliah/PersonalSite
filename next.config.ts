import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  images: { unoptimized: true },
  // The homepage is the standalone LC/OS page in public/os.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/os/index.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      { source: "/os/index.html", destination: "/", permanent: false },
      {
        source: "/resume",
        destination: "/Lakshman-Chelliah-Resume.pdf",
        permanent: false,
      },
    ];
  },
};
export default config;
