import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { MovingLayout, ContactButtons } from "@/components/moving-layout";
import { Button } from "@/components/ui/button";
import { contentHead, contentQueryOptions, findContent } from "@/lib/content";

export const Route = createFileRoute("/$")({
  beforeLoad: ({ params }) => {
    const page = findContent(params._splat ?? "");
    if (!page) throw notFound();
    return { page };
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(contentQueryOptions(context.page.id)),
  head: ({ params }) => {
    const page = findContent(params._splat ?? "");
    return contentHead(`${page?.title ?? "صفحة غير متاحة"} | الحسن والحسين`, page?.description ?? "خدمات نقل الأثاث في الكويت");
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
  return <MovingLayout><article className="site-container article-body"><nav className="article-breadcrumb"><Link to="/">الرئيسية</Link><span>/</span><Link to="/blog" search={{ q: "", page: 1 }}>المقالات والخدمات</Link></nav><h1 className="article-title">{data.title}</h1><div className="original-content" dangerouslySetInnerHTML={{ __html: data.html }} /><div className="mt-10 border-t border-border pt-8"><ContactButtons /></div></article></MovingLayout>;
}