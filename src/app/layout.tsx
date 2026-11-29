import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import "./pisaka.css";
import "./hero.css";
import "./work-video.css";
import { siteUrl } from "@/lib/seo";
const manrope = localFont({ src: "./fonts/Manrope.ttf", variable: "--font-manrope", display: "swap", weight: "200 800" });
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "pisaka — СРС по вашей теме",
  description: "Составим СРС по вашей теме и напечатаем на А4. 45 сом за лист. Рассчитайте стоимость обычного или срочного заказа.",
  keywords: [
    "купить СРС в Бишкеке",
    "заказать СРС в Бишкеке",
    "СРС на заказ Бишкек",
    "рукописная СРС",
    "купить конспекты в Бишкеке",
    "купить конспект",
    "конспекты на заказ Бишкек",
    "рукописные конспекты",
  ],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru" className={manrope.variable}><body>{children}<Analytics /></body></html>;
}
