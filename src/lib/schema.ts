import { areas, business } from "@/lib/moving";
import { siteUrl } from "@/lib/seo";

export type FaqItem = { q: string; a: string };
const businessId = `${siteUrl}/#business`;

export const businessNode = {
  "@type": "MovingCompany",
  "@id": businessId,
  name: "نقل عفش الكويت الحسن والحسين",
  alternateName: ["الحسن والحسين لنقل العفش", "شركة نقل عفش الكويت 24 ساعة"],
  url: `${siteUrl}/`,
  logo: `${siteUrl}/logo.webp`,
  image: `${siteUrl}/logo.webp`,
  telephone: `+${business.internationalPhone}`,
  email: "Yaseinkuwait5@gmail.com",
  priceRange: "20 - 70 KWD",
  currenciesAccepted: "KWD",
  paymentAccepted: "Cash, K-Net",
  address: {
    "@type": "PostalAddress",
    streetAddress: "15 شارع تونس",
    addressLocality: "حولي",
    addressCountry: "KW",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 29.3375,
    longitude: 48.0286,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "194",
    bestRating: "5",
    worstRating: "1",
  },
  areaServed: areas.map((name) => ({ "@type": "AdministrativeArea", name })),
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "خدمات نقل العفش في الكويت",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "نقل عفش منزلي ومكتبي شامل الفك والتركيب",
          description: "خدمة نقل اثاث مع فك وتركيب وتغليف آمن وسيارات هاف لوري مجهزة في جميع مناطق الكويت.",
        },
        price: "20",
        priceCurrency: "KWD",
      },
    ],
  },
  sameAs: [
    "https://www.facebook.com/naqlafshq8",
    "https://youtube.com/@naqlafshnasthi",
  ],
};

export const websiteNode = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: `${siteUrl}/`,
  name: "نقل عفش الكويت الحسن والحسين",
  inLanguage: "ar",
  publisher: { "@id": businessId },
};

export function breadcrumbNode(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function articleNode(page: { title: string; description: string; url: string; date: string; image?: string }) {
  return {
    "@type": "Article",
    "@id": `${page.url}#article`,
    headline: page.title,
    description: page.description,
    url: page.url,
    mainEntityOfPage: page.url,
    datePublished: page.date,
    dateModified: page.date,
    inLanguage: "ar",
    ...(page.image ? { image: [page.image] } : {}),
    author: { "@id": businessId },
    publisher: { "@id": businessId },
  };
}

export function serviceNode(service: { name: string; description: string; url: string }) {
  return {
    "@type": "Service",
    "@id": `${service.url}#service`,
    name: service.name,
    serviceType: "نقل عفش",
    description: service.description,
    url: service.url,
    provider: { "@id": businessId },
    areaServed: { "@type": "Country", name: "الكويت" },
    availableChannel: {
      "@type": "ServiceChannel",
      servicePhone: {
        "@type": "ContactPoint",
        telephone: `+${business.internationalPhone}`,
        contactType: "customer service",
        availableLanguage: ["ar", "en"],
      },
    },
  };
}

const defaultFaqs: FaqItem[] = [
  {
    q: "كم سعر نقل العفش في الكويت لدى الحسن والحسين؟",
    a: "تبدأ أسعار نقل العفش من 20 دينار كويتي، وتختلف التكلفة بدقة حسب حجم الأثاث وعدد الغرف ومسافة النقل، مع تقديم خصومات فورية ومعاينة مجانية.",
  },
  {
    q: "هل يشمل النقل الفك والتركيب والتغليف؟",
    a: "نعم، نقدم خدمات شاملة تشمل فك وتركيب غرف النوم، المطابخ، وأثاث إيكيا بواسطة نجارين محترفين، مع تغليف كامل بالكرتون والفقاعات لحماية الأثاث من أي خدوش.",
  },
  {
    q: "هل تعملون على مدار 24 ساعة في جميع مناطق الكويت؟",
    a: "نعم، سيارات الهاف لوري وفريق العمل متاحون على مدار 24 ساعة طوال أيام الأسبوع لتغطية جميع محافظات الكويت (العاصمة، حولي، الفروانية، الأحمدي، مبارك الكبير، والجهراء).",
  },
];

export function faqNode(faq?: FaqItem[]) {
  const items = faq && faq.length > 0 ? faq : defaultFaqs;
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function jsonLd(graph: object[]) {
  const hasFaq = graph.some((node) => typeof node === "object" && node !== null && "@type" in node && (node as { "@type": string })["@type"] === "FAQPage");
  const finalGraph = hasFaq ? graph : [...graph, faqNode()];

  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@graph": finalGraph,
    }),
  };
}
