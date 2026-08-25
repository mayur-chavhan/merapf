import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Toaster } from "@/components/ui/toaster";
import { Ux4gRuntime } from "@/components/ux4g-runtime";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MeraPF — Your PF, Pension & Insurance, One App",
  description:
    "MeraPF reimagines the EPFO Member Portal — simple, clear, AI-guided PF, Pension, and EDLI Insurance for Indian salaried workers. Mock data, not real EPFO.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1877F2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${notoSansDevanagari.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Purged UX4G stylesheet — see scripts/purge-ux4g-css.mjs and
            .scratch/009-ux4g-integration-spike.md. Not the vendor package's
            own styles.css export (7.8MB, unpurged, ships every icon variant
            and a redundant font family). */}
        <link rel="stylesheet" href="/vendor/ux4g.purged.css" />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        <Ux4gRuntime />
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
