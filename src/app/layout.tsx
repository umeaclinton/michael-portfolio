import type { Metadata, Viewport } from "next";
import {
  Space_Grotesk,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const serifFont = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400"],
  style: ["italic"],
});

const sansFont = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600"],
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const viewport: Viewport = {
  themeColor: "#f2681c",
};

export const metadata: Metadata = {
  title: "Michael Udochukwu Odoemenam | Full-Stack & Systems Engineer",
  description:
    "Full-stack software engineer, CTO, quantitative systems builder, and automation architect based in Abuja, Nigeria.",
  openGraph: {
    title: "Michael Udochukwu Odoemenam | Full-Stack & Systems Engineer",
    description:
      "Production web platforms, quantitative trading infrastructure, and autonomous media pipelines.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${serifFont.variable} ${sansFont.variable} ${monoFont.variable}`}
    >
      <body className="font-sans antialiased bg-ink-0 text-ink-900 selection:bg-flare selection:text-white">
        {children}
      </body>
    </html>
  );
}
