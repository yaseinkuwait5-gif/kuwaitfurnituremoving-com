import plan from "@/content/seo/plan.json";

export const siteUrl = "https://kuwait-furniture-moving.lovable.app";
export const permanentRedirects: Record<string, string> = plan.redirects;
export type PageAssignment = { id: number; title: string; keyword: string; parentGroup: string; parentPath: string };
export const pageAssignments: Record<string, PageAssignment> = plan.assignments;

export function normalizeContentPath(path: string) {
  try {
    return decodeURIComponent(path).replace(/^\/+|\/+$/g, "");
  } catch {
    return path.replace(/^\/+|\/+$/g, "");
  }
}

export function redirectTarget(path: string) {
  return permanentRedirects[normalizeContentPath(path)];
}

export function permanentRedirectResponse(request: Request) {
  if (request.method !== "GET" && request.method !== "HEAD") return;
  const url = new URL(request.url);
  const target = redirectTarget(url.pathname);
  if (!target) return;
  return new Response(null, { status: 301, headers: { Location: `${target}${url.search}` } });
}

export function contentUrl(path: string) {
  const normalized = normalizeContentPath(path);
  return normalized ? `/${normalized}/` : "/";
}

export function firstContentImage(html: string) {
  return /<img\b[^>]*\bsrc="(https:\/\/[^" ]+)"/i.exec(html)?.[1];
}