# YA. Portfolio — Master Development Handoff

Audit baseline: 2026-12-13 (Asia/Karachi)
Repository: `D:\ya-portfolio`
Owner: Yousaf Abbas
Brand: YA.
Admin workspace: YA. Studio

## Purpose and current position

This is an existing Next.js App Router personal portfolio, not a greenfield project. The approved professional identity is “Yousaf Abbas — Shopify & eBay E-commerce Specialist.” Public services are exclusively Shopify and eBay e-commerce services, with exactly two primary categories: Shopify Services and eBay Services. Shopify storefront/theme development, store design, Shopify-specific UI/UX and conversion optimization, technical SEO, and performance optimization belong under Shopify Services. Do not advertise standalone web development, full-stack development, custom websites, general UI/UX design, Amazon, Etsy, or unrelated services. Technical stack, backend infrastructure, and reusable source components may remain without being advertised as services. Keep YA. personal today and preserve workspace-aware foundations for possible future agency operation.

REV-001 audit and documentation are complete. REV-002 centralization and scope correction are complete; REV-003 homepage redesign is next. Existing user changes were present before this audit and were preserved. The approved frontend-first strategy requires completing REV-002 through REV-007 before resuming backend and desktop work.

## Verified architecture

- Next.js 16.5.0, React 19.3.1, TypeScript strict mode, App Router, Tailwind CSS 4/Turbopack loader configuration, CSS modules and global styles.
- Main source areas: `src/app` routes; `src/features` page/section modules; `src/components`; `src/content`; `src/config`; `src/types`; `src/animations` and `src/hooks`; `src/lib/seo`; `src/server` modules, auth, database, email, security and HTTP helpers.
- Existing routes: `/`, `/about`, `/services`, `/services/[slug]`, `/work`, `/work/[slug]`, `/skills`, `/process`, `/testimonials`, `/faq`, `/blog`, `/blog/[slug]`, `/blog/preview`, `/contact`, `/admin`, `/admin/login`, `/admin/preview`, `/api/v1/health`, `/api/v1/auth/status`, `/api/v1/inquiries`, plus metadata routes for sitemap, robots and Open Graph.
- Package scripts include dev/build/start/lint and Prisma generate/validate/migrate/deploy/status/studio commands. `package-lock.json` exists. Both package manifests had pre-existing working-tree changes during this audit; do not overwrite or reset them.
- Next.js configuration uses top-level `turbopack`, `cacheComponents`, and `partialPrefetching`. The installed Next.js 16 upgrade, agent-upgrade, and Route Handler docs were consulted before preparing repository guidance.

## Current visual and motion system

Retain the Midnight Copper palette: `#0B1012`, `#0F1619`, `#141D20`, `#1A2528`, `#223034`, `#35484D`, `#F4EFE8`, `#93A3A5`, copper `#E8845C`, champagne `#E9D8B4`. Existing typography configuration uses Space Grotesk, Inter, and JetBrains Mono. Avoid generic template styling, excessive cards, and unnecessary gradients.

GSAP, ScrollTrigger, and Lenis are already installed and used. The shared replay reveal uses `onEnter`, `onEnterBack`, `onLeave`, and `onLeaveBack` with `once: false`, and checks reduced motion. Spotlight preloader configuration totals 3.5 seconds, with a reduced-motion path. Verify initial-load-only behavior and interaction/layout behavior during future browser review; source presence is not equivalent to runtime validation.

## Business and service architecture

REV-002 centralizes public service definitions in `src/content/service-catalog.ts`, with strongly typed Shopify/eBay categories, stable slugs, publication state, deliverables, benefits, SEO terms/questions, and contact paths. Homepage cards, services-page entries, detail metadata, and publication checks derive from that catalog. Proposed individual services remain `owner-review` unless already publicly approved; current public items stay under Shopify. Service detail/category routes are prepared for future public stages without publishing unavailable offerings. Do not duplicate service definitions in public page modules. Future YA. Studio service management must use the same two-category taxonomy while preserving workspace/RBAC boundaries; document any Prisma model proposal without migrating.

Only two categories may appear in service, portfolio, skill discovery, blog taxonomy, FAQ categorization, contact selections, search and future admin service management. Existing archived unrelated portfolio concepts remain in source history but are not public, and legacy detail URLs redirect to `/work`.

Existing portfolio records are clearly typed as concept work; current examples include SadaMart, MediStore, and TravelGo concepts. Do not relabel them as completed client work. Published testimonial content is empty; only non-published preview placeholder copy exists.

## SEO and indexing safeguards

SEO helpers include site URL validation, per-page SEO data, canonical/metadata utilities, JSON-LD (Person, WebSite, Service, BreadcrumbList), Open Graph image, robots, sitemap, and AI discovery helpers. Indexing requires a valid HTTPS `NEXT_PUBLIC_SITE_URL`, `SITE_INDEXABLE=true`, production `NODE_ENV`, and production Vercel environment if set. Keep this safeguard until the owner approves domain and final content. SEO configuration, structured data, search metadata and internal search use Shopify/eBay positioning only. Fresh REV-002 research confirms eBay Seller Center emphasizes accurate listing titles, item specifics, identifiers and listing tools; Shopify theme guidance emphasizes performance and accessibility. Qualitative competitor reviews show common eBay service groupings around listing quality, account/store operations, inventory/orders and promotions; competitor claims are not evidence about Yousaf and are not copied. No defensible keyword-volume or competitor-ranking statistics were established. See `docs/research/REV-002-KEYWORD-COMPETITOR-RESEARCH.md`. No ranking guarantees.

## YA. Studio and backend status

Prisma 7 PostgreSQL architecture and a 26-file generated client exist locally. The schema has workspace, membership, client, conversation, message, project, booking, service/package, content/article, media, website/search metrics, notification, audit log, and workspace settings models. The schema is workspace-scoped and uses UTC timestamps. It currently has no durable authentication-session model and its `Service` category still needs review to support the Shopify/eBay-only catalog and publication/pricing requirements. `prisma/migrations` is absent. Neon is intentionally postponed; no connection, credentials, migrations, or seeds were used or requested.

Authentication utilities cover password hashing, token handling, cookies, permission checks, and fail-closed provider contracts. Actual session persistence and login are absent: auth status returns 503; the admin root remains unavailable unless access can be resolved, and the current provider is unavailable. Login UI validates locally only. `/admin/preview` is development-only and contains no real business data.

The Studio navigation includes Overview, Inbox, Clients, Projects, Bookings, Services & Pricing, Website Content, Blog, Media Library, Analytics, and Settings. Overview/inbox/clients/projects have UI and/or service foundations. Module selection is local React state; remaining modules are placeholders. No management API route tree exists. `POST /api/v1/inquiries` intentionally returns 503; the contact UI is not wired to it. Health is an unauthenticated liveness response only. No real analytics collection/provider sync or desktop application is implemented.

Backend stage documents describe foundations and explicitly list integration gaps. Treat those reports as design/status evidence, not proof of a production-connected feature. Do not expose protected records or bypass access control.

## Desktop requirements

The desktop document proposes Electron with sandboxed renderer, context isolation, restricted navigation, validated IPC, OS-backed credential storage, HTTPS, hosted-backend synchronization, EXE installer, shortcuts, and notifications. No Electron source, package, installer, or runtime exists yet. Hosted analytics must continue when the owner's PC is off. Do not claim full offline operation.

## Verified roadmap status

- Public architecture through the existing 014 page foundations: route/page modules exist for About, Services and details, Work/case studies, Skills, Process, Testimonials, FAQ, Contact, Blog/article, and 404. This verifies file presence and static validation, not browser quality or complete updated business content.
- 015-B.1-R database foundation: Prisma schema and generated client exist; no migration/runtime DB verification. Database integration is intentionally blocked by owner policy.
- 015-C auth foundation: security utilities and access contracts exist; persistent sessions, sign-in, and configured administrator are missing.
- 015-D admin workspace: shell/preview, overview, local login form, navigation search, notification drawer and shared components exist; production auth and data are absent; several modules remain placeholders.
- 015-E.1 inbox interface: implemented as preview UI; no persistent live data.
- 015-E.2 messaging backend: server-side repositories/services/policies/validation exist; no authenticated API, live DB, or durable delivery integration.
- 015-E.3 website inquiries: transaction-oriented service and email adapter exist; public handler is disabled with 503 and contact form is not connected.
- 015-F.1 client management: UI and workspace-scoped service foundations exist; no authenticated API or live data.
- 015-F.2 project management: UI and workspace-scoped service foundations exist; no authenticated API or live data.
- 015-G through 015-O and 016-017: not implemented; see revised roadmap.

## Known issues and pending decisions

1. Complete REV-003 through REV-007 public content and UX work, strictly within Shopify and eBay e-commerce.
2. Audit homepage/long-page quality against the expanded content brief; presence of a section is not evidence it satisfies the new content requirement.
3. Reconcile historical audit reports with current routes: the 2026-12-10 search audit says dedicated Work/Service/Contact routes are pending, but those routes are now present. Treat browser/Lighthouse checks as pending.
4. Current project image data is marked temporary/reference; replace only with owner-approved genuine work or clearly labeled concept assets.
5. Review unverified hero statistics and badges before public claims are reused; `verified: false` metadata does not itself prevent display.
6. Review schema changes for service category/publication/price support and auth sessions, then document and review before any future production migration.
7. Confirm production domain and content approval before indexing.
8. Recheck research before expanding public service SEO if intended query scope materially changes. Do not treat qualitative research as search volume or ranking measurement.
9. Bookings, service/pricing, CMS, blog/media, analytics, desktop, notifications, installer and full integration are pending.
10. Git status was already substantially dirty at audit start: modified `.gitignore`, `package.json`, `package-lock.json`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, plus numerous untracked application, docs, Prisma, image and integration files. Preserve this work.

## Security, data and change controls

Never print environment values. Neon remains postponed: no connection or credential request, migration, reset, seed, or dummy business records. Unavailable data is unavailable/null, not fabricated zero. Keep private APIs authenticated, workspace-scoped, permission-checked and fail-closed. Do not publish/deploy without explicit approval. Back up existing files under `.ya-backups` before edits. Never use destructive Git commands.

## REV-001 validation record

- `npx tsc --noEmit`: exit code 0 (executed 2026-12-13).
- `npx eslint src --ignore-pattern "src/generated/prisma/**" --max-warnings=0`: exit code 0 (executed 2026-12-13).
- Production build, browser/responsive audit, accessibility audit, runtime/database integration: not run in REV-001.
- No keyword/competitor research was required to complete this audit; it remains required before finalizing public service SEO content.

## Next implementation step

REV-003: comprehensive premium homepage redesign within the Shopify and eBay e-commerce focus, drawing on the centralized catalog, with accurate evidence labels and no unverified claims.
