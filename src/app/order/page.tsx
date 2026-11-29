import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { tariff } from "@/lib/config";
import SiteHeader from "@/components/SiteHeader";
import OrderForm from "@/components/OrderForm";

export const metadata = pageMetadata(
  "Заказать СРС в Бишкеке — расчёт стоимости | pisaka",
  `Закажите рукописную СРС в Бишкеке по своей теме. Укажите объём и рассчитайте стоимость: ${tariff.pricePerSheet} сом за лист А4, срочный заказ — ×${tariff.rushMultiplier}.`,
  "/order",
  "/social/order.jpg",
);

export default function OrderPage() {
  return <>
    <Link className="skip-link" href="#main">Перейти к заявке</Link>
    <SiteHeader/>
    <main id="main" className="container order-page">
      <Link className="back-link" href="/">← На главную</Link>
      <OrderForm/>
    </main>
  </>;
}
