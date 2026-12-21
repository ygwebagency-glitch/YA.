import type { AboutContentData } from "@/types/about";

export const aboutContent: AboutContentData = {
  eyebrow: "01 / About me",

  heading: {
    firstLine: "E-commerce,",
    accent: "with intention.",
  },

  name: "Yousaf Abbas",

  role: "Shopify & eBay E-commerce Specialist",

  introduction: {
    eyebrow: "The person behind YA.",

    title:
      "Commerce needs clarity.",

    paragraphs: [
      "I’m Yousaf Abbas, a Shopify & eBay E-commerce Specialist. I focus on the details that shape an online shopping experience: how products are presented, how storefronts feel to use and how marketplace tasks are scoped.",

      "Every project starts with its context. For Shopify, that means understanding the storefront, products and customer journey. For eBay, it means clarifying the seller’s priorities and agreeing the work before it begins.",
    ],
  },

  availability: {
    active: true,
    label: "Available for new projects",
  },

  images: {
    portrait: {
      src: "/images/about/portrait-real.webp",
      alt: "Yousaf Abbas portrait",
      width: 768,
      height: 768,
      temporary: false,
    },

    workspace: {
      src: "/images/about/workspace.jpg",
      alt: "Developer workspace reference",
      width: 1200,
      height: 800,
      temporary: true,
    },

    development: {
      src: "/images/about/development.jpg",
      alt: "Software development environment",
      width: 1000,
      height: 750,
      temporary: true,
    },
  },

  capabilities: [
    {
      id: "clean-code",
      title: "Clean Code",
      description:
        "Structured, reusable and maintainable development.",
      icon: "code",
    },
    {
      id: "responsive-design",
      title: "Mobile-first",
      description:
        "Thoughtful experiences across screen sizes.",
      icon: "responsive",
    },
    {
      id: "performance",
      title: "Performance-focused",
      description:
        "Development with speed and efficiency in mind.",
      icon: "performance",
    },
    {
      id: "design",
      title: "Purposeful Design",
      description:
        "Visual clarity combined with functional interfaces.",
      icon: "design",
    },
  ],

  technologies: [
    {
      id: "shopify",
      name: "Shopify",
      category: "E-commerce",
    },
    {
      id: "liquid",
      name: "Liquid",
      category: "Theme Development",
    },
    {
      id: "react",
      name: "React",
      category: "Frontend",
    },
    {
      id: "nextjs",
      name: "Next.js",
      category: "Storefront Technology",
    },
    {
      id: "typescript",
      name: "TypeScript",
      category: "Development",
    },
    {
      id: "gsap",
      name: "GSAP",
      category: "Animation",
    },
  ],

  resume: {
    title: "Always building. Always improving.",

    description:
      "Explore my professional background and technical capabilities.",

    file: null,
    enabled: false,
  },

  action: {
    label: "More about me",
    href: "/about",
  },
};
