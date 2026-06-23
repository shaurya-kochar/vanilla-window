import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "Vanilla Window | Where Art Meets Flavour",
    template: "%s | Vanilla Window",
  },
  description:
    "Vanilla Window is a luxury patisserie where every creation is a work of art — handcrafted with the finest ingredients, presented with elegance, savoured with emotion.",
  keywords: [
    "luxury patisserie",
    "artisanal cakes",
    "celebration cakes",
    "premium bakery",
    "handcrafted pastries",
    "wedding cakes",
    "Vanilla Window",
  ],
  openGraph: {
    title: "Vanilla Window | Where Art Meets Flavour",
    description:
      "A luxury patisserie where every creation is a work of art.",
    type: "website",
    locale: "en_IN",
    siteName: "Vanilla Window",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen flex flex-col bg-vanilla text-charcoal">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
