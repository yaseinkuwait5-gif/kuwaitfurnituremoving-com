import { getContentOverride } from "@/lib/cms.functions";
import { resolveHomeCopy } from "@/lib/cms";
import { queryOptions } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpLeft, Armchair, Box, Building2, Check, Clock3, MapPin, PackageCheck, ShieldCheck, Truck, Users, Warehouse, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingForm } from "@/components/booking-form";
import { ContactButtons, MovingLayout } from "@/components/moving-layout";
import { areas, business, services } from "@/lib/moving";
import { contentHead, contentQueryOptions, internalLinks } from "@/lib/content";
import { businessNode, faqNode, jsonLd, serviceNode, websiteNode } from "@/lib/schema";
import { siteUrl } from "@/lib/seo";
import { EditorialBlock, FaqSection } from "@/components/editorial-block";
import { useSuspenseQuery } from "@tanstack/react-query";
import { pageAssignments } from "@/lib/seo";
import { PreservedArticles } from "@/components/preserved-articles";
import { optimizeContentImages } from "@/lib/content-images";
import homeSections from "@/content/home-sections.json";
import hero from "@/assets/kuwait-moving-hero.webp.asset.json";
import living from "@/assets/living-room.webp.asset.json";
import dining from "@/assets/dining-room.webp.asset.json";
import sofa from "@/assets/sofa-room.webp.asset.json";

const homeCopyOptions = () => queryOptions({ queryKey: ["home-copy"], staleTime: 0, queryFn: () => getContentOverride({ data: { key: "home-copy" } }) });

export const Route = createFileRoute("/")({
  loader: async ({ context }) => { const [home] = await Promise.all([context.queryClient.ensureQueryData(contentQueryOptions(702)), context.queryClient.ensureQueryData(homeCopyOptions())]); return home; },
  errorComponent: () => <p>تعذر تحميل المحتوى. أعد فتح الصفحة.</p>,
  notFoundComponent: () => <p>الصفحة غير موجودة</p>,
  head: ({ loaderData }) => {
    const description = loaderData?.description ?? "نقل عفش الكويت الحسن والحسين افضل شركة نقل اثاث في الكويت باسعار لاتقبل المنافسة تشمل فك وتغليف وتركيب مجاني خصومات حقيقيه علي عمليات النقل الشامله وليست القطاعي";
    const faq = loaderData?.editorial?.faq;
    return { ...contentHead(loaderData?.title ?? pageAssignments[""]?.title ?? "نقل عفش الكويت | الحسن والحسين", description, "/"), scripts: [jsonLd([businessNode, websiteNode, serviceNode({ name: pageAssignments[""]?.keyword ?? "نقل عفش الكويت", description, url: `${siteUrl}/` }), ...(faq?.length ? [faqNode(faq)] : [])])] };
  },
  component: Index,
});

const serviceIcons = [Truck, Wrench, PackageCheck, Truck, Armchair, Wrench, Box, Users, Building2, Warehouse];
const serviceDescriptions = ["من الشقة إلى الفيلا، نتولى كل تفاصيل نقلتك.", "فك دقيق وتركيب مرتب لغرف النوم والخزائن.", "مواد حماية مناسبة للخشب والزجاج والأقمشة.", "سيارة مجهزة بحجم يناسب أثاثك واحتياجك.", "ثلاجة، كنب أو غرفة… ننقل اللي تحتاجه.", "نجار يعرف تفاصيل قطع ايكيا وتعليمات تركيبها.", "نقل الأثاث القديم والأغراض غير المستخدمة.", "فريق مدرّب لحمل وترتيب الأثاث بعناية.", "نقلة منظمة للمكاتب مع تقليل توقف العمل.", "ترتيب وتغليف الأثاث قبل التخزين."];
const areaPaths = ["capital-furniture-moving-kuwait", "نقل-عفش-حولي-أفضل-شركة-نقل-عفش-بالكويت", "moving-furniture-farwaniya", "نقل-عفش-الأحمدي-خدمات-احترافية-بأسع", "mubarak-al-kabeer-furniture-moving", "naql-afsh-al-jahra"];

function Index() {
  const { data: home } = useSuspenseQuery(contentQueryOptions(702));
  const { data: homeOverride } = useSuspenseQuery(homeCopyOptions());
  const copy = resolveHomeCopy(homeOverride);
  return <MovingLayout>
    <section className="moving-hero"><img className="hero-photo" src={hero.url} alt="فريق نقل يحمل كنبة مغلفة إلى سيارة أثاث مجهزة" fetchPriority="high" width={1672} height={941} /><div className="site-container hero-content"><div className="hero-copy"><span className="hero-kicker"><span className="status-dot" />نقل عفش في جميع مناطق الكويت</span><h1>{copy.heroTitle}<span>{copy.heroSubtitle}</span></h1><p>{copy.heroDescription}</p><ContactButtons /><p className="hero-assurance"><ShieldCheck size={16} />سعر واضح قبل الحجز <span>·</span> عناية بكل قطعة</p></div></div><div className="hero-price"><div><small>الأسعار تبدأ من</small><small>دينار كويتي</small></div><strong>{business.startingPrice}</strong><ArrowUpLeft size={23} /></div></section>
    <section className="trust-strip"><div className="site-container trust-grid">{[{ icon: ShieldCheck, title: "15 سنة خبرة", text: "عناية تعرف قيمة أثاثك" }, { icon: Clock3, title: "24 ساعة / 7 أيام", text: "في الوقت اللي يناسبك" }, { icon: Truck, title: "فريق وسيارات مجهزة", text: "لكل نقلة، التجهيز المناسب" }, { icon: MapPin, title: "كل محافظات الكويت", text: "من العاصمة إلى الجهراء" }].map(item => <div key={item.title} className="trust-item"><item.icon /><div><strong>{item.title}</strong><small>{item.text}</small></div></div>)}</div></section>
    <section id="services" className="section-space"><div className="site-container"><div className="section-heading"><div><span className="eyebrow">كل اللي تحتاجه لنقلتك</span><h2>{copy.servicesTitle}</h2><p>{copy.servicesDescription}</p></div><Button asChild variant="link"><a href="#service-details">تفاصيل الخدمات<ArrowUpLeft /></a></Button></div><div className="service-grid">{services.map((service,i) => { const Icon = serviceIcons[i] ?? Truck; return <article className="service-item" key={service}><div className="service-item-top"><Icon /><span className="service-number">{String(i+1).padStart(2,"0")}</span></div><h3>{service}</h3><p>{serviceDescriptions[i]}</p><Button asChild variant="link" className="service-link"><a href="#booking-form">اطلب الخدمة<ArrowUpLeft /></a></Button></article>; })}</div></div></section>
    <BookingForm copy={copy} />
    <section id="areas" className="area-band"><div className="site-container"><span className="eyebrow">قريبين منك، وين ما كنت</span><h2>{copy.areasTitle}</h2><p>{copy.areasDescription}</p><div className="area-grid">{areas.map((area,i) => <a key={area} href={`/${areaPaths[i] ?? "blog"}/`}><MapPin size={16} />{area}<ArrowUpLeft size={14} /></a>)}</div></div></section>
    <section id="gallery" className="section-space"><div className="site-container"><div className="section-heading"><div><span className="eyebrow">من أعمالنا</span><h2>كل قطعة، تستاهل العناية</h2></div><Button asChild variant="link"><a href="#original-gallery">كل الصور والفيديوهات<ArrowUpLeft /></a></Button></div><div className="gallery-grid">{[{asset:living,title:"عناية بأثاث غرف المعيشة"},{asset:dining,title:"نقل وتركيب طاولات الطعام"},{asset:sofa,title:"ترتيب الأثاث في مكانه الجديد"}].map(item => <figure key={item.title}><img src={item.asset.url} alt={item.title} loading="lazy" width={640} height={480} /><figcaption>{item.title}</figcaption></figure>)}</div></div></section>
    {homeSections.map(section => { const id = section.id === "services" ? "service-details" : section.id === "areas" ? "area-details" : section.id === "gallery" ? "original-gallery" : section.id; return <section key={id} id={id} className="content-section" data-nosnippet={id === "content-6" ? "" : undefined}><div className="site-container"><details open={["content-1","pricing","faq"].includes(id)}><summary>{section.title}</summary><div className="original-content" dangerouslySetInnerHTML={{ __html: optimizeContentImages(section.html, section.title) }} /></details></div></section>; })}
    <PreservedArticles />
    <section className="content-section"><div className="site-container"><EditorialBlock editorial={home.editorial} links={internalLinks("")} /><div className="original-content cms-body">{home.body?.split("\n").filter(Boolean).map((line,i)=><p key={i}>{line}</p>)}</div><FaqSection faq={home.editorial?.faq} /></div></section>
    <section className="section-space"><div className="site-container"><div className="section-heading"><div><span className="eyebrow">نقلة أسهل تبدأ بمكالمة</span><h2>{copy.closingTitle}</h2><p>{copy.closingDescription}</p></div><ContactButtons /></div><p className="text-xs text-muted-foreground flex items-center gap-2"><Check size={15} />السعر النهائي حسب حجم الأثاث والدور والمصعد والمسافة والخدمات المطلوبة.</p></div></section>
  </MovingLayout>;
}
