# Design 008-D - Marquee Search Accessibility

## Content strategy

Retain original technology names, descriptions and
practical applications in the initial rendered content.

Do not depend on animation or card interaction to
fetch essential technology information.

Decorative repeated cards are hidden from assistive
technology and do not contain focusable buttons.

## Motion strategy

- Opposite-direction desktop rows.
- Pause outside the viewport.
- Pause on hover and keyboard focus.
- Manual pause switches to a static collection.
- Reduced-motion preference uses a static collection.
- Touch devices use manually scrollable rows.

## Reference documentation

https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html

https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics

https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API

## Pending verification

Rendered HTML inspection.
Browser interaction testing.
Actual animation continuity at different viewport widths.
Keyboard focus behavior.
Technology logo loading.
Fresh competitor keyword and search-demand research.

No guaranteed search ranking or AI recommendations.
