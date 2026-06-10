import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import WhatsAppWidget from "@/components/ui/WhatsAppWidget";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "SAHA COMPANY LIMITED | Fast & Reliable Delivery in Tamale",
  description:
    "SAHA connects households, students, and businesses with convenient water, food, and essentials delivery services in Tamale. Fast. Reliable. Local.",
  keywords: [
    "delivery Tamale",
    "water delivery",
    "food delivery Tamale",
    "SAHA delivery",
    "household errands Tamale",
    "Ghana delivery service",
  ],
  openGraph: {
    title: "SAHA COMPANY LIMITED | Convenient Delivery for Modern Communities",
    description:
      "Fast and reliable household delivery services in Tamale — water, food, groceries and more.",
    type: "website",
    locale: "en_GH",
    siteName: "SAHA COMPANY LIMITED",
  },
  twitter: {
    card: "summary_large_image",
    title: "SAHA COMPANY LIMITED | Delivery in Tamale",
    description: "Convenient delivery for modern communities.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F172A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full antialiased font-sans bg-brand-dark text-brand-white">
        {children}
        {/* ── Global floating WhatsApp widget — persists across all sections ── */}
        <WhatsAppWidget />
      </body>
    </html>
  );
}
