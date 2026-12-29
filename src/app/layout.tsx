import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, Noto_Sans_Devanagari } from "next/font/google";
import { SITE_CONFIG } from "@/config/site";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { AnnouncementPopup } from "@/components/AnnouncementPopup";
import { PrakashSahayak } from "@/components/PrakashSahayak";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#061B3A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Prakash Kunj Education Institute | Coaching in Rohini Sector 1, Delhi",
    template: "%s",
  },
  description:
    "Maths, Science and Accounts coaching at C-185, Avantika, Rohini Sector-1, Delhi. Class VI–VIII (all subjects), IX–X (Maths & Science), XI–XII (Maths, Science & Accounts) and home tuition.",
  keywords: [
    "coaching in Rohini Sector 1",
    "tuition in Avantika Rohini",
    "home tuition Rohini",
    "Class 10 tuition Rohini",
    "Prakash Kunj Education Institute",
    "Pankaj Kumar tuition Rohini",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.name,
    title: "Prakash Kunj Education Institute | Avantika, Rohini Sector-1",
    description:
      "Tuition in Avantika, Rohini Sector-1, Delhi for Classes VI–XII and home tuition. Guided by Pankaj Kumar.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prakash Kunj Education Institute | Rohini Sector-1",
    description:
      "Class VI–VIII, IX–X Maths & Science, XI–XII Maths, Science & Accounts plus home tuition in Rohini.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${devanagari.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-paper text-ink-deep">
        <JsonLd />
        <LanguageProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <StickyMobileBar />
          <AnnouncementPopup />
          <PrakashSahayak />
        </LanguageProvider>
      </body>
    </html>
  );
}
