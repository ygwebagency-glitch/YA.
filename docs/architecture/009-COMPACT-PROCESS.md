# Compact Homepage Process

The homepage prioritizes concise content, conversion
and excellent responsive user experience.

## Design decision

The original extended SVG timeline is reserved
for the dedicated /process page.

The homepage uses six compact interactive steps
and a single visible detail panel.

## Architecture

Content: src/content/process.ts
Types: src/types/process.ts
Entry: src/features/process/Process.tsx
Interaction: components/ProcessJourney.tsx
Heading: components/ProcessHeading.tsx
Motion: components/ProcessMotion.tsx
Styles: compact-process.module.css

## Responsive layout

Desktop: six columns.
Tablet: three columns.
Mobile: two columns.

All detail panels share a grid area so changing
steps does not change the section height.

## Accessibility

Keyboard navigation with Left and Right arrows,
Home and End, native buttons and ARIA tabs.
Reduced-motion preference is respected.

## Future agency conversion

Reuse the interactive journey with verified
marketplace-specific process content.

The full SVG timeline remains a future internal
page feature.

## Homepage policy

Avoid unnecessarily long sections.
Move detailed content to dedicated pages.
Prioritize performance, accessibility and UX.