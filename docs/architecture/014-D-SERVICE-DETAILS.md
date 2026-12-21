# YA. Individual Service Detail Pages

## Dynamic route

src/app/services/[slug]/page.tsx

Four service routes use one reusable template.

generateStaticParams enumerates enabled and
published service slugs.

Unknown or unpublished services return notFound.

## Content repositories

src/content/services-page.ts
src/content/service-details.ts

Shared commercial service information remains
in the overview service repository.

Detailed challenges, process steps, FAQs and
SEO information live in the detail repository.

## Publication registry

src/config/service-publication.ts

Controls service overview detail links and
related service navigation.

## Components

src/features/service-detail/

ServiceDetailPage:
Complete page composition.

ServiceChallenges:
Problem and solution presentation.

ServiceDeliverables:
Agreed scope and technology presentation.

ServiceProcess:
Keyboard-accessible interactive process tabs.

ServiceInvestment:
Quotation and configurable package presentation.

ServiceFAQ:
Service-specific accordion.

RelatedServices:
Links to other published service pages.

## Pricing

Quote-based pricing is currently displayed.

No invented package prices or currency values.

Package data supports future admin integration.

Actual package definitions remain empty.

## Assets

Reuse existing illustrative service images.

No unverified before-and-after comparisons.

Replace illustrative images with approved
project evidence when available.

## Future agency migration

Extend the service slug model, detail repository
and publication registry.

Move commercial content to a database-backed
repository during backend development.

Preserve existing service URLs.

## Pending

Dedicated contact page integration.
Service-specific inquiry context.
Service and breadcrumb structured data.
Sitemap integration.
Owner approval of service scope and content.
Full production and browser validation.

Comprehensive testing deferred to stage 016.