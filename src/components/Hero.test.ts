import { describe, it, expect } from "vitest";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import Hero from "./Hero.astro";

const PROPS = {
  headline: "Ceramika dla dzieci",
  subhead: "Zajęcia w małych grupach",
  ctaLabel: "Zadzwoń i zapisz",
  phoneNumber: "+48 123 456 789",
};

describe("Hero", () => {
  it("renders headline and subhead", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Hero, { props: PROPS });

    expect(html).toContain("Ceramika dla dzieci");
    expect(html).toContain("Zajęcia w małych grupach");
  });

  it("renders a tel: link with the phone number", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Hero, { props: PROPS });

    expect(html).toContain('href="tel:+48123456789"');
    expect(html).toContain("Zadzwoń i zapisz");
  });
});
