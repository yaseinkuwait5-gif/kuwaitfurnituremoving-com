import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import originalHashes from "./original-body-hashes.json";
import { contentManifest, findContent, preservedManifest } from "@/lib/content";
import { pageAssignments, permanentRedirects, permanentRedirectResponse, redirectTarget } from "@/lib/seo";

describe("Supplied SEO migration rules", () => {
  it("merges exactly the 63 supplied duplicate pages into the homepage", () => {
    expect(Object.keys(permanentRedirects)).toHaveLength(63);
    for (const [path, target] of Object.entries(permanentRedirects)) {
      expect(target).toBe("/");
      expect(preservedManifest.find(page => page.path === path)).toBeDefined();
      expect(contentManifest.some(page => page.path === path)).toBe(false);
    }
  });
  it("returns a real permanent 301 with no redirect chain", () => {
    const response = permanentRedirectResponse(new Request("https://kuwait-furniture-moving.lovable.app/رقم-نقل-عفش-سريع-ورخيص-اتصل-الآن-66086563/?utm_source=test"));
    expect(response?.status).toBe(301);
    expect(response?.headers.get("Location")).toBe("/?utm_source=test");
    expect(permanentRedirectResponse(new Request("https://kuwait-furniture-moving.lovable.app/"))).toBeUndefined();
  });
  it("keeps all 189 assigned pages at their existing slugs", () => {
    expect(Object.keys(pageAssignments)).toHaveLength(189);
    for (const [path, assignment] of Object.entries(pageAssignments)) {
      expect(redirectTarget(path)).toBeUndefined();
      expect(findContent(path)?.path).toBe(path);
      expect(findContent(path)?.id).toBe(assignment.id);
    }
  });
  it("preserves every one of the 257 original bodies byte for byte", () => {
    expect(preservedManifest).toHaveLength(257);
    for (const page of preservedManifest) {
      const body: { html: string } = JSON.parse(readFileSync(`src/content/pages/${page.id}.json`, "utf8"));
      expect(createHash("sha256").update(body.html).digest("hex")).toBe(Object.entries(originalHashes).find(([id]) => id === String(page.id))?.[1]);
    }
  });
  it("links topic groups only to existing retained pages", () => {
    for (const assignment of Object.values(pageAssignments)) {
      expect(findContent(assignment.parentPath)).toBeDefined();
      expect(redirectTarget(assignment.parentPath)).toBeUndefined();
    }
  });
});