import { siteConfig, tariff } from "./config";
import { calcPrice } from "./pricing";
import { siteUrl } from "./seo";

const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;
const telegramHandle = siteConfig.telegram.match(/^tg:\/\/resolve\?domain=([A-Za-z0-9_]+)$/)?.[1];
const telegramProfile = telegramHandle ? `https://t.me/${telegramHandle}` : siteConfig.telegram.startsWith("https://t.me/") ? siteConfig.telegram : undefined;
const serviceArea = {
  "@type": "City",
  name: "Бишкек",
  containedInPlace: { "@type": "Country", name: "Кыргызстан" },
};

export const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: siteConfig.name,
      url: `${siteUrl}/`,
      logo: `${siteUrl}/apple-icon`,
      description: "Сервис рукописных СРС и конспектов на заказ в Бишкеке.",
      ...(telegramProfile ? { sameAs: [telegramProfile] } : {}),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: siteConfig.name,
      url: `${siteUrl}/`,
      inLanguage: "ru",
      publisher: { "@id": organizationId },
    },
  ],
};

const services = [
  {
    id: "srs",
    name: "Рукописные СРС на заказ в Бишкеке",
    serviceType: "Подготовка и написание СРС на листах А4",
    description: siteConfig.includedServices,
  },
  {
    id: "notes",
    name: "Рукописные конспекты на заказ в Бишкеке",
    serviceType: "Подготовка и написание конспектов на листах А4",
    description: "Подготовка рукописных конспектов по теме, плану и материалам заказчика. Объём и оформление согласуем в WhatsApp.",
  },
];

export function servicePageStructuredData(path: string, title: string, description: string) {
  const url = new URL(path, siteUrl).href;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: "ru",
        isPartOf: { "@id": websiteId },
        about: services.map(service => ({ "@id": `${siteUrl}/#service-${service.id}` })),
      },
      ...services.map(service => ({
        "@type": "Service",
        "@id": `${siteUrl}/#service-${service.id}`,
        name: service.name,
        serviceType: service.serviceType,
        description: service.description,
        url: `${siteUrl}/`,
        provider: { "@id": organizationId },
        areaServed: serviceArea,
        offers: [false, true].map(urgent => {
          const price = calcPrice(1, urgent, tariff);
          return {
            "@type": "Offer",
            name: urgent ? "Срочный заказ — тариф за лист А4" : "Обычный заказ — тариф за лист А4",
            url: `${siteUrl}/order`,
            price,
            priceCurrency: "KGS",
            description: siteConfig.sheetDescription,
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price,
              priceCurrency: "KGS",
              unitText: "лист А4",
              referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitText: "лист А4" },
            },
          };
        }),
      })),
    ],
  };
}
