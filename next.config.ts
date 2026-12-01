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
      {
        source: "/Dual-UUVSystemResearch.pdf",
        destination: "/papers/dual-uuv-system-research.pdf",
        permanent: true,
      },
      {
        source: "/Statistical_Data_Analysis_Report_final%20(1).pdf",
        destination: "/papers/mobile-detox-sleep-quality.pdf",
        permanent: true,
      },
      {
        source: "/Tushar%20Jain_internship_%20InnoByte%20Services.pdf",
        destination: "/certificates/innobyte-internship-2026.pdf",
        permanent: true,
      },
      {
        source: "/Certificate_Tushar%20Jain_MITS-DU-202608-00357.pdf",
        destination: "/certificates/hackmatrix-2026.pdf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
