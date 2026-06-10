import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { AdSenseScript } from "@/components/ads/adsense-script";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://mediaconvert.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MediaConvert — Download Videos & Music from Social Media",
    template: "%s | MediaConvert",
  },
  description:
    "Convert Facebook, Instagram, TikTok and YouTube links into MP3 or MP4 in seconds. Fast, free and no registration required.",
  keywords: [
    "video downloader",
    "mp3 converter",
    "mp4 downloader",
    "tiktok downloader",
    "youtube to mp3",
    "instagram reel downloader",
    "facebook video downloader",
  ],
  openGraph: {
    title: "MediaConvert — Download Videos & Music from Social Media",
    description:
      "Convert Facebook, Instagram, TikTok and YouTube links into MP3 or MP4 in seconds.",
    url: SITE_URL,
    siteName: "MediaConvert",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MediaConvert — Download Videos & Music from Social Media",
    description:
      "Convert Facebook, Instagram, TikTok and YouTube links into MP3 or MP4 in seconds.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster richColors position="top-center" />
          <AdSenseScript />
        </ThemeProvider>
      </body>
    </html>
  );
}
