import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowUpLeft, Search } from "lucide-react";
import { MovingLayout } from "@/components/moving-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { contentHead, contentManifest } from "@/lib/content";

export const Route = createFileRoute("/blog")({
  validateSearch: (search: Record<string, unknown>): { q?: string; page?: number } => ({ ...(typeof search["q"] === "string" ? { q: search["q"] } : {}), ...(search["page"] !== undefined ? { page: Math.max(1, Number(search["page"]) || 1) } : {}) }),
  head: ({ match }) => { const q = match.search.q ?? ""; const page = match.search.page ?? 1; const query = new URLSearchParams(); if (q) query.set("q", q); if (page > 1) query.set("page", String(page)); return contentHead(`مقالات ودليل نقل الأثاث${page > 1 ? ` — صفحة ${page}` : ""} | الحسن والحسين الكويت`, "تصفح المقالات والخدمات والمناطق ونصائح نقل الأثاث من موقع الحسن والحسين لنقل عفش الكويت.", `/blog/${query.size ? `?${query}` : ""}`, { noindex: Boolean(q) }); },
  component: Blog,
});

function Blog() {
  const search = Route.useSearch();
  const q = search.q ?? "";
  const page = search.page ?? 1;
  const navigate = useNavigate({ from: "/blog" });
  const entries = contentManifest.filter(item => item.path && item.path !== "blog" && `${item.title} ${item.description}`.includes(q));
  const totalPages = Math.max(1, Math.ceil(entries.length / 18));
  const currentPage = Math.min(page, totalPages);
  return <MovingLayout><section className="archive-title"><div className="site-container"><span className="eyebrow">نصائح وخدمات ومناطق</span><h1>دليلك لنقلة أريح</h1><p>كل المقالات والصفحات، في مكان واحد.</p></div></section><section className="section-space"><div className="site-container"><div className="archive-toolbar"><Search size={20} /><Input aria-label="ابحث في المقالات" placeholder="ابحث عن خدمة، منطقة أو نصيحة..." value={q} onChange={e => void navigate({ search: { q: e.target.value, page: 1 }, replace: true })} /><span className="text-xs text-muted-foreground">{entries.length} صفحة ومقال</span></div><div className="article-grid">{entries.slice((currentPage-1)*18,currentPage*18).map(item => <article className="article-item" key={item.id}><span className="article-type">{item.kind === "page" ? "الخدمات والمناطق" : "من مدونتنا"}</span><h2><Link to="/$" params={{ _splat: item.path }}>{item.title}</Link></h2><p>{item.description.slice(0,120)}…</p><Button asChild variant="link" className="service-link"><Link to="/$" params={{ _splat: item.path }}>اقرأ المزيد<ArrowUpLeft /></Link></Button></article>)}</div>{entries.length === 0 && <p className="empty-state">لا توجد نتائج لهذا البحث.</p>}<div className="mt-8 flex items-center justify-center gap-4"><Button variant="outline" disabled={currentPage === 1} onClick={() => void navigate({ search: { q, page: currentPage-1 } })}>السابق</Button><span className="text-xs">{currentPage} / {totalPages}</span><Button variant="outline" disabled={currentPage === totalPages} onClick={() => void navigate({ search: { q, page: currentPage+1 } })}>التالي</Button></div></div></section></MovingLayout>;
}