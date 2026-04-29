import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/shell/Header";
import { Footer } from "@/components/shell/Footer";
import { SmoothScroll } from "@/components/shell/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Liudmila Kiriaku — Compliance, GRC & AI-tomation",
  description:
    "Liudmila Kiriaku — a Compliance and GRC expert with 16+ years of hands-on experience, applying AI and automation to build systems that serve businesses, meet regulatory expectations, and set new standards.",
  metadataBase: new URL("https://liudmilakiriaku.com"),
  openGraph: {
    title: "Liudmila Kiriaku — Compliance, GRC & AI-tomation",
    description:
      "Compliance & GRC expert. AI Use Policy strategist. Building smarter systems for regulated businesses.",
    type: "website",
    locale: "en",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="overflow-x-hidden bg-paper text-ink">
        <SmoothScroll>
          <Header />
          <main className="overflow-x-hidden w-full max-w-full">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
