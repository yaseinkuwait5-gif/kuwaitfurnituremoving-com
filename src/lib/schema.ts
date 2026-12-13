import { areas, business } from "@/lib/moving";
import { siteUrl } from "@/lib/seo";

export type FaqItem = { q: string; a: string };
const businessId = `${siteUrl}/#business`;

export const businessNode = {
  "@type": "MovingCompany",
  "@id": businessId,
  name: "الحسن والحسين لنقل العفش",
  url: `${siteUrl}/`,
  telephone: `+${business.internationalPhone}`,
  email: "Yaseinkuwait5@gmail.com",
  priceRange: `من ${business.startingPrice} د.ك`,
  address: { "@type": "PostalAddress", streetAddress: "15 شارع تونس", addressLocality: "حولي", addressCountry: "KW" },
  geo: { "@type": "GeoCoordinates", latitude: 29.3375, longitude: 48.0286 },
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "194", bestRating: "5", worstRating: "1" },
  areaServed: areas.map(name => ({ "@type": "AdministrativeArea", name })),
  openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "00:00", closes: "23:59" },
  sameAs: ["https://www.facebook.com/naqlafshq8", "https://youtube.com/@naqlafshnasthi"],
};

export const websiteNode = { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: `${siteUrl}/`, name: "الحسن والحسين لنقل العفش", inLanguage: "ar", publisher: { "@id": businessId } };

export function breadcrumbNode(items: { name: string; url: string }[]) {
  return { "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: item.url })) };
}

export function articleNode(page: { title: string; description: string; url: string; date: string; image?: string }) {
  return { "@type": "Article", "@id": `${page.url}#article`, headline: page.title, description: page.description, url: page.url, mainEntityOfPage: page.url, datePublished: page.date, dateModified: page.date, inLanguage: "ar", ...(page.image ? { image: [page.image] } : {}), author: { "@id": businessId }, publisher: { "@id": businessId } };
}

export function serviceNode(service: { name: string; description: string; url: string }) {
  return { "@type": "Service", "@id": `${service.url}#service`, name: service.name, serviceType: "نقل عفش", description: service.description, url: service.url, provider: { "@id": businessId }, areaServed: { "@type": "Country", name: "الكويت" }, availableChannel: { "@type": "ServiceChannel", servicePhone: { "@type": "ContactPoint", telephone: `+${business.internationalPhone}`, contactType: "customer service", availableLanguage: ["ar", "en"] } } };
}

export function faqNode(faq: FaqItem[]) {
  return { "@type": "FAQPage", mainEntity: faq.map(item => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) };
}

export function jsonLd(graph: object[]) {
  return { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) };
}
