# Issue 8: Final CTA section

**Type:** AFK  
**Status:** done  
**Blocked by:** Issue 3 (HygraphClient)

## What to build

Implement the `FinalCta` section component. Renders a closing headline and a prominent `tel:` phone link — the last conversion opportunity for visitors who have scrolled through the full page.

## Acceptance criteria

- [x] `FinalCta` renders the headline from Hygraph data
- [x] Phone number renders as a `<a href="tel:...">` link using the top-level `phoneNumber` field
- [ ] Component test: given fixture props, headline text and `tel:` link are present in output
- [x] Section is visually correct on mobile and desktop
- [x] `npm run build` passes
