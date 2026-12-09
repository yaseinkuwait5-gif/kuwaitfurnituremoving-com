import { createFileRoute, Link, notFound, redirect, useRouter } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { MovingLayout, ContactButtons } from "@/components/moving-layout";
import { Button } from "@/components/ui/button";
import { contentHead, contentQueryOptions, contentUrl, findContent, internalLinks, relatedContent } from "@/lib/content";
import { firstContentImage, pageAssignments, redirectTarget, siteUrl } from "@/lib/seo";
import { articleNode, breadcrumbNode, businessNode, faqNode, jsonLd, serviceNode } from "@/lib/schema";
import { EditorialBlock, FaqSection } from "@/components/editorial-block";

export const Route = createFileRoute("/$")({
  beforeLoad: ({ params }) => {
    if (redirectTarget(params._splat ?? "")) throw redirect({ to: "/", statusCode: 301 });
    const page = findContent(params._splat ?? "");
    if (!page) throw notFound();
    return { page };
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(contentQueryOptions(context.page.id)),
  head: ({ params, loaderData }) => {
    const page = findContent(params._splat ?? "");
    const image = loaderData ? firstContentImage(loaderData.html) : undefined;
    const head = contentHead(loaderData?.title ?? page?.title ?? "صفحة غير متاحة | الحسن والحسين", loaderData?.description ?? page?.description ?? "خدمات نقل الأثاث في الكويت", contentUrl(params._splat ?? ""), { ...(image ? { image } : {}), type: page?.kind === "post" ? "article" : "website", noindex: !page });
    const url = head.links[0]?.href ?? `${siteUrl}/`;
    if (!page) return head;
    const description = loaderData?.description ?? page.description;
    const keyword = pageAssignments[page.path]?.keyword;
    const faq = loaderData?.editorial?.faq;
    return { ...head, scripts: [jsonLd([businessNode, breadcrumbNode([{ name: "الرئيسية", url: `${siteUrl}/` }, { name: loaderData?.title ?? page.title, url }]), page.kind === "post" ? articleNode({ title: loaderData?.title ?? page.title, description, url, date: page.date, ...(image ? { image } : {}) }) : { "@type": "WebPage", "@id": `${url}#webpage`, name: loaderData?.title ?? page.title, description, url, inLanguage: "ar" }, serviceNode({ name: keyword && keyword !== "—" ? keyword : page.title, description, url }), ...(faq?.length ? [faqNode(faq)] : [])])] };
  },
  errorComponent: ContentError,
  notFoundComponent: () => <MovingLayout><div className="site-container section-space"><h1 className="article-title">الصفحة غير موجودة</h1><Button asChild><Link to="/blog" search={{ q: "", page: 1 }}>تصفح جميع الصفحات</Link></Button></div></MovingLayout>,
  component: ContentArticle,
});

function ContentError() {
  const router = useRouter();
  return <MovingLayout><div className="site-container section-space"><h1 className="article-title">تعذر تحميل الصفحة</h1><Button onClick={() => void router.invalidate()}>حاول مجدداً</Button></div></MovingLayout>;
}

function ContentArticle() {
  const { page } = Route.useRouteContext();
  const { data } = useSuspenseQuery(contentQueryOptions(page.id));
  const assignment = pageAssignments[page.path];
  const related = relatedContent(page.path);
  const parent = assignment?.parentPath ? findContent(assignment.parentPath) : undefined;
  return <MovingLayout><article className="site-container article-body"><nav className="article-breadcrumb"><Link to="/">الرئيسية</Link><span>/</span><Link to="/blog" search={{ q: "", page: 1 }}>المقالات والخدمات</Link>{parent && parent.id !== page.id && <><span>/</span><Link to="/$" params={{ _splat: parent.path }}>{parent.title}</Link></>}</nav><h1 className="article-title">{data.title}</h1><EditorialBlock editorial={data.editorial} links={internalLinks(page.path)} /><div className="original-content" dangerouslySetInnerHTML={{ __html: data.html }} /><div className="original-content cms-body">{data.body?.split("\n").filter(Boolean).map((line,i)=><p key={i}>{line}</p>)}</div><FaqSection faq={data.editorial?.faq} />{related.length > 0 && <aside className="original-content"><h2>مواضيع مرتبطة</h2><ul>{related.map(item => <li key={item.id}><Link to="/$" params={{ _splat: item.path }}>{item.title}</Link></li>)}</ul></aside>}<div className="mt-10 border-t border-border pt-8"><ContactButtons /></div></article></MovingLayout>;
}