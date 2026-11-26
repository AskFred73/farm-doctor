import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Farmer Voice AI",
    default: "Farmer Voice AI",
  },
  description:
    "Your Personal AI Farming Assistant. Agricultural voice support for Indian farmers in Odia, Hindi and English.",
  keywords: [
    "farmer voice ai",
    "agriculture",
    "farmer assistant",
    "odia",
    "hindi",
    "english",
    "odisha",
    "farming",
  ],
  openGraph: {
    title: "Farmer Voice AI - Your Personal AI Farming Assistant",
    description:
      "Agricultural voice support for Indian farmers in Odia, Hindi and English.",
    type: "website",
    locale: "en_IN",
    siteName: "Farmer Voice AI",
  },
};

export default function RootLayout({
  children,
}: React.PropsWithChildren) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
