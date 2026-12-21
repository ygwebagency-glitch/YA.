# YA. Dedicated FAQ Page

Route: /faq

## Source of truth

src/content/faq.ts
src/types/faq.ts

The existing FAQ repository is reused.
Homepage FAQ content remains unchanged.

## Feature architecture

src/features/faq-page/

FAQPage:
Server-rendered page composition.

FAQExplorer:
Interactive FAQ interface.

FAQSidebar:
Dynamic category navigation and counts.

FAQConversation:
Search, results and chat-style presentation.

FAQMessage:
Accessible expandable question and answer.

useFAQExplorer:
Reusable filtering and selection logic.

## Animation

Smooth answer expansion.
Brief decorative typing animation.
Existing page-level scroll replay.
Reduced-motion support.

The typing effect does not generate answers.
This is a prepared FAQ, not a live chatbot.

## Next.js architecture

Static route without runtime URL parameters.
No changes to Cache Components settings.
No useSearchParams dependency.

## Future admin integration

Manage FAQ questions, answers, categories,
publication status, featured status and order.

Homepage and dedicated FAQ page should
continue sharing one content repository.

## Pending

Owner approval of existing FAQ answers.
Browser and responsive validation.
Database-backed content management.
Sitemap integration.