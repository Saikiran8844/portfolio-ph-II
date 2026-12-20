import type { Metadata } from "next";
import { Poppins, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { BASE_URL, OG_IMAGE, PUBLIC_TITLE } from "@/lib/constants";
import LenisWrapper from "@/providers/lenis-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import FooterSection from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import StructuredData from "@/components/common/structured-data";
import Analytics from "@/components/common/analytics";
import ConsoleLog from "@/components/common/console-log";
import CustomCursor from "@/components/ui/custom-cursor";
import { MotionProvider } from "@/providers/motion-provider";
import { Toaster } from "sonner";

// adjustFontFallback: false prevents Next.js from emitting an empty
// <meta name="next-size-adjust" content=""> tag when fallback metrics aren't used.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  adjustFontFallback: false,
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-accent",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  adjustFontFallback: false,
});

const googleVerification =
  process.env.GOOGLE_SITE_VERIFICATION ||
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

const SITE_DESCRIPTION =
  "Saikiran Nannapaneni — Software Engineer: Java/Spring Boot, Shopify & AI tooling. Building backend microservices, Shopify storefronts, and full-stack web applications from New Delhi, India.";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `Saikiran Nannapaneni — ${PUBLIC_TITLE}`,
    template: "%s | Saikiran Nannapaneni",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Saikiran Nannapaneni",
    "Software Engineer",
    "Java",
    "Spring Boot",
    "Microservices",
    "Shopify",
    "Liquid",
    "AI tooling",
    "Model Context Protocol",
    "MCP",
    "Next.js",
    "React",
    "TypeScript",
    "New Delhi",
  ],
  authors: [{ name: "Saikiran Nannapaneni", url: BASE_URL }],
  creator: "Saikiran Nannapaneni",
  publisher: "Saikiran Nannapaneni",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    title: `Saikiran Nannapaneni — ${PUBLIC_TITLE}`,
    description: SITE_DESCRIPTION,
    siteName: "Saikiran Nannapaneni",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `Saikiran Nannapaneni — ${PUBLIC_TITLE}`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Saikiran Nannapaneni — ${PUBLIC_TITLE}`,
    description: SITE_DESCRIPTION,
    creator: "@Saikiran8844",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `Saikiran Nannapaneni — ${PUBLIC_TITLE}`,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon" },
      { url: "/md-red-logo.svg", type: "image/svg+xml" },
    ],
    shortcut: "/md-red-logo.svg",
    apple: "/md-red-logo.svg",
  },
  manifest: "/manifest.webmanifest",
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
    : {}),
  alternates: {
    canonical: BASE_URL,
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${poppins.variable} ${cormorantGaramond.variable} antialiased mx-auto`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          Skip to main content
        </a>
        <StructuredData />
        <Analytics />
        <CustomCursor />
        <ConsoleLog />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Toaster richColors closeButton position="top-right" />
          <MotionProvider>
            <LenisWrapper>
              <Navbar />
              <main id="main-content" tabIndex={-1} className="focus:outline-none">
                {children}
              </main>
              <FooterSection />
            </LenisWrapper>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
