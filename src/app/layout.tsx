import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import "./pisaka.css";
import "./hero.css";
import "./work-video.css";
import { homeSeo, searchPhrases, siteUrl } from "@/lib/seo";
import { siteStructuredData } from "@/lib/structured-data";
import StructuredData from "@/components/StructuredData";
const manrope = localFont({ src: "./fonts/Manrope.ttf", variable: "--font-manrope", display: "swap", weight: "200 800" });
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: homeSeo.title,
  description: homeSeo.description,
  keywords: searchPhrases,
  applicationName: "pisaka",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru" className={manrope.variable}><body><StructuredData id="site-structured-data" data={siteStructuredData}/>{children}<Analytics /></body></html>;
}
