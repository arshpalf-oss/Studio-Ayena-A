import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { CartDrawer } from "@/components/cart-drawer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: {
    default: "Studio Ayena — Mirrors of Consequence",
    template: "%s · Studio Ayena",
  },
  description:
    "Studio Ayena is a London mirror atelier since 1974. Antique, luxury and modern mirrors, hand-gilded in small editions, plus fully bespoke commissions for homes, mansions and castles.",
  keywords: [
    "luxury mirrors",
    "antique mirrors",
    "bespoke mirrors",
    "decorative mirrors",
    "gilded mirror",
    "Studio Ayena",
  ],
  openGraph: {
    title: "Studio Ayena — Mirrors of Consequence",
    description:
      "Hand-gilded antique, modern and bespoke mirrors for houses with history. Made in London since 1974.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://images.pexels.com" />
        <meta name="theme-color" content="#fbf8f2" />
      </head>
      <body className="bg-cream text-ink antialiased">
        <CartProvider>
          <SiteHeader />
          <main className="min-h-[60vh]">{children}</main>
          <SiteFooter />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
