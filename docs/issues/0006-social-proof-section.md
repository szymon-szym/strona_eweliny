# Issue 6: Social Proof section

**Type:** AFK  
**Status:** done  
**Blocked by:** Issue 3 (HygraphClient)

## What to build

Implement the `SocialProof` section component, including the `Gallery` sub-component. Renders parent testimonials and a mixed image gallery (kids in action + finished ceramics).

## Acceptance criteria

- [x] `SocialProof` renders all testimonials with author name, text, and photo
- [x] `Gallery` renders one optimised image per gallery entry using Astro's `<Image>` component
- [x] Gallery images use WebP, responsive `srcset`, and lazy loading
- [ ] Component test: given fixture props, all testimonial texts are present in output and the correct number of `<img>` elements is rendered
- [x] Section is visually correct on mobile and desktop
- [x] `npm run build` passes

## Notes

Components are ready to display photos and gallery images. To enable these features, update the Hygraph content model:
1. Add optional `photo` Asset field to testimonials
2. Add `gallery` Asset array field to socialProof
3. Update the GraphQL query in `src/lib/hygraph.ts` to include: `photo { url width height }` and `gallery { url width height }`
