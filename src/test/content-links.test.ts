import { describe, expect, it } from "vitest";
import { optimizeContentLinks } from "@/lib/content-links";

describe("Preserved contact and merger links", () => {
  it("repairs the original phone-as-website link without removing its anchor", () => {
    expect(optimizeContentLinks('<a href="http://66086563">66086563</a>')).toBe('<a href="tel:+96566086563">66086563</a>');
  });
  it("points links to the explicitly merged page directly at the homepage", () => {
    expect(optimizeContentLinks('<a href="/رقم-نقل-عفش-سريع-ورخيص-اتصل-الآن-66086563/">اتصل</a>')).toBe('<a href="/">اتصل</a>');
    expect(optimizeContentLinks('<a href="/souqna-kuwait/">سوقنا</a>')).toBe('<a href="/souqna-kuwait/">سوقنا</a>');
  });
});