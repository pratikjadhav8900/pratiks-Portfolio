import type { Metadata } from "next";
import { DM_Mono, Instrument_Serif, Syne } from "next/font/google";
import "./globals.css";
import "@/components/portfolio.css";
import "@/components/showcase.css";

// Stops at 700 on purpose: Syne 800 is a different, very wide and flat design that looks squashed.
const syne = Syne({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-syne" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});
const dmMono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-dm-mono" });

export const metadata: Metadata = {
  title: "Pratik Jadhav — Digital Products & Software",
  description: "Portfolio of Pratik Jadhav — digital products, software and web experiences.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${syne.variable} ${instrument.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}