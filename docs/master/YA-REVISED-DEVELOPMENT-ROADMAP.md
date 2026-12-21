# YA. Portfolio — Revised Development Roadmap

Baseline: REV-001 audit, 2026-12-13. Statuses reflect repository inspection, not merely historical stage reports.

## Execution rules

- Finish one approved stage at a time; update `YA-DEVELOPMENT-PROGRESS.md` after each stage.
- Before modifying existing files, inspect Git status and current contents, preserve user work, and back up every existing file changed under `.ya-backups`.
- After each implementation stage run `npx tsc --noEmit` and `npx eslint src --ignore-pattern "src/generated/prisma/**" --max-warnings=0`. Run production/browser checks when appropriate and report actual outcomes only.
- Keep Next.js 16 documentation in view before changing framework code.
- Public positioning is exclusively “Yousaf Abbas — Shopify & eBay E-commerce Specialist.” Exactly two service categories are permitted: Shopify Services and eBay Services. Do not advertise standalone web/full-stack/custom website development, general UI/UX, Amazon, Etsy or unrelated services. Shopify-specific development/design/UI/UX/technical SEO/performance belongs under Shopify.
- Frontend-first strategy: complete REV-002 through REV-007 before resuming backend/desktop stages 015-G onward. Preserve existing technical/backend architecture, but do not expand backend modules as a dependency for public work.
- Do not connect Neon, request DB credentials, migrate, reset, or seed. Document and review schema proposals only.
- Keep indexing disabled until the owner approves the final production domain/content. Do not publish or deploy without approval.

## REV-001 — Project audit and prerequisite recovery — COMPLETE

Inspected the existing source, routes, package/configuration, project documentation, architecture and stage reports, design/motion/SEO setup, Prisma schema/generated client, server modules, YA. Studio modules, and historical backups. Recorded actual static validation results. Added permanent handoff, revised roadmap, progress baseline, and project rules to root `AGENTS.md` while preserving the generated Next.js instruction blocks.

## REV-002 — Updated professional positioning and centralized service architecture — COMPLETE

- Create one typed catalog/configuration for Shopify and eBay categories and proposed individual offerings.
- Include publication controls, stable slugs, descriptions, audience, deliverables, benefits, process, FAQs, metadata, and contact paths without duplicating catalog records.
- Map current homepage/service/detail content to the catalog and preserve published URLs. Add redirects only if a URL must change.
- Keep personal positioning. Exclude Amazon, Etsy, standalone web development and unrelated services. Do not add unverified qualifications, results, account reinstatement or sales promises.
- Review service model schema requirements (including category and publication/pricing support) and document them; do not migrate.
- Perform current source-backed keyword and competitor research before finalizing public service descriptions. Record limitation if research cannot be completed.
- Validation: TypeScript and ESLint.
- Result: centralized `src/content/service-catalog.ts` now drives public service projections and metadata; public navigation/search/content and portfolio categories use Shopify/eBay only. Proposed services requiring owner confirmation remain unavailable publicly. Existing unrelated project concepts are unpublished and their old detail paths redirect to `/work`. See REV-002 progress and research records.

## REV-003 — Homepage expansion

Comprehensively redesign the existing homepage with meaningful Shopify and eBay service introductions, e-commerce expertise, concept-labeled work, process, genuine trust, relevant FAQ preview, and contact paths. Use the shared catalog. Review unverified statistics/badges. Keep mobile accessibility and performance in scope.

## REV-004 — Service category and detail pages

Add dedicated Shopify and eBay category landing pages plus individual offering details, deliverables, benefits, service-specific FAQs, process, and quote CTAs. Preserve stable URLs and update internal links and metadata. Include marketplace policy boundaries.

## REV-005 — About, portfolio, skills and process

Expand these existing pages with accurate professional introduction, Shopify/eBay capabilities, tools, working philosophy, category-specific process, and verified work evidence. Clearly label concept projects; never invent client work/results.

## REV-006 — FAQ, blog, contact and navigation

Organize FAQs by Shopify, eBay, e-commerce, pricing, timeline and support. Keep blog taxonomy within Shopify and eBay e-commerce and publish only owner-approved articles. Make contact forms Shopify/eBay-service-aware and support project briefs/consultations without changing existing contact information. Update navigation and internal discovery.

## REV-007 — SEO/GEO/AEO, accessibility and performance

Complete current keyword/competitor research if not already completed in REV-002. Audit unique metadata, headings, canonical URLs, sitemap/robots safeguards, structured data, Open Graph, accessible alt text, internal links, accessibility, responsive behavior, performance and content accuracy. Keep production indexing off until domain/content approval. No ranking guarantees.

## Existing backend roadmap — resume at first incomplete stage after public revisions

Stages 015-B.1-R through 015-F.2 have local foundations with the gaps below; they are not production-complete.

### 015-G — Booking and scheduling

Build validated booking request/workflow, timezone-safe scheduling and Studio management. Do not enable public persistence before auth/database and abuse controls.

### 015-H — Services and pricing

Admin CRUD and publication/pricing controls against the reviewed typed data/schema model; keep public catalog and Studio consistent.

### 015-I — Website content management

Draft/published versioning, preview, permissions, audit trail and safe publication for site content.

### 015-J — Blog and media management

Draft workflow, approved publishing, secure media storage/validation and metadata. No unapproved AI-generated posts.

### 015-K — Real analytics

First-party events, GA4 and Search Console integrations; source/period/freshness, UTC storage and Asia/Karachi display; privacy/consent; true unavailable/stale states; filter bot/admin/dev traffic. Target 15-second first-party dashboard refresh where practical. Do not call Search Console delayed data real-time. Website collection must run while owner's desktop is off.

### 015-L — Desktop foundation

Electron restricted renderer, secure preload/context isolation/sandbox, validated IPC, HTTPS hosted API, OS-backed credential storage and session handling. No DB secrets in desktop.

### 015-M — Notifications and synchronization

Authenticated workspace-scoped notifications and hosted-backend sync; Windows notifications where appropriate. No full-offline claim.

### 015-N — Windows installer

Professional icon, EXE installer, shortcuts, secure distribution/update approach and verification.

### 015-O — Complete integration

Connect website, APIs, Studio modules, desktop and backend; verify failure states, freshness, permissions, audit trail and sync boundaries.

### 016 — Security, database, testing and deployment

Only after explicit owner decision on Neon/domain/production: review schema changes, credentials, migrations, seed policy (no dummy business data), RBAC, rate limits, CSRF/origin, privacy/consent, security review, automated/runtime/browser testing, backups/observability and deployment readiness. Never deploy without owner approval.

### 017 — Ultra Master AI Handoff

Produce verified code inventory, routes/API manifest, schema notes, component dependencies, design/motion specs, environment/deployment guide, SEO inventory and future agency migration roadmap. Exclude secrets/private client records; distinguish implemented, validated, runtime-tested, blocked and pending integration.

## Dependency notes

- Do public content stages before resuming 015-G, as requested.
- 015-G onward depend on reviewed service taxonomy and booking/privacy decisions; database-backed features also depend on future explicit authorization for database integration.
- 015-K must not depend on desktop being online; desktop consumes hosted services.
- 015-L/M/N depend on secure hosted auth/API contracts; installer follows functional desktop integration.
- 016 is a gate before production use, not permission to connect Neon or deploy.
