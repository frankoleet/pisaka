import SiteHeader from "@/components/SiteHeader";
import HomeMotion from "@/components/HomeMotion";
import HeroArt from "@/components/HeroArt";
import WorkExamples from "@/components/WorkExamples";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import { siteConfig, tariff } from "@/lib/config";
import { formatSom } from "@/lib/pricing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "СРС и конспекты в Бишкеке на заказ | pisaka",
  `Рукописные СРС и конспекты в Бишкеке по вашей теме и материалам. ${tariff.pricePerSheet} сом за лист А4. Примеры работ, расчёт стоимости и оформление заказа онлайн.`,
  "/",
);
const benefits = [
  { icon: "book", color: "orange", title: "По вашей теме", text: "Пишем по вашим материалам и заданию" },
  { icon: "check", color: "purple", title: "Красивый почерк", text: "Аккуратно и разборчиво" },
  { icon: "paper", color: "blue", title: "Формат А4", text: "Готово к сдаче, без переделок" },
  { icon: "bolt", color: "green", title: "Срочность?", text: "Срочный заказ возможен" },
] as const;
const steps = [["Заявка", "Укажите тему и объём"], ["Согласование", "Уточним детали и срок"], ["Работа", "Подготовим СРС"], ["Выдача", "Передадим готовые листы"]];
export default function Home() {
  return <><HomeMotion/><a className="skip-link" href="#main">Перейти к содержимому</a><SiteHeader/>
    <main id="main" className="container"><section className="hero hero-showcase" aria-labelledby="hero-title"><div className="hero-copy"><p className="hero-kicker">Рукописные СРС и конспекты</p><h1 id="hero-title"><span>Ваша тема.</span><em>Наш почерк.</em></h1><p className="hero-subtitle">Составим СРС по вашей теме и материалам, аккуратно напишем на листах А4.</p><div className="hero-actions"><a className="button hero-cta" href="/order">Рассчитать стоимость</a><a className="hero-secondary" href="#examples">Посмотреть работы</a></div><div className="hero-pills"><span><Icon name="paper"/>{formatSom(tariff.pricePerSheet)} <span className="muted">/ лист А4</span></span><span><Icon name="bolt"/>Срочный заказ <strong>×{tariff.rushMultiplier}</strong></span></div></div><HeroArt videoSrc={siteConfig.heroVideo}/></section>
    <section id="benefits" className="benefits" aria-label="Наши преимущества">{benefits.map(item => <article className="benefit" key={item.title}><span className={"icon-tile " + item.color}><Icon name={item.icon}/></span><h2>{item.title}</h2><p>{item.text}</p></article>)}</section>
    <section id="how" className="how section"><div className="section-heading"><h2>Четыре шага. Всё просто.</h2></div><div className="steps">{steps.map(([title, text], i) => <article key={title}><span className="step-number">0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <WorkExamples/><Faq/></main><footer className="footer container"><div><a className="brand" href="#">{siteConfig.name}<span className="brand-dot">.</span></a><p>Тема ваша. Листы — наши.</p></div><div className="footer-links">{siteConfig.telegram ? <a href={siteConfig.telegram}>Telegram <Icon name="arrowUpRight"/></a> : <span>Telegram · скоро</span>}{siteConfig.whatsapp ? <a href={siteConfig.whatsapp}>WhatsApp <Icon name="arrowUpRight"/></a> : <span>WhatsApp · скоро</span>}</div><span className="footer-note">Составлено с заботой.<br/>Напечатано на машинке.</span></footer></>;
}
