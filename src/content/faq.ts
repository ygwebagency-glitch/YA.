import type { FAQItem } from "@/types/faq";

export const faqContent: FAQItem[] = [
  { id: "ecommerce-services", category: "support", question: "Which platforms do you support?", answer: "My professional focus is Shopify e-commerce and eBay marketplace support. The right scope depends on your store or seller context, requested work and access requirements.", featured: true, enabled: true, order: 1 },
  { id: "existing-shopify-store", category: "shopify", question: "Can you redesign an existing Shopify store?", answer: "A redesign can address storefront structure, theme presentation, navigation, responsive layouts and product journeys. The existing theme, content and required functionality are reviewed before the scope is agreed.", featured: true, enabled: true, order: 2 },
  { id: "shopify-theme", category: "shopify", question: "Can you customize a Shopify theme?", answer: "Theme sections, templates and settings can be discussed against the store's requirements and the theme's technical constraints. The specific changes and handoff are confirmed before implementation.", featured: false, enabled: true, order: 3 },
  { id: "shopify-product-pages", category: "shopify", question: "Can product pages and shopping journeys be reviewed?", answer: "Yes. Product information, page hierarchy, responsive presentation and relevant storefront interactions can be reviewed. Any changes are scoped to the store and materials available.", featured: false, enabled: true, order: 4 },
  { id: "shopify-performance", category: "shopify", question: "Can you improve Shopify store performance or SEO?", answer: "A review can identify technical opportunities in theme code, assets, metadata and storefront structure. Search placement and performance scores depend on many factors, so specific rankings or scores are not guaranteed.", featured: false, enabled: true, order: 5 },
  { id: "ebay-listing-scope", category: "ebay", question: "What eBay marketplace work can we discuss?", answer: "Requests may cover product and competitor research, listing content, search-friendly listing information and seller workflows. Availability, seller authorization and the exact task scope are confirmed before an engagement.", featured: false, enabled: true, order: 6 },
  { id: "ebay-html", category: "ebay", question: "Can an eBay listing description use HTML?", answer: "A description format can be discussed for the listing and seller requirements, subject to current eBay content, security and compatibility rules. The final content should remain accurate and compliant with applicable marketplace policies.", featured: false, enabled: true, order: 7 },
  { id: "ebay-search-placement", category: "ebay", question: "Can eBay listing work guarantee search placement or sales?", answer: "No. Visibility and sales depend on buyer demand, item data, competition and marketplace systems. No ranking or sales outcome is guaranteed.", featured: true, enabled: true, order: 8 },
  { id: "ebay-account-reinstatement", category: "ebay", question: "Can you guarantee eBay account reinstatement or defect removal?", answer: "No. eBay makes account and policy decisions. Any discussed support is limited to a policy-conscious review and possible next steps, without a guaranteed outcome.", featured: false, enabled: true, order: 9 },
  { id: "project-pricing", category: "pricing", question: "How much does a Shopify or eBay project cost?", answer: "Pricing depends on the requested work, complexity, existing setup and deliverables. Share your requirements for a project-specific quotation. No fixed package or price is implied unless it is explicitly listed and agreed.", featured: true, enabled: true, order: 10 },
  { id: "packages", category: "pricing", question: "Are service packages available?", answer: "Any package, included tasks and price need to be confirmed in writing for the relevant service. If a published package does not fit, the scope can be discussed as a custom quotation.", featured: false, enabled: true, order: 11 },
  { id: "project-timeline", category: "process", question: "How long will my project take?", answer: "The schedule depends on the agreed scope, access, content, dependencies and review time. A proposed timeline is discussed before work begins; it is not a guaranteed launch date until agreed.", featured: true, enabled: true, order: 12 },
  { id: "project-start", category: "process", question: "What happens after I send a project brief?", answer: "The requirements and platform context can be reviewed, then scope, deliverables, responsibilities and next steps can be discussed. Preparing an email or consultation request does not itself confirm a booking or project.", featured: false, enabled: true, order: 13 },
  { id: "project-access", category: "process", question: "Will you need access to my store or seller account?", answer: "Access needs depend on the work. Any required access, permissions and responsibilities should be agreed first and provided by the account owner through suitable platform controls. Never send passwords in a contact form or email.", featured: false, enabled: true, order: 14 },
  { id: "communication", category: "support", question: "How will project communication work?", answer: "The communication channel and review points are agreed during project planning. Requirements, feedback and decisions should be documented clearly so both sides understand the current scope.", featured: false, enabled: true, order: 15 },
  { id: "ongoing-support", category: "support", question: "Can ongoing support be discussed?", answer: "Ongoing Shopify or eBay support can be discussed as a separate scope, including responsibilities, access and review cadence. Availability is confirmed before any recurring work is agreed.", featured: false, enabled: true, order: 16 },
  { id: "consultation-confirmation", category: "support", question: "Does submitting a consultation request book a call?", answer: "No. The form prepares an email request for you to review and send. A consultation is not booked until the request is received and a time is confirmed directly.", featured: false, enabled: true, order: 17 },
];

export function getActiveFAQs(): FAQItem[] {
  return faqContent
    .filter((item) => item.enabled)
    .sort((a, b) => a.order - b.order);
}

export function getHomepageFAQs(): FAQItem[] {
  const featuredIds = new Set([
    "existing-shopify-store",
    "ebay-search-placement",
    "project-pricing",
  ]);

  return getActiveFAQs().filter(item => featuredIds.has(item.id));
}
