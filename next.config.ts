import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  images: { unoptimized: true },
  async redirects() {
    return [
      {
        source: "/resume",
        destination: "/Lakshman-Chelliah-Resume.pdf",
        permanent: false,
      },
    ];
  },
};
export default config;
