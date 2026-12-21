export const contactModes = [
  {
    id: "brief",
    title: "Start a Project",
    description: "Share requirements and scope",
  },
  {
    id: "booking",
    title: "Book a Consultation",
    description: "Request a consultation",
  },
  {
    id: "message",
    title: "Send a Quick Message",
    description: "Start a conversation",
  },
] as const;

export const budgetOptions = [
  "Under $500",
  "$500 - $1,000",
  "$1,000 - $2,500",
  "$2,500 - $5,000",
  "$5,000+",
  "To be discussed",
] as const;

export const timelineOptions = [
  "Within 2 weeks",
  "Within 1 month",
  "Within 2-3 months",
  "Flexible",
  "To be discussed",
] as const;

export const briefSteps = [
  "Shopify or eBay Service",
  "Budget & Timeline",
  "Requirements",
  "Contact Details",
] as const;

export const contactExpectations = [
  {
    title: "Share your requirements",
    description:
      "Share your Shopify store or eBay marketplace context, priorities and requirements.",
  },
  {
    title: "Discuss the right approach",
    description:
      "Review the requested Shopify or eBay scope, deliverables and any access requirements.",
  },
  {
    title: "Agree on the next steps",
    description:
      "Confirm the deliverables, project quote and suitable development timeline.",
  },
] as const;
