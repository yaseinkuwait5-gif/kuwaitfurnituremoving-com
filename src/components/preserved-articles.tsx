import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { contentQueryOptions, preservedManifest } from "@/lib/content";
import { redirectTarget } from "@/lib/seo";

function PreservedArticle({ id, title }: { id: number; title: string }) {
  const [open, setOpen] = useState(false);
  const query = useQuery({ ...contentQueryOptions(id), enabled: open });
  return <details onToggle={event => setOpen(event.currentTarget.open)}><summary>{title}</summary>{open && <div className="original-content">{query.data ? <div dangerouslySetInnerHTML={{ __html: query.data.html }} /> : query.isError ? <Button variant="outline" onClick={() => void query.refetch()}>إعادة المحاولة</Button> : <p role="status">جارٍ تحميل المقال…</p>}</div>}</details>;
}

export function PreservedArticles() {
  const [open, setOpen] = useState(false);
  const pages = preservedManifest.filter(page => redirectTarget(page.path));
  return <section className="content-section"><div className="site-container"><details onToggle={event => { if (event.target === event.currentTarget) setOpen(event.currentTarget.open); }}><summary>مقالات نقل العفش والأسعار والخدمات</summary>{open && pages.map(page => <PreservedArticle key={page.id} id={page.id} title={page.title} />)}</details></div></section>;
}