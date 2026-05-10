# Issue 1: Project scaffold

**Type:** AFK  
**Status:** done  
**Blocked by:** None — can start immediately

## What to build

Initialise the Astro project with all foundational dependencies and configuration so that every subsequent slice has a working base to build on.

End-to-end: running `npm run build` produces a deployable static site; pushing to the connected Vercel project triggers a successful deployment.

## Acceptance criteria

- [x] Astro project initialised with TypeScript
- [x] Tailwind CSS configured and working
- [x] A single warm/rounded Google Font (e.g. Nunito or Comfortaa) loaded for headings; system font stack used for body
- [x] Vercel Analytics integration installed and included in the base layout
- [x] Hygraph CDN domain (`media.graphassets.com`) added to Astro `image.domains` config
- [x] `HYGRAPH_ENDPOINT` environment variable wired up (read from `.env`, documented in `.env.example`)
- [ ] Project deploys successfully to Vercel with a `*.vercel.app` URL
- [x] `npm run build` passes with no errors
