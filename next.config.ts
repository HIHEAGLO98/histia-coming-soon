import type { NextConfig } from "next";
import { withIntlayer } from "next-intlayer/server";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        destination: "/fr/coming-soon", // default page
        permanent: false, 
      },
    ];
  },
};

export default withIntlayer(nextConfig);
