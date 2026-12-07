import aliases from "@/content/aliases.json";
import { normalizeContentPath, redirectTarget } from "@/lib/seo";

export function optimizeContentLinks(html: string) {
  return html.replace(/\bhref="([^"]+)"/g, (attribute, href: string) => {
    if (href === "http://66086563" || href === "https://66086563") return 'href="tel:+96566086563"';
    let url: URL;
    try { url = new URL(href, "https://kuwait-furniture-moving.lovable.app"); } catch { return attribute; }
    if (!["kuwaitfurnituremoving.com", "www.kuwaitfurnituremoving.com", "kuwait-furniture-moving.lovable.app"].includes(url.hostname)) return attribute;
    const path = normalizeContentPath(url.pathname);
    const aliasTarget = Object.entries(aliases).find(([source]) => source === path)?.[1];
    const merged = redirectTarget(path) ?? (aliasTarget ? redirectTarget(aliasTarget) : undefined);
    if (!merged) return attribute;
    return `href="${merged}${url.search.replace(/&/g, "&amp;")}${url.hash}"`;
  });
}