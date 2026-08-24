import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LocationBadge from "@/components/LocationBadge";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sunkool.in"),
  title: "Car Window Film in Nagpur | SUNKOOL",
  description:
    "Looking for car window film in Nagpur? SUNKOOL nano-ceramic films help reduce heat, glare and UV exposure while maintaining clarity and signal-safe performance. Get a film recommendation.",
  keywords: [
    "Car Window Film in Nagpur",
    "Car window film Nagpur",
    "Window film Nagpur",
    "Ceramic window film Nagpur",
    "Nano ceramic film Nagpur",
    "Car heat protection film Nagpur",
    "Car window tint Nagpur",
    "UV protection car film Nagpur",
    "Car sun control film Nagpur",
    "Automotive window film Nagpur",
    "Heat rejection film for cars Nagpur",
    "Car glass film Nagpur",
    "Best car window film in Nagpur",
  ],
  alternates: {
    canonical: "/window-film/nagpur",
  },
  openGraph: {
    title: "Car Window Film in Nagpur | SUNKOOL",
    description:
      "Looking for car window film in Nagpur? SUNKOOL nano-ceramic films help reduce heat, glare and UV exposure while maintaining clarity and signal-safe performance.",
    url: "/window-film/nagpur",
    siteName: "SUNKOOL",
    images: ["/images/nagpur-hero.png"],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Car Window Film in Nagpur | SUNKOOL",
    description:
      "SUNKOOL nano-ceramic films help reduce heat, glare and UV exposure on Nagpur roads while maintaining clarity and signal-safe performance.",
    images: ["/images/nagpur-hero.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`}>
      <body className="min-h-full bg-void text-silver-soft">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <LocationBadge />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
