# YA. Dedicated Skills Page

Route: /skills

## Source of truth

src/content/skills.ts

The existing active skills repository is reused.
No duplicate technology inventory is created.

The homepage skills section remains unchanged.

## Supporting content

src/content/skills-page.ts

Category descriptions and practical application
summaries for the dedicated skills page.

## Components

src/features/skills-page/

SkillsPage:
Server-rendered page composition.

SkillsOverview:
Category summaries and dynamic technology counts.

TechnologyExplorer:
Search and category filtering interface.

TechnologyFilters:
Accessible search and category controls.

TechnologyCard:
Local technology logos, descriptions and
expandable practical applications.

SkillsApplications:
Development capabilities and service navigation.

useTechnologyExplorer:
Reusable filtering and search logic.

## Motion

Shared PageReveal scroll replay system.

Local CSS card entrance and expansion transitions.

Reduced-motion preferences are respected.

## Content policy

No fabricated skill percentages.
No invented certifications.
No invented experience years.
No unsupported client or performance claims.

## Future admin integration

The skill repository can be migrated to a
database-backed content layer.

Future administration can manage technology
names, descriptions, categories, icons,
applications, display order and enabled state.

## Pending

Owner verification of skill descriptions.
Technology logo licensing review.
Individual service deep-link integration.
Production and browser validation.
Sitemap and structured data integration.