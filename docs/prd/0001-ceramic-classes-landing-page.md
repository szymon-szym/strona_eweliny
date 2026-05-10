# PRD: Ceramic Classes Landing Page (EWE Page)

**Status:** ready-for-agent  
**Date:** 2026-05-10

---

## Problem Statement

A ceramic classes educator needs a professional online presence to attract parents looking for creative activities for their kids. Currently there is no dedicated page, so potential customers have no way to learn about the classes, see the educator's work, or get in touch. The page must be in Polish and easy for a non-technical educator to update independently.

---

## Solution

A single-page marketing site built with Astro (SSG) that presents the educator's ceramic classes for kids in a persuasive, conversion-focused layout. All user-facing content is managed in Hygraph, so the educator can update copy, photos, testimonials, and contact details without touching code. The site is deployed to Vercel and automatically rebuilds within ~1 minute whenever the educator publishes a change in Hygraph.

---

## User Stories

### Visitor (parent)

1. As a parent, I want to see a compelling headline and photo above the fold, so that I immediately understand what the page is about.
2. As a parent, I want to read a short subheadline that gives me context about the classes, so that I can decide whether to keep reading.
3. As a parent, I want to see a clear call-to-action with a phone number in the hero section, so that I can contact the educator immediately if I'm already convinced.
4. As a parent, I want to read about what makes these classes special, so that I can understand the unique value for my child.
5. As a parent, I want to see a list of key benefits of the classes (e.g. small groups, age-appropriate, creative development), so that I can quickly evaluate the offer.
6. As a parent, I want to read testimonials from other parents, so that I can trust the educator before making contact.
7. As a parent, I want to see photos of finished ceramics and kids working in class, so that I can visualise the experience my child would have.
8. As a parent, I want to find answers to common questions (age range, group size, what to bring, cancellation), so that my concerns are addressed without having to call.
9. As a parent, I want to see the phone number repeated at the bottom of the page, so that I can call after reading through all the content.
10. As a parent, I want the page to load fast on my phone, so that I don't abandon it before reading.
11. As a parent, I want the page to be in Polish, so that I can read it comfortably.
12. As a parent, I want to be able to share the page on WhatsApp or Facebook with a proper preview image and title, so that I can recommend it to other parents.

### Educator (content author)

13. As an educator, I want to update the headline and subheadline without a developer, so that I can adjust my messaging over time.
14. As an educator, I want to upload new class photos without a developer, so that the gallery stays fresh.
15. As an educator, I want to add or remove testimonials without a developer, so that I can keep social proof current.
16. As an educator, I want to edit FAQ items without a developer, so that I can address new questions as they come up.
17. As an educator, I want to update my phone number in one place and have it appear everywhere on the page, so that I never have an outdated number showing.
18. As an educator, I want to update the SEO title and description without a developer, so that I can improve my search visibility.
19. As an educator, I want my changes to go live within a minute of publishing in the CMS, so that I don't have to wait or ask for a deployment.
20. As an educator, I want the site to be tracked with analytics, so that I can see how many parents are visiting and whether they're clicking to call.

---

## Implementation Decisions

### Rendering strategy
Astro SSG. All content is fetched from Hygraph at build time. A Hygraph webhook triggers a Vercel redeploy on every publish event, making content updates live within ~1 minute. No server-side rendering.

### Hygraph content model
Single `LandingPage` singleton document. Schema:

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

### Modules

**HygraphClient**  
Encapsulates all Hygraph GraphQL communication. Exposes a single `getLandingPage()` function that returns a fully-typed `LandingPage` object. All GraphQL query details are internal. Called once at build time from the Astro page.

**LandingPage (Astro page)**  
Top-level page (`index.astro`). Calls `HygraphClient.getLandingPage()`, injects `SeoHead`, and composes all section components in order: Hero → Values → SocialProof → Faq → FinalCta.

**Section components**  
Pure presentational Astro components. Each receives a typed props object matching its slice of the `LandingPage` model. No data fetching, no side effects.

- `Hero` — headline, subhead, image, CTA phone number
- `Values` — title + list of benefit items
- `SocialProof` — testimonials list + `Gallery`
- `Faq` — list of `<details>`/`<summary>` accordion items (zero JS, native HTML)
- `FinalCta` — headline + phone number

**Gallery**  
Sub-component of `SocialProof`. Renders a responsive image grid using Astro's `<Image>` component with the Hygraph CDN domain allowlisted. Handles WebP conversion, responsive `srcset`, and lazy loading automatically.

**SeoHead**  
Renders `<title>`, `<meta name="description">`, and Open Graph tags (`og:title`, `og:description`, `og:image`) from the `seo` field of `LandingPage`.

### Image handling
Astro's built-in `<Image>` component is used for all Hygraph-hosted images. The Hygraph CDN domain is added to Astro's `image.domains` config. This provides automatic WebP conversion, responsive `srcset`, and lazy loading at build time.

### Styling
Tailwind CSS. No component library. FAQ accordion uses native `<details>`/`<summary>` HTML elements.

### Typography
A single warm, rounded Google Font (e.g. Nunito or Comfortaa) for headings. System font stack for body text.

### Analytics
Vercel Analytics — added as an Astro integration. No configuration required beyond installation.

### Hosting & deployment
Vercel. `*.vercel.app` domain for now. Hygraph webhook configured to call the Vercel Deploy Hook URL on every publish event.

---

## Testing Decisions

**What makes a good test here:**  
Test external behaviour only — what data comes out given what goes in, and what markup is rendered given what props. Do not test internal GraphQL query strings or Tailwind class names.

**HygraphClient tests**  
Mock the HTTP layer (fetch or the GraphQL client). Given a mock Hygraph response, assert that `getLandingPage()` returns a correctly shaped, typed `LandingPage` object. Also assert that it throws a meaningful error when the response is malformed or the network fails.

**Section component tests**  
For each section component, render it with fixture props and assert:
- Required text content is present in the output
- The phone number CTA renders a `tel:` link (Hero, FinalCta)
- The FAQ renders one `<details>` element per FAQ item
- The Gallery renders one `<img>` per gallery image

**Prior art:** No existing tests in the codebase — this project is greenfield. Use Vitest as the test runner (standard for Astro projects) with `@astrojs/test-utils` or plain Vitest + jsdom for component rendering.

---

## Out of Scope

- Contact form or online booking — phone number only for now
- Multi-page site — single landing page only
- Custom domain — using `*.vercel.app` for now
- i18n / multiple languages — Polish only
- Blog or news section
- Admin UI beyond Hygraph's built-in editor
- Authentication or user accounts

---

## Further Notes

- The educator is non-technical. The Hygraph content model should use clear, plain-language field names in Polish where Hygraph supports it.
- The gallery field intentionally accepts any mix of "kids in action" and "finished ceramics" photos — the educator decides what to upload.
- The phone number is the single source of truth for the CTA. It appears in both `hero.ctaLabel` context and `finalCta.phoneNumber` — consider whether to store it once at the top level of `LandingPage` and reference it in both sections, to avoid the educator having to update it in two places.
