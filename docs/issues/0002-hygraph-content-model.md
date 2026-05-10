# Issue 2: Hygraph content model setup

**Type:** HITL  
**Status:** done  
**Blocked by:** None — can start immediately (parallel with issue 1)

## What to build

Create the `LandingPage` singleton content model in Hygraph and seed it with placeholder content so that issue 3 (`HygraphClient`) has real data to query against.

This is a manual task performed in the Hygraph UI — there is no API for schema creation.

The agreed content model (from the PRD):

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

`phoneNumber` is a top-level field — single source of truth passed into both Hero and Final CTA.

## Acceptance criteria

- [x] `LandingPage` singleton model created in Hygraph with all fields above
- [x] All field names use clear, plain-language labels (Polish labels preferred where Hygraph supports it)
- [x] At least one placeholder entry exists for each repeatable field (testimonials, gallery images, values items, FAQ items)
- [x] The Hygraph Content API endpoint is accessible and returns a valid `LandingPage` query response
- [x] `HYGRAPH_ENDPOINT` value is noted and available for use in issue 3
