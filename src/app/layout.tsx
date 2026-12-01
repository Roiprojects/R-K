import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchModal } from "@/components/SearchModal";
import { ToastBanner } from "@/components/ToastBanner";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { ScrollProgressBar, AtelierPreloader } from "@/components/MotionPrimitives";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "R & K ATELIER — Luxury Fashion, Leather Goods, Footwear & Textiles",
    template: "%s | R & K ATELIER",
  },
  description:
    "Discover R & K ATELIER — timeless luxury fashion, structured leather goods, sculpted footwear, fine textiles, and fashion accessories crafted for the discerning.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: {
    title: "R & K ATELIER — Crafted for the Discerning",
    description:
      "Luxury leather goods, tailored apparel, sculpted footwear, fine textiles & accessories.",
    type: "website",
    siteName: "R & K ATELIER",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#191511] selection:bg-[#D4BE8C]/35 selection:text-[#0B0B0B]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[#0B0B0B] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest focus:text-[#D4BE8C]"
        >
          Skip to main content
        </a>
        <ScrollProgressBar />
        <AtelierPreloader />
        <SmoothScrollProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <SearchModal />
          <ToastBanner />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
