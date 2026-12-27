import type { Metadata, Viewport } from "next";
import { Barlow, Plus_Jakarta_Sans } from "next/font/google";
import ConversionClickTracker from "@/components/ConversionClickTracker";
import GoogleTag from "@/components/GoogleTag";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MobileStickyBar from "@/components/MobileStickyBar";
import { QuoteSelectionProvider } from "@/components/QuoteSelectionContext";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import { site } from "@/data/site";
import "./globals.css";

const heading = Barlow({
  variable: "--font-barlow",
  weight: ["600", "700", "800"],
  subsets: ["latin", "latin-ext"],
});

const sans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: site.businessLegalName,
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: site.businessLegalName,
  },
  // TODO: 5. Adım'da public/og-image.png 1200x630 eklenecek.
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0B1B2B",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      data-scroll-behavior="smooth"
      className={`${heading.variable} ${sans.variable} antialiased`}
    >
      <body className="bg-background font-sans text-navy">
        <ScrollProgressBar />
        <Header />
        <QuoteSelectionProvider>
          {children}
          <Footer />
          <MobileStickyBar />
        </QuoteSelectionProvider>
        <GoogleTag />
        <ConversionClickTracker />
      </body>
    </html>
  );
}
