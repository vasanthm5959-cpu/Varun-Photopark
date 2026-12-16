import type { Metadata } from "next";
import { Inter, Instrument_Serif, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { QuoteProvider } from "@/components/QuoteProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { business } from "@/content/site";
import "lenis/dist/lenis.css";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: business.name,
  description: business.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${inter.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-dark-surface font-body text-dark-on-surface antialiased">
        {/* Scroll-reveal content starts hidden; without JS, show it. */}
        <noscript>
          <style>{`[style*="opacity: 0"],[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionProvider>
          <QuoteProvider>
            <SmoothScroll />
            <a
              href="#main"
              className="sr-only z-[60] rounded-full bg-paper-white px-gutter-lg py-gutter-sm font-label text-label-lg text-ink-black focus:not-sr-only focus:fixed focus:left-gutter-md focus:top-gutter-md"
            >
              Skip to content
            </a>
            <Navbar />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
          </QuoteProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
