import Link from "next/link";
import { orderSeo, pageMetadata } from "@/lib/seo";
import { servicePageStructuredData } from "@/lib/structured-data";
import StructuredData from "@/components/StructuredData";
import SiteHeader from "@/components/SiteHeader";
import OrderForm from "@/components/OrderForm";

export const metadata = pageMetadata(
  orderSeo.title,
  orderSeo.description,
  "/order",
  "/social/order.jpg",
);

export default function OrderPage() {
  return <>
    <StructuredData id="order-structured-data" data={servicePageStructuredData("/order", orderSeo.title, orderSeo.description)}/>
    <Link className="skip-link" href="#main">Перейти к заявке</Link>
    <SiteHeader/>
    <main id="main" className="container order-page">
      <Link className="back-link" href="/">← На главную</Link>
      <OrderForm/>
    </main>
  </>;
}
