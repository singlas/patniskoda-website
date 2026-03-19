import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Patni Skoda — Authorized Skoda Dealer in Nagpur",
  description:
    "Patni Skoda is an authorized Skoda dealership in Nagpur, Maharashtra. Explore Kushaq, Slavia, Kodiaq, Superb & Octavia. Book a test drive today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
