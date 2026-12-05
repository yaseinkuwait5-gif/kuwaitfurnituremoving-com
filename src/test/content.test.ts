import { describe, expect, it } from "vitest";
import originalPaths from "./original-paths.json";
import { contentQueryOptions, findContent } from "@/lib/content";

describe("Full original website preservation", () => {
  it.each(originalPaths)("resolves original path %s", path => {
    expect(findContent(path)).toBeDefined();
  });
  it("opens the original redirected Hawally path", () => {
    expect(findContent("نقل-عفش-حولي")?.path).toBe("نقل-عفش-حولي-أفضل-خدمات-نقل-الأثاث-في");
  });
  it("loads the imported page body for the original home page", async () => {
    const page = findContent("");
    if (!page) throw new Error("Original home page not imported");
    const query = contentQueryOptions(page.id);
    expect(query.queryKey).toEqual(["original-content", 702]);
  });
});