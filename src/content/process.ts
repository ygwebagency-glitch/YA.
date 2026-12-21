import type {
  ProcessContentData,
  ProcessStep,
} from "@/types/process";

export const processContent: ProcessContentData = {
  eyebrow: "05 / E-COMMERCE PROJECT PROCESS",

  heading: {
    firstLine: "From the first idea.",
    accent: "To the final experience.",
  },

  description:
    "A structured workflow for Shopify storefront improvements and eBay marketplace tasks, with requirements, deliverables and review points agreed in advance.",

  signature: "YA. / THE E-COMMERCE PROJECT JOURNEY",

  steps: [
    {
      id: "discovery",
      number: "01",
      title: "Discovery & Consultation",

      description:
        "Understand the business goals, Shopify or eBay context, requested outcomes and constraints before work begins.",

      deliverable: "Project brief",

      activities: [
        "Business and audience research",
        "Project requirements",
        "Scope clarification",
      ],

      icon: "discovery",
      order: 1,
      enabled: true,
    },

    {
      id: "strategy",
      number: "02",
      title: "Strategy & Planning",

      description:
        "Define the storefront or marketplace tasks, sequence, responsibilities and review points for the agreed scope.",

      deliverable: "Project roadmap",

      activities: [
        "Website architecture",
        "Feature planning",
        "Technical strategy",
      ],

      icon: "strategy",
      order: 2,
      enabled: true,
    },

    {
      id: "design",
      number: "03",
      title: "Storefront Experience",

      description:
        "For Shopify scopes, shape a clear, responsive storefront interface around the brand and shopping journey.",

      deliverable: "Design direction",

      activities: [
        "Interface design",
        "Responsive layouts",
        "User experience planning",
      ],

      icon: "design",
      order: 3,
      enabled: true,
    },

    {
      id: "development",
      number: "04",
      title: "Development",

      description:
        "Implement agreed Shopify theme or storefront changes, or complete eBay listing tasks using seller-authorized workflows.",

      deliverable: "Functional website",

      activities: [
        "Frontend development",
        "Required functionality",
        "Component integration",
      ],

      icon: "development",
      order: 4,
      enabled: true,
    },

    {
      id: "testing",
      number: "05",
      title: "Testing & Optimization",

      description:
        "Review the agreed storefront changes or marketplace updates for completeness, usability and alignment with current platform requirements.",

      deliverable: "Tested website",

      activities: [
        "Cross-device testing",
        "Performance review",
        "Technical SEO checks",
      ],

      icon: "testing",
      order: 5,
      enabled: true,
    },

    {
      id: "launch",
      number: "06",
      title: "Launch & Handoff",

      description:
        "Confirm the agreed deliverables, share relevant notes and discuss any follow-up support in scope.",

      deliverable: "Live website and handoff",

      activities: [
        "Deployment preparation",
        "Live website verification",
        "Project documentation",
      ],

      icon: "launch",
      order: 6,
      enabled: true,
    },
  ],

  action: {
    label: "Discuss your project",
    href: "/contact?mode=brief",
  },

  closing: {
    heading: "A clear process. A better experience.",

    description:
      "Every stage has a defined purpose, helping keep Shopify and eBay work organized, transparent and aligned with agreed requirements.",
  },
};

export function getActiveProcessSteps(): ProcessStep[] {
  return processContent.steps
    .filter((step) => step.enabled)
    .sort((first, second) => first.order - second.order);
}

export function getProcessStepById(
  id: string
): ProcessStep | undefined {
  return processContent.steps.find(
    (step) => step.id === id
  );
}
