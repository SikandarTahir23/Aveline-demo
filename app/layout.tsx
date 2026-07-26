import type { Metadata } from "next";
import { Bodoni_Moda, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { ReviewsTab } from "@/components/reviews/ReviewsTab";

// Display: high-contrast editorial serif — H1/H2 and product names only (§1)
const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  display: "swap",
  // Next has no built-in fallback metrics for Bodoni Moda, which otherwise logs
  // "Failed to find font override values" on every build. Disable the automatic
  // adjustment and name an explicit serif fallback so there's no console noise.
  adjustFontFallback: false,
  fallback: ["Georgia", "Times New Roman", "serif"],
});

// Body / UI (§1)
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AVELINE — Considered design. Uncompromising craft.",
  description:
    "AVELINE — a luxury fashion house. Outerwear, tailoring, dresses, knitwear, and accessories, cut from considered materials.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bodoniModa.variable} ${inter.variable} bg-noir text-bone font-body antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
        {/* Cart drawer overlays every route; self-gates on its own open state. */}
        <CartDrawer />
        {/* Sitewide reviews tab + modal (§6.4); self-gates on its own open state. */}
        <ReviewsTab />
      </body>
    </html>
  );
}
