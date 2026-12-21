import type { ProcessWorkflow } from "@/types/process";

export const processWorkflows: readonly ProcessWorkflow[] = [
  {
    id: "shopify",
    label: "01 / SHOPIFY STOREFRONT",
    title: "Plan, build and refine your store.",
    description: "A Shopify workflow that moves from business context through implementation, quality review and a considered handoff.",
    steps: [
      { id: "shopify-discovery", number: "01", title: "Discovery & requirements", description: "Discuss the business, products, audience, current storefront and what the project needs to address.", deliverable: "Requirements and project brief", activities: ["Business goals", "Store context", "Scope and constraints"], icon: "discovery", order: 1, enabled: true },
      { id: "shopify-research", number: "02", title: "Store & competitor research", description: "Review the existing store and relevant market references to understand product journeys, content and storefront opportunities.", deliverable: "Store and reference review", activities: ["Theme and page review", "Product presentation", "Relevant competitor references"], icon: "strategy", order: 2, enabled: true },
      { id: "shopify-strategy", number: "03", title: "Strategy & design planning", description: "Agree the page priorities, interface direction, theme approach and review checkpoints before implementation.", deliverable: "Agreed implementation plan", activities: ["Page hierarchy", "Design direction", "Theme scope"], icon: "design", order: 3, enabled: true },
      { id: "shopify-development", number: "04", title: "Development & optimization", description: "Implement the agreed Shopify theme and storefront changes, including suitable usability and performance refinements.", deliverable: "Shopify changes in the agreed scope", activities: ["Theme implementation", "Responsive refinement", "Product journey improvements"], icon: "development", order: 4, enabled: true },
      { id: "shopify-quality", number: "05", title: "Quality assurance", description: "Review agreed pages and interactions across supported screen sizes and check work against the project requirements.", deliverable: "Reviewed storefront changes", activities: ["Responsive checks", "Interaction review", "Scope verification"], icon: "testing", order: 5, enabled: true },
      { id: "shopify-delivery", number: "06", title: "Delivery & ongoing support", description: "Complete the handoff, share relevant implementation notes and discuss any separately agreed support needs.", deliverable: "Project handoff and next-step plan", activities: ["Merchant review", "Handoff notes", "Support discussion"], icon: "launch", order: 6, enabled: true },
    ],
  },
  {
    id: "ebay",
    label: "02 / EBAY MARKETPLACE",
    title: "Assess, optimize and improve seller workflows.",
    description: "A seller-led workflow that establishes account context, authorized access, task boundaries and review points before work begins.",
    steps: [
      { id: "ebay-assessment", number: "01", title: "Account & store assessment", description: "Understand the seller's priorities, store context, available information and requested operational support.", deliverable: "Seller context and scope notes", activities: ["Seller goals", "Store and listing context", "Authorized access boundaries"], icon: "discovery", order: 1, enabled: true },
      { id: "ebay-research", number: "02", title: "Market & competitor research", description: "Review relevant product and visible competitor information to inform the agreed research task, without predicting sales or placement.", deliverable: "Research summary for the agreed scope", activities: ["Product context", "Visible listing comparisons", "Research limitations"], icon: "strategy", order: 2, enabled: true },
      { id: "ebay-listing-strategy", number: "03", title: "Product & listing strategy", description: "Organize available product details and listing priorities around accurate information and current marketplace requirements.", deliverable: "Agreed listing priorities", activities: ["Item information", "Listing structure", "Seller-approved content"], icon: "design", order: 3, enabled: true },
      { id: "ebay-optimization", number: "04", title: "Listing & store optimization", description: "Complete accepted listing or store updates using seller-authorized workflows and the agreed content boundaries.", deliverable: "Documented in-scope listing updates", activities: ["Listing content", "Store presentation", "Seller review"], icon: "development", order: 4, enabled: true },
      { id: "ebay-monitoring", number: "05", title: "Performance monitoring", description: "Review available seller-provided or authorized platform information against agreed review questions; platform decisions remain outside the scope of control.", deliverable: "Contextual review and observations", activities: ["Available account information", "Listing review", "Next-step observations"], icon: "testing", order: 5, enabled: true },
      { id: "ebay-ongoing", number: "06", title: "Ongoing management & improvement", description: "Discuss recurring listing or operational tasks and agree responsibilities, cadence and follow-up scope with the seller.", deliverable: "Agreed operating plan or handoff", activities: ["Task ownership", "Review cadence", "Follow-up priorities"], icon: "launch", order: 6, enabled: true },
    ],
  },
];

export const processPrinciples = [
  {
    id: "communication",
    title: "Clear communication",
    description:
      "Discuss requirements, share relevant progress and clarify important decisions throughout the project.",
  },
  {
    id: "scope",
    title: "Defined project scope",
    description:
      "Agree on the required features, expected deliverables and project boundaries before implementation.",
  },
  {
    id: "refinement",
    title: "Review and refinement",
    description:
      "Review the experience against agreed requirements and address relevant feedback before delivery.",
  },
] as const;

export const processExpectations = [
  {
    question: "What happens before development begins?",
    answer:
      "We discuss your Shopify storefront or eBay marketplace requirements, relevant assets and preferred outcomes. Scope and deliverables are agreed before work begins.",
  },
  {
    question: "How is the project timeline determined?",
    answer:
      "The timeline depends on the agreed Shopify or eBay scope, available information, dependencies and review requirements. A schedule is discussed before implementation.",
  },
  {
    question: "Can I request changes during development?",
    answer:
      "Feedback and refinements can be discussed during the project. Requests outside the agreed scope may require adjustments to the timeline or project cost.",
  },
  {
    question: "What happens when the Shopify or eBay work is ready?",
    answer:
      "The agreed storefront or marketplace deliverables are reviewed. Handover notes and any ongoing support are arranged according to the project agreement.",
  },
] as const;
