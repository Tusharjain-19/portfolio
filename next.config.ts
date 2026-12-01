import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/projects",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/engineering",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/credentials",
        destination: "/about#credentials",
        permanent: true,
      },
      {
        source: "/resume.pdf",
        destination: "/Tushar_Jain_Resume.pdf",
        permanent: true,
      },
      {
        source: "/work/restaurant-os",
        destination: "/work/billing-pos",
        permanent: true,
      },
      {
        source: "/work/billing-suite",
        destination: "/work/galla",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
