# Design 008-C - Technology Card SEO and GEO

Research date: 2026-12-10

## Research findings

Google Search does not depend on clicking interactive
controls to discover page content.

Technology descriptions must be included in the initial
rendered HTML rather than fetched only after a card flip.

W3C guidance requires accessible and dismissible
hover-based information.

## Search terminology

- Custom Shopify Store Development
- Shopify Liquid Theme Customization
- Next.js Website Development
- React Frontend Development
- Type-Safe Web Development
- Interactive Website Development
- Semantic Website Development
- Responsive Website Design
- GSAP ScrollTrigger Animations
- Responsive Tailwind CSS Development
- Version-Controlled Development
- UI/UX Design and Prototyping

These are relevance-based keyword candidates.
Search volumes and ranking difficulty are not verified.

## Implemented

- Local SVG logos with text fallback.
- CSS-based 3D card rotation.
- Mouse, touch and keyboard interactions.
- Escape dismissal.
- Accessible technology descriptions.
- Technology information included in initial markup.
- Reduced-motion alternatives.
- Non-interactive decorative card variant.
- Natural technical descriptions.
- Reusable static technology grid.

## Upcoming marquee requirements

Decorative duplicates must remain aria-hidden and
must not introduce duplicate focusable controls.

The original technology cards must remain accessible.

Provide a persistent pause control for continuous motion.

Use the static grid for filtered and reduced-motion
layouts where continuous movement is unsuitable.

## Official sources

https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading

https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus

https://www.w3.org/TR/wcag/

## Limitations

The cards require browser testing after integration.

Accessible markup does not guarantee WCAG conformance.

Actual crawler visibility, indexing and AI recommendations
require deployment and further verification.

Technology capabilities must be approved by the owner.
