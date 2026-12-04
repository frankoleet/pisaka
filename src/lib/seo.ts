import type { Metadata } from "next";
import { tariff } from "./config";
import { PAY_NOW_DISCOUNT_PERCENT } from "./pricing";

export const siteUrl = "https://pisaka.team";

export const searchPhrases = [
  "СРС на заказ в Бишкеке",
  "рукописные СРС",
  "конспекты на заказ в Бишкеке",
  "срочные СРС в Бишкеке",
];

export const homeSeo = {
  title: `СРС и конспекты на заказ в Бишкеке — ${tariff.pricePerSheet} сом/лист | pisaka`,
  description: `Рукописные СРС и конспекты на заказ в Бишкеке — ${tariff.pricePerSheet} сом за лист А4. Подготовка по вашей теме и материалам. Примеры работ и заявка без предоплаты.`,
};

export const orderSeo = {
  title: "Заказать СРС и конспект в Бишкеке — расчёт цены | pisaka",
  description: `Рассчитайте стоимость СРС или конспекта в Бишкеке: ${tariff.pricePerSheet} сом за лист А4. Оставьте заявку без предоплаты или оплатите сразу со скидкой ${PAY_NOW_DISCOUNT_PERCENT}%.`,
};

export function pageMetadata(title: string, description: string, path: string, image = "/social/home.jpg"): Metadata {
  const url = new URL(path, siteUrl).href;
  const images = [{ url: image, width: 1200, height: 630, alt: "pisaka — рукописные СРС и конспекты на А4 в Бишкеке" }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "ru_RU", siteName: "pisaka", url, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
