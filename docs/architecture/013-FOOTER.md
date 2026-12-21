# YA. Global Compact Footer

## Architecture

Content:
src/content/footer.ts

Main component:
src/features/footer/Footer.tsx

Back-to-top:
components/BackToTop.tsx

Scroll reveal:
components/FooterMotion.tsx

Styles:
footer.module.css

Integration:
src/components/providers/Providers.tsx

## Design

Midnight Copper theme.
Compact navigation and social links.
Responsive oversized YA. wordmark.
Decorative copper glow.
No continuous animation.
No additional homepage CTA.

## Behavior

Footer is integrated into public Providers.
Existing admin bypass must remain intact.
Back-to-top uses native smooth scrolling.
Reduced-motion preferences are respected.

## Internal navigation

Homepage section anchors are temporary.
Replace them with dedicated page URLs after
the relevant routes are published.

## Publication requirements

Verify all social profile URLs.
Verify contact information.
Add privacy and legal links when pages exist.

## Future agency transformation

Centralize brand name, copyright owner,
business identity, navigation and social links.

Replace personal YA. branding with the
approved agency identity when migrating.

Preserve the global reusable footer architecture.