import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-display-var",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-sans-var",
  subsets: ["latin", "latin-ext", "cyrillic"],
  display: "swap",
});

// ||: CI'da değişken boş string gelirse de varsayılana düşsün (?? düşmez)
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://manavgatbutik.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Manavgat Butik",
  description: "Manavgat'ın kalbinden seçilmiş koleksiyonlar.",
  openGraph: {
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Manavgat Butik",
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${playfair.variable} ${montserrat.variable}`} data-scroll-behavior="smooth">
      <body className="bg-bone text-ink flex min-h-screen flex-col">{children}</body>
    </html>
  );
}
