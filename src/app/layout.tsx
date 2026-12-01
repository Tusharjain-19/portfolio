import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import ShopShutterLoader from "@/components/ShopShutterLoader";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "@/hooks/useTheme";
import StructuredData from "@/components/StructuredData";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.tusharjain.in"),
  title: {
    default: "Tushar Jain | CSBS Undergraduate & Product Builder",
    template: "%s | Tushar Jain",
  },
  description:
    "CSBS undergraduate at BMSCE Bengaluru (CGPA 9.12). Full-stack developer & product builder behind Jaipur Ride (2,000+ downloads), Namma Ride, Billing Pro POS, Deploy MCP, and PulsePredict. Open to Summer 2027 SWE & product internships.",
  keywords: [
    "Tushar Jain",
    "Tushar Jain BMSCE",
    "Tushar Jain Bengaluru",
    "Tushar Jain Jaipur",
    "Tushar Jain portfolio",
    "BMSCE CSBS undergraduate",
    "Software Engineering Intern Bengaluru",
    "Summer 2027 SWE Intern India",
    "Product Engineering Intern India",
    "Full-Stack Developer Next.js React TypeScript",
    "Node.js Express PostgreSQL Supabase Developer",
    "Java Backend Developer",
    "Android Play Store Developer India",
    "Model Context Protocol MCP Developer",
    "POS Software UPI Razorpay Developer",
    "ESP32 BLE IoT Developer",
    "Jaipur Ride",
    "Namma Ride",
    "Billing Pro POS",
    "RestaurantOS",
    "Invoice Pro",
    "Galla billing suite",
    "NotesCSBS",
    "PulsePredict",
    "Deploy MCP",
    "Split-Payment System",
  ],
  authors: [{ name: "Tushar Jain", url: "https://www.tusharjain.in" }],
  creator: "Tushar Jain",
  publisher: "Tushar Jain",
  alternates: {
    canonical: "https://www.tusharjain.in/",
    types: {
      "text/plain": "/llms.txt",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Tushar Jain | CSBS Undergraduate & Product Builder",
    description:
      "CSBS undergraduate at BMSCE Bengaluru (CGPA 9.12). Builder of Jaipur Ride, Namma Ride, PulsePredict, and Billing Pro POS.",
    url: "https://www.tusharjain.in",
    siteName: "Tushar Jain",
    images: [
      {
        url: "/images/projects/jaipur-ride-poster.png",
        width: 1200,
        height: 630,
        alt: "Tushar Jain | Product Builder Portfolio",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tushar Jain | CSBS Undergraduate & Product Builder",
    description:
      "CSBS undergraduate at BMSCE Bengaluru (CGPA 9.12). Builder of Jaipur Ride, Namma Ride, PulsePredict, and Billing Pro POS.",
    images: ["/images/projects/jaipur-ride-poster.png"],
  },
  verification: {
    google: "ymbVHAYENYHPBoHYqGZGjpqKBCY3_fOdkr3Wn4YNigU",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF7" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0F0E" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light" data-theme="light">
      <body
        suppressHydrationWarning
        className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased bg-(--bg) text-(--ink) font-body min-h-screen flex flex-col`}
      >
        <ThemeProvider>
          <StructuredData />
          <MotionConfig reducedMotion="user">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-[8px] focus:bg-(--accent) focus:text-white focus:text-sm focus:font-medium"
            >
              Skip to content
            </a>
            <Cursor />
            <ShopShutterLoader />
            <Navbar />
            <div id="main-content" className="pt-20 sm:pt-22 flex-1 flex flex-col">
              {children}
              {modal}
            </div>
            <Footer />
          </MotionConfig>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
