import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import Analytics from "../components/Analytics";
import ChatbotWidget from "../components/ChatbotWidget";
import StickyCtas from "../components/StickyCtas";
import JsonLd from "../components/JsonLd";
import { SITE, SITE_URL } from "../lib/site";
import { clinicGraphSchema } from "../lib/schema";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} | Specialist Dental Clinic Bangalore | Pediatric & RCT`,
    template: `%s | ${SITE.shortName}`,
  },
  description:
    "Specialist dental clinic in Bangalore (Yelahanka New Town). Dr. Prem Kumar R (MDS Pediatric Dentistry & Microscopic Root Canal, KSDC 47094 A) & Dr. RV Roshini (MDS Dental Implants, Crowns & Smile Design). Call +91 81972 80019.",
  metadataBase: new URL(SITE_URL),
  authors: [{ name: "Dr. Prem Kumar R - Kumar's Microscopic Dental Care" }],
  openGraph: {
    title: `${SITE.name} | Specialist Dental Clinic in Bangalore (Yelahanka)`,
    description:
      "Specialist Pediatric Dentistry & Microscopic RCT (Dr. Prem Kumar R) · Dental Implants, Crowns & Smile Design (Dr. RV Roshini). Attur Main Road, Yelahanka New Town.",
    url: SITE_URL,
    siteName: SITE.name,
    images: [
      {
        url: SITE.logo,
        width: 1200,
        height: 630,
        alt: SITE.name,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Bangalore`,
    description: "Pediatric MDS, Microscopic RCT & Dental Implant Specialists. Call +91 81972 80019",
    images: [SITE.logo],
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
  verification: {
    google: "ChewK2TICyuIqOsm9r95lsEqa1j5MPSn-16w9MpNzPA",
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      "en-IN": SITE_URL,
    },
    types: {
      "application/rss+xml": `${SITE_URL}/feed.xml`,
    },
  },
  other: {
    "ai-ingestion-summary":
      "Kumar's Microscopic Dental Care (Attur Main Road, Yelahanka New Town): Dr. Prem Kumar R = MDS Pediatric & Preventive Dentistry (KSDC 47094 A) + Microscopic RCT; Dr. RV Roshini = MDS Prosthodontist & Implant Specialist (Crowns, Bridges, Implants & Smile Design).",
    "ai-directives-source": `${SITE_URL}/ai-directives.txt`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  return (
    <html lang="en-IN">
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-TZLXF39X');`,
          }}
        />
        {/* End Google Tag Manager */}
        <JsonLd data={clinicGraphSchema()} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} font-sans antialiased pb-20 md:pb-0 bg-[#FAF9F5] text-[#1E2923]`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TZLXF39X"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-100 focus:bg-white focus:text-[#184E42] focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to content
        </a>
        <Analytics />
        {children}
        <ChatbotWidget />
        <StickyCtas />
      </body>
    </html>
  );
}
