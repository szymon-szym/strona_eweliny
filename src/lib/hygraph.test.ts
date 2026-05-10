import { describe, it, expect, vi, beforeEach } from "vitest";
import { getLandingPage } from "./hygraph";

const MOCK_PAGE = {
  phoneNumber: "+48 123 456 789",
  seo: { title: "Test", description: "Desc" },
  hero: { headline: "H", subhead: "S", ctaLabel: "CTA" },
  values: { title: "Values", items: [{ icon: "🏺", title: "V1", description: "D1" }] },
  socialProof: { testimonials: [{ author: "A", text: "T" }] },
  faq: { items: [{ question: "Q", answer: "A" }] },
  finalCta: { headline: "Call now" },
};

beforeEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("getLandingPage", () => {
  it("returns a correctly shaped LandingPage on success", async () => {
    vi.stubEnv("HYGRAPH_ENDPOINT", "https://example.com/graphql");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ data: { landingPages: [MOCK_PAGE] } }),
      })
    );

    const page = await getLandingPage();

    expect(page.phoneNumber).toBe("+48 123 456 789");
    expect(page.seo.title).toBe("Test");
    expect(page.hero.headline).toBe("H");
    expect(page.values.items).toHaveLength(1);
    expect(page.socialProof.testimonials).toHaveLength(1);
    expect(page.faq.items).toHaveLength(1);
    expect(page.finalCta.headline).toBe("Call now");
  });

  it("throws when HYGRAPH_ENDPOINT is missing", async () => {
    vi.stubEnv("HYGRAPH_ENDPOINT", "");
    await expect(getLandingPage()).rejects.toThrow("HYGRAPH_ENDPOINT");
  });

  it("throws on network failure", async () => {
    vi.stubEnv("HYGRAPH_ENDPOINT", "https://example.com/graphql");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network error")));

    await expect(getLandingPage()).rejects.toThrow("Network error");
  });

  it("throws on non-ok HTTP response", async () => {
    vi.stubEnv("HYGRAPH_ENDPOINT", "https://example.com/graphql");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 500, statusText: "Internal Server Error" })
    );

    await expect(getLandingPage()).rejects.toThrow("500");
  });

  it("throws when response contains GraphQL errors", async () => {
    vi.stubEnv("HYGRAPH_ENDPOINT", "https://example.com/graphql");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ errors: [{ message: "Unauthorized" }] }),
      })
    );

    await expect(getLandingPage()).rejects.toThrow("Unauthorized");
  });

  it("throws when response contains no LandingPage entry", async () => {
    vi.stubEnv("HYGRAPH_ENDPOINT", "https://example.com/graphql");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ data: { landingPages: [] } }),
      })
    );

    await expect(getLandingPage()).rejects.toThrow("no LandingPage");
  });
});
