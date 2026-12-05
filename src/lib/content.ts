import { queryOptions } from "@tanstack/react-query";
import manifest from "@/content/manifest.json";
import aliases from "@/content/aliases.json";

export type ContentPage = (typeof manifest)[number] & { html: string };
const pageModules = import.meta.glob<{ default: ContentPage }>("../content/pages/*.json");
export const contentManifest = manifest;

export function findContent(path: string) {
  const normalized = decodeURIComponent(path).replace(/^\/+|\/+$/g, "");
  const redirect = Object.entries(aliases).find(([source]) => source === normalized)?.[1];
  return contentManifest.find(page => page.path === (redirect ?? normalized));
}

export function contentQueryOptions(id: number) {
  return queryOptions({
    queryKey: ["original-content", id],
    staleTime: Infinity,
    queryFn: async () => {
      const load = pageModules[`../content/pages/${id}.json`];
      if (!load) throw new Error("الصفحة غير متاحة");
      return (await load()).default;
    },
  });
}

export function contentHead(title: string, description: string) {
  return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
}