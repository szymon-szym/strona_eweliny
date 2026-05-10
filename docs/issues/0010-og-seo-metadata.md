# Issue 10: OG / SEO metadata

**Type:** AFK  
**Status:** done  
**Blocked by:** Issue 4 (Hero section — SeoHead already implemented there)

## What to build

Verify and harden the SEO and Open Graph metadata so the page previews correctly when shared on WhatsApp, Facebook, and other platforms. All values come from the `seo` field in Hygraph.

## Acceptance criteria

- [x] `<title>` renders the value from `seo.title`
- [x] `<meta name="description">` renders the value from `seo.description`
- [x] `og:title`, `og:description`, and `og:image` are present and correct in the page `<head>`
- [x] `og:image` points to the Hygraph-hosted image URL (when uploaded)
- [ ] Link preview verified manually on at least one platform (WhatsApp or Facebook debugger)
- [x] `npm run build` passes with no missing metadata warnings

## Notes

OG image field added to Hygraph Seo component. Upload an image in Hygraph to enable og:image meta tag.
