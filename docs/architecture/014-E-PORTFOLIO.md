# YA. Dedicated Projects Portfolio

Route: /work

## Source of truth

src/content/projects.ts

Existing project content is reused.

No duplicate project repository is created.

Homepage project components remain unchanged.

## Feature architecture

src/features/portfolio-page/

PortfolioPage:
Server-rendered page composition.

PortfolioExplorer:
Interactive project collection.

PortfolioToolbar:
Search, category filters, sorting and layout controls.

PortfolioCard:
Reusable project presentation and expandable preview.

PortfolioEmpty:
Empty search state and reset action.

usePortfolioExplorer:
Filtering, sorting and incremental pagination.

## Publication registry

src/config/project-publication.ts

Case study links remain inactive until
individual project routes are implemented.

Stage 014-F will activate completed case study routes.

## Images and evidence

Existing local project assets are reused.

Temporary reference imagery is identified.

Concept projects are not represented as
verified completed client work.

No fabricated performance metrics or testimonials.

## Future CMS integration

Replace the project repository with a
database-backed content access layer.

Maintain stable project IDs and slugs.

Support project categories, media, status,
featured state and publication controls.

Existing portfolio components can consume
the same project data contract.

## Pending

Individual project case studies.
Verified project screenshots.
Project asset licensing.
Sitemap integration.
Production and browser testing.