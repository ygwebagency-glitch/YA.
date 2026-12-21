# YA. Premium Not Found Page

## Entry point

src/app/not-found.tsx

Uses the native Next.js App Router
not-found convention.

## Components

NotFoundPage:
Shared internal-page composition.

ErrorArtwork:
CSS grid, copper glow, outlined
404 typography and animated rings.

ErrorContent:
Error message and recovery actions.

RecoverySearch:
Client-side destination search,
keyword matching and expandable links.

RecoveryCard:
Accessible internal navigation card.

## Content

src/types/not-found.ts
src/content/not-found.ts

Recovery destinations are centralized.

## Accessibility

Semantic headings and sections.
Native navigation links.
Accessible search label.
Live result count.
Keyboard focus indicators.
Reduced-motion support.

## Motion

Existing PageReveal integration.
Decorative CSS orbital animation.
No new animation dependencies.

## Performance

No external images.
No remote API calls.
No additional packages.
Small reusable components.

## Pending

Browser and mobile testing.
HTTP response status validation.
Global search integration review.
Final navigation consistency audit.