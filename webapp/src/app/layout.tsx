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
  title: "Idea Weaver Studio",
  description:
    "Generate magnetic creative blueprints by remixing moods, mediums, and story beats inside the Idea Weaver studio.",
  openGraph: {
    title: "Idea Weaver Studio",
    description:
      "Compose immersive concepts on demand with mood-driven prompts, palette guidance, and storytelling highlights.",
    url: "https://agentic-88fa32fe.vercel.app",
    siteName: "Idea Weaver Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Idea Weaver Studio",
    description:
      "A creative playground for mixing moods, mediums, and story beats into fresh concepts.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
