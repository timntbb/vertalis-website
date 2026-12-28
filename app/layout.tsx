import ScrollReveals from "@/components/ScrollReveals";
import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif, Geist_Mono } from "next/font/google";
import Script from "next/script";
import AnalyticsEvents from "@/components/AnalyticsEvents";
import { Header } from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

const isProduction = process.env.VERCEL_ENV === "production";

const geistSans = DM_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const displaySerif = Instrument_Serif({
  variable: "--font-display",
  weight: "400",
  style: "italic",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...(!isProduction
    ? { robots: { index: false, follow: false } }
    : {}),
  metadataBase: new URL("https://vertalislegal.com"),
  title: "Frisco Business Attorney for Growing Companies | Vertalis",
  description:
    "Frisco business attorney Tim Nichols advises North Texas founders and business owners on LLCs, contracts, hiring, growth and commercial disputes.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    ...sharedOpenGraph,
    url: "/",
    type: "website",
  },
  twitter: {
    ...sharedTwitter,
    card: "summary_large_image",
  },
  icons: {
    icon: [{ url: "/icon.png?v=2", type: "image/png" }],
    shortcut: [{ url: "/icon.png?v=2" }],
    apple: [{ url: "/icon.png?v=2" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="business-profile-verification" content="7TIqT6LC7BSXjn2sflS2z2jKHAo2Pyd_Iy_zSr_3UVs" />
        {isProduction && <>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-FJRW82VFMM"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-FJRW82VFMM');
          `}
        </Script>
        </>}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${displaySerif.variable} pt-[76px] antialiased lg:pt-[84px]`}
      >
        {isProduction && <AnalyticsEvents />}
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Header />
        {children}
        <SiteFooter />
        <ScrollReveals />
      </body>
    </html>
  );
}
