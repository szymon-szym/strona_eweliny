# Issue 7: FAQ section

**Type:** AFK  
**Status:** done  
**Blocked by:** Issue 3 (HygraphClient)

## What to build

Implement the `Faq` section component. Renders FAQ items as a native HTML accordion using `<details>`/`<summary>` — zero JavaScript, fully accessible out of the box.

## Acceptance criteria

- [x] `Faq` renders one `<details>` element per FAQ item from Hygraph data
- [x] Each `<details>` contains a `<summary>` with the question and a paragraph with the answer
- [x] Accordion works without JavaScript (native browser behaviour)
- [ ] Component test: given fixture props, the correct number of `<details>` elements is rendered and question/answer text is present
- [x] Section is visually correct on mobile and desktop
- [x] `npm run build` passes
