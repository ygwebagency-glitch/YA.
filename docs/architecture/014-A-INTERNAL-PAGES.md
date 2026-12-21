# YA. Internal Pages Foundation

## Purpose

Reusable public page architecture for the
YA. personal portfolio.

## Shared components

src/components/internal-page/

PageShell:
Semantic main landmark.

PageBreadcrumbs:
Accessible hierarchical navigation.

PageHero:
Configurable editorial hero with optional artwork.

PageSection:
Responsive content wrapper with spacing variants.

PageSectionHeading:
Consistent semantic section headings.

PageReveal:
Existing scroll replay integration.

PageAction:
Reusable internal and external navigation action.

PageCTA:
Reusable compact conversion panel.

## Design system

Preserve Midnight Copper identity.

Use existing global typography and design tokens.

Each dedicated page must have unique content
and a purpose-specific layout.

Do not duplicate the global navbar or footer.

## Route definitions

src/config/internal-pages.ts

Route definitions are not proof that a route exists.

Publish each page only after its implementation.

Do not add incomplete routes to the sitemap.

## Animation policy

Reuse existing scroll replay utilities.

Respect reduced-motion preferences.

Preloader runs on initial load and refresh only.

Avoid nested reveal animations on the same element.

## Content architecture

Keep content separate from presentation.

Future database and CMS integration should
replace content access without redesigning components.

## Future agency migration

Maintain reusable public components.

Separate brand identity from route structure.

Support future team profiles, service categories,
marketplace expertise and agency case studies.

Preserve published URLs or provide redirects.

Admin routes must remain isolated from public layouts.

No database or authentication implementation
is included in this stage.

## Validation

Basic TypeScript and ESLint checks only.

Full browser, visual, performance and accessibility
testing deferred to stage 016.