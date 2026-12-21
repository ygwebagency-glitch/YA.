import type {
  SkillItem,
  SkillFilterId,
  SkillRow,
  SkillsContentData,
} from "@/types/skills";

export const skillsContent: SkillsContentData = {
  eyebrow: "04 / E-COMMERCE SKILLS",

  heading: {
    firstLine: "Practical skills.",
    accent: "Considered tools.",
  },

  description:
    "Explore the tools used for Shopify themes and storefronts, alongside eBay marketplace listing and seller operations.",

  action: {
    label: "Explore my e-commerce toolkit",
    href: "/skills",
  },

  filters: [
    {
      id: "all",
      label: "All Technologies",
    },
    {
      id: "ecommerce",
      label: "E-commerce",
    },
    {
      id: "frontend",
      label: "Frontend",
    },
    {
      id: "animation",
      label: "Animation",
    },
    {
      id: "tools",
      label: "Tools",
    },
  ],

  rows: [
    {
      id: 1,
      direction: "left",
      duration: 34,
    },
    {
      id: 2,
      direction: "right",
      duration: 40,
    },
    {
      id: 3,
      direction: "left",
      duration: 37,
    },
  ],

  skills: [
    {
      id: "shopify",
      name: "Shopify",
      category: "ecommerce",
      categoryLabel: "E-commerce",
      description:
        "Custom Shopify store development, theme customization and responsive ecommerce storefront interfaces.",
      applications: [
        "Storefront development",
        "Theme customization",
      ],
      icon: "/images/skills/shopify.svg",
      brandColor: "#95BF47",
      fallbackLabel: "S",
      row: 1,
      order: 1,
      enabled: true,
    },

    {
      id: "ebay",
      name: "eBay",
      category: "ecommerce",
      categoryLabel: "Marketplace Operations",
      description:
        "eBay e-commerce services spanning listing quality and seller workflows, with individual scopes confirmed for each engagement.",
      applications: [
        "Listing optimization",
        "Seller operations",
      ],
      icon: null,
      brandColor: "#F4EFE8",
      fallbackLabel: "",
      row: 1,
      order: 2,
      enabled: true,
    },

    {
      id: "liquid",
      name: "Liquid",
      category: "ecommerce",
      categoryLabel: "Theme Development",
      description:
        "Shopify Liquid theme customization for dynamic storefront content, reusable sections and custom theme features.",
      applications: [
        "Custom Shopify sections",
        "Dynamic theme templates",
      ],
      icon: "/images/skills/liquid.svg",
      brandColor: "#95BF47",
      fallbackLabel: "{% %}",
      row: 1,
      order: 2,
      enabled: true,
    },

    {
      id: "nextjs",
      name: "Next.js",
      category: "frontend",
      categoryLabel: "Web Framework",
      description:
        "Next.js and React knowledge for Shopify storefront components when a project calls for a custom storefront experience.",
      applications: [
        "Shopify storefront interfaces",
        "Component-based storefront features",
      ],
      icon: "/images/skills/nextjs.svg",
      brandColor: "#F4EFE8",
      fallbackLabel: "N",
      row: 1,
      order: 3,
      enabled: true,
    },

    {
      id: "react",
      name: "React",
      category: "frontend",
      categoryLabel: "UI Development",
      description:
        "Reusable interface components and interactions that support Shopify storefront requirements.",
      applications: [
        "Component development",
        "Interactive interfaces",
      ],
      icon: "/images/skills/react.svg",
      brandColor: "#61DAFB",
      fallbackLabel: "R",
      row: 1,
      order: 4,
      enabled: true,
    },

    {
      id: "typescript",
      name: "TypeScript",
      category: "frontend",
      categoryLabel: "Programming",
      description:
        "Type-safe application development with clearer component interfaces and maintainable code.",
      applications: [
        "Type-safe components",
        "Maintainable applications",
      ],
      icon: "/images/skills/typescript.svg",
      brandColor: "#3178C6",
      fallbackLabel: "TS",
      row: 2,
      order: 5,
      enabled: true,
    },

    {
      id: "javascript",
      name: "JavaScript",
      category: "frontend",
      categoryLabel: "Programming",
      description:
        "Interactive Shopify theme features and dynamic storefront behavior.",
      applications: [
        "Website interactions",
        "Dynamic functionality",
      ],
      icon: "/images/skills/javascript.svg",
      brandColor: "#F7DF1E",
      fallbackLabel: "JS",
      row: 2,
      order: 6,
      enabled: true,
    },

    {
      id: "html5",
      name: "HTML5",
      category: "frontend",
      categoryLabel: "Web Structure",
      description:
        "Semantic storefront structure that supports accessible Shopify interfaces and readable product content.",
      applications: [
        "Semantic markup",
        "Accessible page structure",
      ],
      icon: "/images/skills/html5.svg",
      brandColor: "#E34F26",
      fallbackLabel: "HTML",
      row: 2,
      order: 7,
      enabled: true,
    },

    {
      id: "css3",
      name: "CSS3",
      category: "frontend",
      categoryLabel: "Web Styling",
      description:
        "Responsive Shopify theme layouts and storefront presentation across screen sizes.",
      applications: [
        "Responsive layouts",
        "Custom visual design",
      ],
      icon: null,
      brandColor: "#1572B6",
      fallbackLabel: "CSS",
      row: 2,
      order: 8,
      enabled: true,
    },

    {
      id: "gsap",
      name: "GSAP",
      category: "animation",
      categoryLabel: "Motion Design",
      description:
        "GSAP ScrollTrigger animations and interactive motion for Shopify storefront experiences.",
      applications: [
        "ScrollTrigger animations",
        "Interactive transitions",
      ],
      icon: "/images/skills/gsap.svg",
      brandColor: "#88CE02",
      fallbackLabel: "GSAP",
      row: 3,
      order: 9,
      enabled: true,
    },

    {
      id: "tailwindcss",
      name: "Tailwind CSS",
      category: "frontend",
      categoryLabel: "CSS Framework",
      description:
        "Consistent responsive interface development using reusable utility-based styling.",
      applications: [
        "Responsive interfaces",
        "Design systems",
      ],
      icon: "/images/skills/tailwindcss.svg",
      brandColor: "#38BDF8",
      fallbackLabel: "TW",
      row: 3,
      order: 10,
      enabled: true,
    },

    {
      id: "git",
      name: "Git",
      category: "tools",
      categoryLabel: "Version Control",
      description:
        "Source-code version management for organized development and controlled project changes.",
      applications: [
        "Version control",
        "Development workflow",
      ],
      icon: "/images/skills/git.svg",
      brandColor: "#F05032",
      fallbackLabel: "Git",
      row: 3,
      order: 11,
      enabled: true,
    },

    {
      id: "figma",
      name: "Figma",
      category: "tools",
      categoryLabel: "Interface Design",
      description:
        "Interface planning and visual prototyping for Shopify storefront experiences and e-commerce journeys.",
      applications: [
        "UI/UX planning",
        "Design preparation",
      ],
      icon: "/images/skills/figma.svg",
      brandColor: "#F24E1E",
      fallbackLabel: "F",
      row: 3,
      order: 12,
      enabled: true,
    },
  ],

  discovery: {
    eyebrow: "TECHNICAL CAPABILITIES",

    heading:
      "Shopify, eBay & E-commerce",

    description:
      "Yousaf Abbas focuses on Shopify storefront development, eBay marketplace services and e-commerce UI/UX. Shopify implementation uses relevant theme and frontend technologies; proposed service scopes remain subject to confirmation.",
  },
};

export function getActiveSkills(): SkillItem[] {
  return skillsContent.skills
    .filter((skill) => skill.enabled)
    .sort((a, b) => a.order - b.order);
}

export function getSkillsByCategory(
  category: SkillFilterId
): SkillItem[] {
  const skills = getActiveSkills();

  if (category === "all") {
    return skills;
  }

  return skills.filter(
    (skill) => skill.category === category
  );
}

export function getSkillsByRow(
  row: SkillRow
): SkillItem[] {
  return getActiveSkills().filter(
    (skill) => skill.row === row
  );
}

export function getSkillById(
  id: string
): SkillItem | undefined {
  return getActiveSkills().find(
    (skill) => skill.id === id
  );
}


