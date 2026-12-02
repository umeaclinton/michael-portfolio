import type { Metadata, Viewport } from "next";
import "./globals.css";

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
    <html lang="en">
      <body className="font-sans antialiased bg-ink-0 text-ink-900 selection:bg-flare selection:text-white">
        {children}
      </body>
    </html>
  );
}
