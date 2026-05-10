# Context: EWE Page

Landing page for a ceramic classes educator, targeting kids. Written in Polish.

## Glossary

### Rendering Strategy
SSG (Static Site Generation) via Astro. Content is fetched from Hygraph at build time. A Hygraph webhook triggers a redeploy on content publish, making updates live within ~1 minute. No server-side rendering.

## Page Sections

1. **Hero** — headline, subhead, photo/video, primary CTA (phone number)
2. **Wartości** — what makes the classes special (unique value proposition + benefits)
3. **Social Proof** — parent testimonials + gallery of finished work
4. **FAQ** — common parent objections/concerns
5. **Finalny CTA** — phone number repeated at the bottom

## CTA
Primary action is a **phone number** (no contact form). Displayed in Hero and repeated in the final CTA section.

## Content Ownership
All user-facing content (copy, images, testimonials, FAQ items, phone number) is managed in Hygraph. Layout and styling live in code only.

## Hygraph Content Model
Single `LandingPage` singleton with nested components:

```
LandingPage
├── phoneNumber
├── seo: { title, description, ogImage }
├── hero: { headline, subhead, image, ctaLabel }
├── values: { title, items: [{ icon, title, description }] }
├── socialProof: { testimonials: [{ author, text, photo }], gallery: [Image] }
├── faq: { items: [{ question, answer }] }
├── finalCta: { headline }
```

`phoneNumber` is a top-level field — single source of truth, passed into both `Hero` and `FinalCta`.

Gallery contains a mix of "kids in action" and "finished ceramics" photos — educator decides what to upload.

## Stack
- Framework: Astro (SSG)
- CMS: Hygraph
- Styling: Tailwind CSS
- Hosting: Vercel (webhook-triggered redeploy on Hygraph publish), `*.vercel.app` domain for now
- Analytics: Vercel Analytics
- Fonts: single warm/rounded Google Font for headings, system font for body
- UI components: no library — native HTML (`<details>`/`<summary>` for FAQ accordion)
- Language: Polish
