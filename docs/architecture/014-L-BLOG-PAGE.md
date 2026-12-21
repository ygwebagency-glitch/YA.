# YA. Premium Blog and Insights

Route: /blog

## Content architecture

src/types/blog.ts
src/content/blog.ts
src/config/blog-publication.ts

The blog uses a centralized, typed content
repository suitable for future CMS migration.

## Feature components

BlogPage:
Server-rendered page composition.

BlogExplorer:
Interactive search, filtering and pagination.

BlogSpotlight:
Featured article presentation.

BlogArtwork:
Local images and graceful icon fallback.

BlogCard:
Reusable editorial article card.

BlogToolbar:
Search, category filters and sorting.

BlogSidebar:
Topic discovery and internal navigation.

BlogPagination:
Six regular articles per page.

BlogNewsletter:
Newsletter design foundation without
collecting subscriber information.

## Publication policy

Six initial article concepts are provided.

They are drafts, not completed articles.
No fake authors, dates or reading times.

Development mode displays draft previews
when no published articles exist.

Production mode only displays approved,
enabled and completed articles whose
routes have been enabled.

The empty production blog is noindex.

## Image policy

Temporary images are illustrative.
Verify image rights and relevance
before public use.

Replace images without changing
the component architecture.

## Next.js compatibility

Static overview route.
No runtime URL parameter access.
No useSearchParams dependency.
No Cache Components configuration changes.

## Future CMS integration

Manage article titles, slugs, excerpts,
categories, tags, images and content.

Manage authors, publication dates,
revision dates and editorial approval.

Support drafts, published articles,
archived content and SEO fields.

Future backend should provide secure
admin authorization and content validation.

## Pending

014-M individual article routes.
Actual editorial article content.
Owner approval and publication.
Newsletter subscription backend.
Sitemap integration.
Browser and responsive testing.