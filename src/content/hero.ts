import type { HeroContentData } from "@/types/hero";

export const heroContent: HeroContentData = {
  availability: {
    label: "Available for new projects",
    active: true,
  },

  headline: {
    firstLine: "Shopify & eBay",
    secondLine: "E-commerce",
    accent: "Specialist.",
  },

  description:
    "Yousaf Abbas — Shopify & eBay E-commerce Specialist. Focused on thoughtful Shopify storefronts and eBay marketplace operations.",

  primaryAction: {
    label: "View My Work",
    href: "/work",
  },

  secondaryAction: {
    label: "Let's Talk",
    href: "/contact?mode=brief",
  },

  stores: [
    {
      id: "store-01",
      title: "Audio Store",
      category: "E-commerce",
      image: "/images/hero-stack/1.png",
      imageAlt: "Dark audio storefront concept",
      position: "far-left",
      href: null,
    },
    {
      id: "store-02",
      title: "Fashion Store",
      category: "E-commerce",
      image: "/images/hero-stack/2.png",
      imageAlt: "Minimal fashion storefront concept",
      position: "left",
      href: null,
    },
    {
      id: "store-03",
      title: "Premium Headphones",
      category: "E-commerce",
      image: "/images/hero-stack/3.png",
      imageAlt: "Premium headphones storefront concept",
      position: "center",
      href: null,
    },
    {
      id: "store-04",
      title: "SadaMart Storefront",
      category: "Shopify Concept",
      image: "/images/projects/sadamart/preview.jpg",
      imageAlt: "SadaMart Shopify storefront concept",
      position: "right",
      href: null,
    },
    {
      id: "store-05",
      title: "Interior Store",
      category: "E-commerce",
      image: "/images/hero-stack/5.png",
      imageAlt: "Modern furniture storefront concept",
      position: "far-right",
      href: null,
    },
  ],

  badges: [
    {
      id: "shopify",
      label: "Shopify",
      icon: "shopify",
      verified: true,
    },
    {
      id: "liquid",
      label: "Liquid",
      icon: "code",
      verified: true,
    },
    {
      id: "ebay",
      label: "eBay",
      icon: "ebay",
      verified: false,
    },
    {
      id: "speed",
      label: "Speed",
      icon: "speed",
      verified: false,
    },
    {
      id: "mobile",
      label: "Mobile-first",
      icon: "mobile",
      verified: true,
    },
  ],

  stats: [
    {
      id: "experience",
      value: 4,
      suffix: "+",
      label: "Years Experience",
      verified: false,
    },
    {
      id: "projects",
      value: null,
      suffix: "+",
      label: "Projects Delivered",
      verified: false,
    },
    {
      id: "responsive",
      value: 100,
      suffix: "%",
      label: "Responsive Builds",
      verified: false,
    },
  ],

  scrollLabel: "Scroll to explore",
};
