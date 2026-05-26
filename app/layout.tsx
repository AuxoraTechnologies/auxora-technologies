import type { Metadata, Viewport } from "next";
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
  title: "Auxora Technologies — AI Product Lab",
  description:
    "Auxora Technologies is an AI Product Lab building software ventures with AI-assisted development tools like Cursor, rapid experimentation, and modern engineering.",
  keywords: [
    "AI Product Lab",
    "AI Venture Studio",
    "Generative AI",
    "Software Ventures",
    "AI-Assisted Development",
  ],
  openGraph: {
    title: "Auxora Technologies — AI Product Lab",
    description:
      "Building software ventures with AI-assisted development. An AI Product Lab for the next generation.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#030712",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
