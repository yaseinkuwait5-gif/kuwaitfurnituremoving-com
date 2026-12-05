import { describe, expect, it } from "vitest";
import { areas, bookingMessage, business, whatsappUrl } from "@/lib/moving";

describe("Original moving service commitments", () => {
  it("keeps the original phone", () => { expect(business.internationalPhone).toBe("96566086563"); });
  it("keeps the starting price", () => { expect(business.startingPrice).toBe(15); });
  it("keeps the maximum discount", () => { expect(business.maximumDiscount).toBe(40); });
  it("keeps round-the-clock availability", () => { expect(business.hours).toBe(24); });
  it("covers all six governorates", () => { expect(areas).toEqual(["العاصمة", "حولي", "الفروانية", "الأحمدي", "مبارك الكبير", "الجهراء"]); });
  it("includes actual booking details in WhatsApp", () => {
    const message = bookingMessage({ name: "ياسين", phone: "12345678", from: "حولي", to: "السالمية", service: "نقل عفش كامل", date: "2026-12-10", notes: "الدور الثاني" });
    const url = new URL(whatsappUrl(message));
    expect(url.pathname).toBe("/96566086563");
    expect(url.searchParams.get("text")).toContain("من: حولي\nإلى: السالمية");
    expect(url.searchParams.get("text")).toContain("موعد النقل: 2026-12-10");
    expect(url.searchParams.get("text")).toContain("الدور الثاني");
  });
});