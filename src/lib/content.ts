import { queryOptions } from "@tanstack/react-query";
import manifest from "@/content/manifest.json";
import aliases from "@/content/aliases.json";
import editorialData from "@/content/seo/editorial.json";
import { contentUrl, normalizeContentPath, pageAssignments, redirectTarget, siteUrl } from "@/lib/seo";
import { optimizeContentImages } from "@/lib/content-images";
import { optimizeContentLinks } from "@/lib/content-links";

export type Editorial = { description: string; intro: string; heading: string; points: string[] };
const editorials: Record<string, Editorial> = editorialData;
export type ContentPage = (typeof manifest)[number] & { html: string; editorial?: Editorial };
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
    staleTime: Infinity,
    queryFn: async () => {
      const load = pageModules[`../content/pages/${id}.json`];
      if (!load) throw new Error("الصفحة غير متاحة");
      const original = (await load()).default;
      const assignment = pageAssignments[original.path];
      const editorial = editorials[String(id)];
      const title = assignment?.title ?? original.title;
      return { ...original, title, html: optimizeContentLinks(optimizeContentImages(original.html, title)), ...(editorial ? { description: editorial.description, editorial } : {}) };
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