import type {
  RecoveryDestination,
} from "@/types/not-found";

export const notFoundContent = {
  eyebrow: "A LITTLE OFF COURSE",

  title: "Lost in the digital space?",

  description:
    "The page you are looking for may have moved or no longer exists. Find your way back to the right destination.",

  primaryAction: "Back to Home",

  secondaryAction: "Find a Page",

  recoveryHeading: "Find your next destination.",

  recoveryDescription:
    "Explore the portfolio or search for the page you need.",
} as const;

export const recoveryDestinations:
  readonly RecoveryDestination[] = [
  {
    id: "home",
    title: "Home",
    description: "Return to the main portfolio.",
    href: "/",
    icon: "home",
    keywords: ["homepage", "main", "start"],
    featured: false,
  },
  {
    id: "about",
    title: "About Me",
    description: "Discover the person behind YA.",
    href: "/about",
    icon: "user",
    keywords: ["yousaf", "abbas", "developer", "profile"],
    featured: false,
  },
  {
    id: "services",
    title: "Services",
    description: "Explore development solutions.",
    href: "/services",
    icon: "services",
    keywords: [
      "shopify",
      "website",
      "development",
      "design",
      "redesign",
      "pricing",
    ],
    featured: true,
  },
  {
    id: "work",
    title: "Selected Work",
    description: "Explore projects and case studies.",
    href: "/work",
    icon: "work",
    keywords: [
      "portfolio",
      "projects",
      "case studies",
      "examples",
    ],
    featured: true,
  },
  {
    id: "skills",
    title: "Skills",
    description: "Discover the technical toolkit.",
    href: "/skills",
    icon: "skills",
    keywords: [
      "technology",
      "react",
      "next.js",
      "liquid",
      "tools",
    ],
    featured: false,
  },
  {
    id: "process",
    title: "Process",
    description: "Understand the development journey.",
    href: "/process",
    icon: "process",
    keywords: [
      "workflow",
      "timeline",
      "steps",
      "method",
    ],
    featured: false,
  },
  {
    id: "testimonials",
    title: "Testimonials",
    description: "Explore client feedback information.",
    href: "/testimonials",
    icon: "testimonials",
    keywords: ["reviews", "feedback", "clients"],
    featured: false,
  },
  {
    id: "faq",
    title: "Frequently Asked Questions",
    description: "Find answers to common questions.",
    href: "/faq",
    icon: "faq",
    keywords: ["help", "questions", "answers", "support"],
    featured: false,
  },
  {
    id: "blog",
    title: "Insights",
    description: "Explore development knowledge.",
    href: "/blog",
    icon: "blog",
    keywords: [
      "blog",
      "articles",
      "seo",
      "performance",
      "guides",
    ],
    featured: true,
  },
  {
    id: "contact",
    title: "Contact",
    description: "Discuss your next project.",
    href: "/contact?mode=brief",
    icon: "contact",
    keywords: [
      "email",
      "whatsapp",
      "hire",
      "booking",
      "message",
    ],
    featured: true,
  },
];