# Development Process Architecture

Stage: 009-A

## Feature directory

src/features/process

## Central content

src/content/process.ts

## Type definitions

src/types/process.ts

## Design configuration

src/features/process/process.config.ts

## Timeline utilities

src/features/process/process.utils.ts

## Search content

src/lib/seo/process-seo.ts

## Design foundation

src/features/process/process.module.css

## Planned components

ProcessHeading
ProcessCard
ProcessStepIcon
ProcessStepIndicator
ProcessTimeline
ProcessPath
ProcessProgress
ProcessMotion
ProcessClosing
Process

## Future agency migration

The process content is separated from the UI.

Future agency workflows may include:

- Marketplace account consultation.
- Store and listing audits.
- Marketplace strategy.
- Store setup and optimization.
- Advertising management.
- Ongoing reporting and growth planning.

Agency workflows must use their own verified content.

Reuse the process timeline, cards, design system
and animation infrastructure where appropriate.

The number of enabled stages should remain
configurable rather than fixed in the UI.

No agency mode is activated by this stage.

## Verification status

Foundation code only.

Homepage integration, visual components, SVG path
rendering and GSAP animation remain pending.