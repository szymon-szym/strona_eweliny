# Issue 9: Hygraph webhook → Vercel redeploy

**Type:** HITL  
**Status:** ready-for-manual-setup  
**Blocked by:** Issue 1 (project scaffold), Issue 2 (Hygraph content model)

## What to build

Wire up automatic redeployment: when the educator publishes a change in Hygraph, Vercel rebuilds and redeploys the site automatically. The educator should never need to trigger a deploy manually.

This is a manual configuration task in both the Vercel and Hygraph dashboards.

## Acceptance criteria

- [ ] A Vercel Deploy Hook URL is created for the production deployment
- [ ] The Deploy Hook URL is registered as a webhook in Hygraph (trigger: `PUBLISH` on `LandingPage`)
- [ ] End-to-end verified: editing and publishing content in Hygraph triggers a Vercel redeploy within ~1 minute
- [ ] The updated content is visible on the live site after the redeploy completes

## Documentation

See [docs/DEPLOYMENT.md](../DEPLOYMENT.md) for complete step-by-step instructions.
