# YA. Dedicated Testimonials Page

Route: /testimonials

## Source of truth

src/content/testimonials.ts
src/types/testimonials.ts

Existing testimonial records and preview
content are reused.

The homepage testimonial section is unchanged.

## Feature architecture

src/features/testimonials-page/

TestimonialsPage:
Server-rendered page composition.

ReviewCard:
Client identity, quote, validated rating,
local avatar and safe source links.

ReviewExplorer:
Search and project-based filtering.

ReviewFilters:
Accessible search and filter controls.

ReviewEmptyState:
Honest production state when no approved
testimonials are available.

CollaborationValues:
Proposed working relationship principles.

useReviewExplorer:
Reusable client-side filtering logic.

review.utils.ts:
Rating, source and publication validation.

## Existing carousel

The existing TestimonialSpotlight component
is reused with a maximum of five items.

## Publication policy

Public reviews must be enabled, verified
and approved for publication.

Names and quotes must be non-empty.

Preview data is development-only.

Preview items do not display genuine
verification badges or star ratings.

Verification flags require owner review.
They do not perform independent verification.

Source links must use HTTPS.

Remote avatars are not loaded automatically.

## Future admin integration

The future database-backed review manager
should support:

Draft, pending, approved and archived states.
Client publication consent.
Evidence and source records.
Rating validation.
Avatar management.
Featured review selection.
Display order and visibility.
Approval history and administrator audit logs.

## Pending

Actual client feedback and publication consent.
Owner approval of collaboration principles.
Database and review submission workflow.
Full responsive and browser validation.
Sitemap integration.