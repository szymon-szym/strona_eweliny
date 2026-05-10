# Issue 3: HygraphClient + getLandingPage()

**Type:** AFK  
**Status:** done  
**Blocked by:** Issue 1 (project scaffold), Issue 2 (Hygraph content model)

## What to build

Implement the `HygraphClient` module — the single point of contact between the Astro build and Hygraph. Exposes one function: `getLandingPage()`, which fetches the `LandingPage` singleton and returns a fully-typed object.

All GraphQL query details are internal to this module. Callers receive a typed `LandingPage` value and never touch GraphQL directly.

## Acceptance criteria

- [x] `getLandingPage()` returns a correctly shaped, typed `LandingPage` object matching the agreed content model
- [x] The function reads `HYGRAPH_ENDPOINT` from the environment; throws a clear error if it is missing
- [x] Tests cover the happy path: given a mock Hygraph response, `getLandingPage()` returns the correct shape
- [x] Tests cover the error path: malformed response and network failure both produce a meaningful error
- [x] `npm run build` fetches real data from Hygraph and completes without errors
