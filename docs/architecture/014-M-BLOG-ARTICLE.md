# YA. Individual Blog Articles

Public route: /blog/[slug]
Development preview: /blog/preview

## Architecture

BlogArticlePage composes reusable article components.

ArticleHeader renders the headline, artwork and
available author/date/reading-time information.

ArticleNavigation provides native anchor navigation,
collapsible contents and scroll-based progress.

ArticleBody renders semantic sections and lists.

ArticleReferences validates HTTP/HTTPS source URLs.

ArticleShare supports LinkedIn, WhatsApp and copying.

ArticleAuthor uses actual article author information.

RelatedArticles ranks available articles by category
and shared tags.

ArticleStructuredData generates BlogPosting JSON-LD
when a valid production-style HTTPS origin exists.

## Next.js compatibility

Runtime params are resolved inside a Suspense boundary.

No empty generateStaticParams array is used.

Cache Components remain enabled.

Runtime metadata and route behavior must be verified
during the production build audit.

## Publication

Public article routes use getArticleBySlug.

Unapproved and unpublished articles return notFound.

Development preview uses illustrative sample content.

The preview route is unavailable in production.

No draft publication settings have been changed.

## Future CMS

Reuse the BlogArticle data model.

Add validated content editing, author management,
image management and publication controls.

Rich code blocks and MDX content require a future
extension to the existing BlogSection model.

## Pending

Production build verification.
Browser testing.
Final image licensing and replacement.
Actual editorial approval.
Sitemap integration.
Admin CMS integration.