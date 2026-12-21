# YA. Individual Project Case Studies

## Dynamic routes

/work/sadamart
/work/medistore
/work/travelgo

Route implementation:
src/app/work/[slug]/page.tsx

Unknown, inactive and unpublished projects
return notFound.

## Content architecture

src/content/projects.ts
Shared project repository.

src/content/case-studies.ts
Detailed project-specific content.

src/types/case-study.ts
Objectives, approach, outcomes and SEO contracts.

src/config/project-publication.ts
Publication registry.

## Feature components

src/features/case-study/

CaseStudyPage:
Reusable server-rendered page composition.

CaseStudyImage:
Responsive image and fallback presentation.

CaseStudyGallery:
Deduplicated supporting project imagery.

CaseStudyObjectives:
Project design and development objectives.

CaseStudyApproach:
Development approach timeline.

CaseStudyComparison:
Verified before-and-after visual evidence.

CaseStudyOutcomes:
Verified outcomes with measurement methodology.

NextProject:
Circular published-project navigation.

## Evidence policy

All three current projects are concepts.

Proposed objectives and approaches must not
be represented as verified client work.

Temporary imagery remains clearly identified.

Comparisons require enabled and verified data
and non-temporary images.

Outcomes require verified data and methodology.

No invented revenue, conversion or performance
metrics are published.

## Future administration

Project details, images, objectives, approaches,
outcomes and publication controls can be moved
to the future database-backed content layer.

When a concept becomes a completed project,
update both repositories with approved facts.

## Pending

Real project screenshots and licensing.
Interactive comparison slider.
Project-specific social preview images.
Structured data and sitemap integration.
Owner content approval.
Full production and browser validation.