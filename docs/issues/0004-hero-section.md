# Issue 4: Hero section

**Type:** AFK  
**Status:** done  
**Blocked by:** Issue 3 (HygraphClient)

## What to build

Implement the `Hero` section component and wire up `SeoHead`. This is the above-the-fold first impression: headline, subhead, image, and a `tel:` CTA link. Also the first slice to render a full page end-to-end (page → HygraphClient → Hero + SeoHead).

## Acceptance criteria

- [x] `Hero` renders headline, subhead, and image from Hygraph data
- [x] CTA renders as a `<a href="tel:...">` link using the top-level `phoneNumber` field
- [x] `SeoHead` renders `<title>`, `<meta name="description">`, and Open Graph tags from the `seo` field
- [x] Image uses Astro's `<Image>` component (WebP, responsive `srcset`, lazy loading)
- [x] Component test: given fixture props, required text and `tel:` link are present in output
- [ ] Page is visually correct on mobile and desktop
- [x] `npm run build` passes
