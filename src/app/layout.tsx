import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { RegisterSW } from "@/components/RegisterSW";
import { ScrollProgress } from "@/components/magicui/scroll-progress";
import { DotPattern } from "@/components/magicui/dot-pattern";
import "./globals.css";

// Fonts ship with the repo (latin subsets), so builds never depend on reaching Google Fonts.
const display = localFont({ variable: "--font-display", display: "swap", src: [{ path: "./fonts/SpaceGrotesk-normal.woff2", weight: "300 700", style: "normal" }] });
const body = localFont({ variable: "--font-body", display: "swap", src: [{ path: "./fonts/Inter-normal.woff2", weight: "100 900", style: "normal" }] });
const mono = localFont({ variable: "--font-code", display: "swap", src: [{ path: "./fonts/JetBrainsMono-normal.woff2", weight: "100 800", style: "normal" }] });

export const metadata: Metadata = {
  title: { default: "PixelScam", template: "%s · PixelScam" },
  description: "Paste any link from an SMS, WhatsApp or email. See where it really goes, whether it is a scam, and what to do next. By team Pixel Pirates.",
};

export const viewport: Viewport = { themeColor: "#04121A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="min-h-dvh">
        <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
          <DotPattern width={22} height={22} cr={1} className="text-border [mask-image:radial-gradient(70%_55%_at_50%_0%,#000,transparent)]" />
          <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_80%_0%,rgb(52_211_153/.12),transparent_70%),radial-gradient(50%_40%_at_0%_30%,rgb(34_211_238/.08),transparent_70%)]" />
        </div>
        <ScrollProgress className="top-0" />
        <RegisterSW />
        <div className="relative z-10">
          <Nav />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
