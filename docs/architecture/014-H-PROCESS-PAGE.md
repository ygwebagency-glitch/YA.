# YA. Dedicated Development Process Page

Route: /process

## Source of truth

src/content/process.ts

The existing active development process
repository is reused.

The homepage compact process remains unchanged.

## Supporting content

src/content/process-page.ts

Collaboration principles and common client
expectations.

## Feature architecture

src/features/process-page/

ProcessPage:
Server-rendered page composition.

ProcessRoadmap:
Responsive S-shaped development journey.

ProcessStage:
Reusable stage card with icon, description
and expected deliverable.

ProcessPrinciples:
Project collaboration principles.

ProcessExpectations:
Native accessible details and summary controls.

useJourneyAnimation:
GSAP ScrollTrigger-based journey animation.

## Animation policy

The SVG path progresses with downward scrolling
and reverses with upward scrolling.

Stage nodes reflect scroll progress.

Mobile devices use a compact vertical track.

The animation does not represent actual
project completion status.

Reduced-motion preferences disable
scroll-linked animation.

GSAP contexts, observers and listeners
are cleaned up on unmount.

## Future admin integration

Development stages can be migrated to
database-backed content management.

Future admin controls can manage stage names,
descriptions, deliverables, icons, order
and publication status.

## Pending

Browser verification of path alignment.
Animation smoothness and responsive QA.
Owner approval of collaboration policies.
Sitemap and structured data integration.