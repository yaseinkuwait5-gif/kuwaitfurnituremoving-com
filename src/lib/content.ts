import { getContentOverride } from "./cms.functions";
import { queryOptions } from "@tanstack/react-query";
import manifest from "@/content/manifest.json";
import aliases from "@/content/aliases.json";
import editorialData from "@/content/seo/editorial.json";
import { contentUrl, normalizeContentPath, pageAssignments, redirectTarget, siteUrl } from "@/lib/seo";
import { optimizeContentImages } from "@/lib/content-images";
import { optimizeContentLinks } from "@/lib/content-links";
import type { FaqItem } from "@/lib/schema";
import plan from "@/content/seo/plan.json";

export type Editorial = { description: string; intro: string; heading: string; points: string[]; faq?: FaqItem[] };
const editorials: Record<string, Editorial> = editorialData;
export type ContentPage = (typeof manifest)[number] & { html: string; editorial?: Editorial; body?: string };
const pageModules = import.meta.glob<{ default: ContentPage }>("../content/pages/*.json");
export const preservedManifest = manifest;
export const contentManifest = manifest.filter(page => !redirectTarget(page.path)).map(page => {
  const assignment = pageAssignments[page.path];
  const editorial = editorials[String(page.id)];
  return { ...page, title: assignment?.title ?? page.title, description: editorial?.description ?? page.description };
});

export function findContent(path: string) {
  const normalized = normalizeContentPath(path);
  const redirect = Object.entries(aliases).find(([source]) => source === normalized)?.[1];
  const original = manifest.find(page => page.path === normalized) ?? manifest.find(page => page.path === redirect);
  if (!original) return;
  return contentManifest.find(page => page.id === original.id) ?? original;
}

export function contentQueryOptions(id: number) {
  return queryOptions({
    queryKey: ["original-content", id],
    staleTime: 0,
    queryFn: async () => {
      const load = pageModules[`../content/pages/${id}.json`];
      if (!load) throw new Error("الصفحة غير متاحة");
      const original = (await load()).default;
      const assignment = pageAssignments[original.path];
      const override = await getContentOverride({ data: { key: String(id) } });
      const base = editorials[String(id)];
      const editorial = base || override ? { description: override?.description ?? base?.description ?? original.description, intro: override?.intro ?? base?.intro ?? '', heading: override?.heading ?? base?.heading ?? '', points: override?.points ?? base?.points ?? [], faq: override?.faq ?? base?.faq ?? [] } : undefined;
      const title = override?.title ?? assignment?.title ?? original.title;
      return { ...original, title, description: override?.description ?? original.description, body: override?.body ?? "", html: removeRetiredPhone(optimizeContentLinks(optimizeContentImages(original.html, title))), ...(editorial ? { description: editorial.description, editorial } : {}) };
    },
  });
}

export function contentHead(title: string, description: string, path: string, options: { image?: string; type?: string; noindex?: boolean } = {}) {
  const url = `${siteUrl}${path}`;
  return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: options.type ?? "website" }, { property: "og:url", content: url }, { name: "twitter:card", content: "summary_large_image" }, ...(options.image ? [{ property: "og:image", content: options.image }, { name: "twitter:image", content: options.image }] : []), ...(options.noindex ? [{ name: "robots", content: "noindex, follow" }] : [])], links: [{ rel: "canonical", href: url }] };
}

export function relatedContent(path: string) {
  const assignment = pageAssignments[path];
  if (!assignment || assignment.parentGroup === "—") return [];
  return contentManifest.filter(page => page.path && page.path !== path && pageAssignments[page.path]?.parentGroup === assignment.parentGroup).slice(0, 4);
}

export { contentUrl };

const retiredPhone = /(?:\+?965[\s-]?)?9[\s-]?8[\s-]?9[\s-]?1[\s-]?2[\s-]?0[\s-]?0[\s-]?2/g;
/** The old number 98912002 is no longer in service: show the current number wherever it appeared. */
export function removeRetiredPhone(html: string) {
  return html.replace(retiredPhone, "66086563");
}

export type InternalLink = { path: string; label: string };
const pillarPaths = [...new Set(Object.values(plan.parents).map(normalizeContentPath))].filter(path => path && path !== "blog");

function linkFor(path: string): InternalLink | undefined {
  const page = contentManifest.find(item => item.path === path);
  if (!page) return;
  const keyword = pageAssignments[path]?.keyword;
  return { path, label: keyword && keyword !== "—" ? keyword : page.title };
}

/** 3-5 in-body links per retained page: homepage, topic parent, then rotating siblings and pillars. */
export function internalLinks(path: string): InternalLink[] {
  const self = normalizeContentPath(path);
  const assignment = pageAssignments[self];
  const chosen: InternalLink[] = [];
  const add = (candidate: string) => {
    if (chosen.length >= 4 || candidate === self || chosen.some(link => link.path === candidate)) return;
    const link = candidate === "" ? { path: "", label: pageAssignments[""]?.keyword ?? "نقل عفش الكويت" } : linkFor(candidate);
    if (link) chosen.push(link);
  };
  const rotate = (list: string[]) => { const index = Math.max(0, list.indexOf(self)); return [...list.slice(index + 1), ...list.slice(0, index)]; };
  if (self) add("");
  if (assignment) add(normalizeContentPath(assignment.parentPath));
  const siblings = Object.entries(pageAssignments).filter(([, item]) => assignment && item.parentGroup === assignment.parentGroup).map(([key]) => key).sort();
  for (const sibling of rotate(siblings.includes(self) ? siblings : [self, ...siblings])) add(sibling);
  const seed = [...self].reduce((sum, char) => sum + char.charCodeAt(0), 0) % Math.max(1, pillarPaths.length);
  for (const pillar of [...pillarPaths.slice(seed), ...pillarPaths.slice(0, seed)]) add(pillar);
  return chosen;
}
