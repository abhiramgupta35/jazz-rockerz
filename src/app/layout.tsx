import type { Metadata, Viewport } from "next";
import { Barlow } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SiteBackground } from "@/components/layout/SiteBackground";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyMobileCTA } from "@/components/layout/StickyMobileCTA";
import { FreeTrialModal } from "@/components/forms/FreeTrialModal";
import { BrochureModal } from "@/components/modals/BrochureModal";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { ModalProvider } from "@/context/ModalContext";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-barlow",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#2B3582",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://jazzrockers.ae"),
  title: "jazzrockers | Dance, Music, Gymnastics & Fine Arts Academy in Dubai",
  description:
    "The UAE's Leading Academy for Dance, Music, Gymnastics & Fine Arts. 20+ professional programs for ages 2.5+. Book your FREE trial class across 5 Dubai studios today!",
  keywords: [
    "jazzrockers Dubai",
    "dance classes dubai",
    "music classes dubai",
    "gymnastics for kids dubai",
    "fine arts classes dubai",
    "ballet classes dubai",
    "hip hop dance dubai",
    "piano lessons dubai",
    "free trial dance class dubai",
  ],
  authors: [{ name: "jazzrockers Academy" }],
  icons: {
    icon: "/images/jazz-logo.webp",
  },
  openGraph: {
    title: "jazzrockers | Dance, Music, Gymnastics & Fine Arts Academy in Dubai",
    description:
      "Discover your child's hidden talent with jazzrockers. 20+ programs, certified coaches, and international performance opportunities in Dubai.",
    url: "https://jazzrockers.ae",
    siteName: "jazzrockers Academy",
    images: [
      {
        url: "/images/dance.webp",
        width: 1200,
        height: 630,
        alt: "jazzrockers Performing Arts Academy",
      },
    ],
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "jazzrockers | Dance, Music, Gymnastics & Fine Arts Academy",
    description:
      "20+ professional programs, certified coaches, and state-of-the-art studios across Dubai. Book a free trial today!",
    images: ["/images/dance.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={barlow.variable} suppressHydrationWarning>
      <body className="font-sans antialiased min-h-screen text-brand-dark selection:bg-brand-primary selection:text-white relative bg-[#FBFBFE]" suppressHydrationWarning>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PCDQRSG7"
          strategy="afterInteractive"
        />
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <SiteBackground />
        <ModalProvider>
          <div className="relative z-10 flex flex-col min-h-screen justify-between">
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
            <StickyMobileCTA />
            <FloatingWhatsApp />
            <FreeTrialModal />
            <BrochureModal />
          </div>
        </ModalProvider>
      </body>
    </html>
  );
}
