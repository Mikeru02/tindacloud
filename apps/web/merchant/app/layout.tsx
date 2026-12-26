import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import localFont from "next/font/local"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fredoka = localFont({
  src: [
    {
      path: "./fonts/Fredoka-VariableFont_wdth,wght.ttf",
      weight: "400",
      style: "normal"
    }
  ],
  variable: "--font-fredoka"
})

export const metadata: Metadata = {
  title: "TindaCloud - Merchant",
  description: "TindaCloud Merchant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className={`min-h-full flex flex-col h-screen ${fredoka.className}`}>{children}</body>
    </html>
  );
}
