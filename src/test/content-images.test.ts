import { describe, expect, it } from "vitest";
import { optimizeContentImages } from "@/lib/content-images";

describe("Non-destructive image enhancement", () => {
  it("keeps unavailable source URLs and supplied descriptions rather than deleting an image", () => {
    const output = optimizeContentImages('<p>Original text</p><img src="https://example.com/missing.jpg" alt="Original description">', "New title");
    expect(output).toContain('src="https://example.com/missing.jpg"');
    expect(output).toContain('alt="Original description"');
    expect(output).toContain('<p>Original text</p>');
  });
});