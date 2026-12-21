# Design 008-E - Animation SEO, GEO and Performance

Research date: 2026-12-10

## Official research

Google recommends server-side rendering or pre-rendering
where appropriate because not every crawler executes
JavaScript.

GSAP matchMedia supports responsive animation setup
and lifecycle cleanup.

## Implementation

- Essential content remains independent of animation.
- No content is fetched exclusively through scroll events.
- Section-specific animation controller.
- Responsive motion settings.
- Reduced-motion preference support.
- Shared bidirectional replay utility.
- Filter transition cleanup.
- Scoped GSAP lifecycle management.
- No global ScrollTrigger killAll calls.
- No animation transforms on card flip faces.
- No GSAP transforms on moving marquee tracks.

## Search terminology candidates

- GSAP ScrollTrigger Developer
- Interactive Website Developer
- Custom Website Animation Services
- Animated Next.js Website Development
- Responsive Website Development
- Performance-Focused Web Development
- Shopify Storefront Developer

These are relevance-based keyword candidates.
Search volume and competitor difficulty are unverified.

## Official sources

https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics

https://developers.google.com/search/docs/crawling-indexing/javascript/dynamic-rendering

https://gsap.com/docs/v3/GSAP/gsap.matchMedia/

https://gsap.com/docs/v3/Plugins/ScrollTrigger/

## Verification requirements

- Inspect rendered HTML after integration.
- Test both scroll directions.
- Test repeated section entry.
- Test keyboard focus and reduced motion.
- Test filter changes and animation cleanup.
- Measure actual performance after deployment.

Animation implementation does not guarantee
search ranking or AI search recommendations.
