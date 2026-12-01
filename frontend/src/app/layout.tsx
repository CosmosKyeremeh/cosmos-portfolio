import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const sans = localFont({ src: "./fonts/manrope-normal.woff2", weight: "200 800", variable: "--font-sans", display: "swap", fallback: ["Arial", "sans-serif"] });
const display = localFont({
  src: [
    { path: "./fonts/instrument-serif-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-display", display: "swap", fallback: ["Georgia", "serif"], adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: "Cosmos Kyeremeh · Thoughtful software, human experiences", template: "%s · Cosmos Kyeremeh" },
  description: "Cosmos Kyeremeh, Computer Science & Engineering student at UMaT. Building web products with a focus on frontend engineering and the people using them.",
  authors: [{ name: "Cosmos Kyeremeh" }],
  openGraph: {
    title: "Cosmos Kyeremeh · Frontend-focused builder",
    description: "Thoughtful software. Human experiences. Explore my projects, process, and experiments.",
    type: "website",
    locale: "en_GH",
    siteName: "Cosmos Kyeremeh",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${display.variable}`}>
      <body id="top">
        <a className="skip-link" href="#main-content">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
