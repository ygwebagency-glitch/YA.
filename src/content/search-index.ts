import type { SearchItem } from "@/types/search";

import { getActiveServicePages } from "@/content/services-page";
import { getActiveProjects } from "@/content/projects";
import { getCaseStudy } from "@/content/case-studies";
import { getPublishedArticles } from "@/content/blog";
import { serviceCategories } from "@/content/service-catalog";

import { isServicePublished } from "@/config/service-publication";
import { isProjectPublished } from "@/config/project-publication";

const pageEntries: SearchItem[] = [
  {
    id: "home",
    title: "Home",
    description: "Explore the YA. portfolio.",
    href: "/",
    category: "Page",
    keywords: ["home", "portfolio", "Shopify", "eBay", "e-commerce"],
  },
  {
    id: "about",
    title: "About Me",
    description: "Meet Yousaf Abbas, Shopify & eBay E-commerce Specialist.",
    href: "/about",
    category: "Page",
    keywords: ["about", "yousaf", "abbas", "Shopify", "eBay", "e-commerce specialist"],
  },
  {
    id: "services",
    title: "Services",
    description: "Explore Shopify services and eBay marketplace support.",
    href: "/services",
    category: "Page",
    keywords: ["Shopify", "eBay", "ecommerce", "storefront", "marketplace", "pricing"],
  },
  {
    id: "work",
    title: "Selected Work",
    description: "Explore portfolio projects and case studies.",
    href: "/work",
    category: "Page",
    keywords: ["work", "projects", "portfolio", "case studies"],
  },
  {
    id: "skills",
    title: "Skills & Technologies",
    description: "Discover development tools and technologies.",
    href: "/skills",
    category: "Page",
    keywords: ["skills", "technology", "react", "next.js", "liquid"],
  },
  {
    id: "process",
    title: "Working Process",
    description: "Understand the development journey.",
    href: "/process",
    category: "Page",
    keywords: ["process", "workflow", "timeline", "steps"],
  },
  {
    id: "testimonials",
    title: "Testimonials",
    description: "Explore client feedback information.",
    href: "/testimonials",
    category: "Page",
    keywords: ["reviews", "feedback", "testimonials"],
  },
  {
    id: "faq",
    title: "Frequently Asked Questions",
    description: "Find answers to common questions.",
    href: "/faq",
    category: "Page",
    keywords: ["faq", "questions", "answers", "help", "support"],
  },
  {
    id: "blog",
    title: "Blog & Insights",
    description: "Explore articles and development insights.",
    href: "/blog",
    category: "Page",
    keywords: ["blog", "articles", "insights", "learning", "seo"],
  },
  {
    id: "contact",
    title: "Contact & Booking",
    description: "Discuss your next project.",
    href: "/contact?mode=brief",
    category: "Page",
    keywords: ["contact", "hire", "booking", "email", "quote"],
  },
];

const serviceEntries: SearchItem[] =
  getActiveServicePages()
    .filter(service => isServicePublished(service.slug))
    .map(service => ({
      id: `service-${service.slug}`,
      title: service.title,
      description: service.description,
      href: `/services/${service.slug}`,
      category: "Service",
      keywords: [
        service.shortTitle,
        service.category,
        service.audience,
        service.requirement,
        ...service.technologies,
        ...service.deliverables,
      ],
    }));

const categoryEntries: SearchItem[] =
  (Object.values(serviceCategories)).map(category => ({
    id: `service-category-${category.id}`,
    title: category.label,
    description: category.description,
    href: category.landingPath,
    category: "Service",
    keywords: [category.shortLabel, ...category.searchTerms],
  }));

const projectEntries: SearchItem[] =
  getActiveProjects()
    .filter(project =>
      isProjectPublished(project.slug) &&
      Boolean(getCaseStudy(project.slug))
    )
    .map(project => ({
      id: `project-${project.slug}`,
      title: project.title,
      description: project.description,
      href: `/work/${project.slug}`,
      category: "Project",
      keywords: [
        project.subtitle,
        project.categoryLabel,
        project.status,
        ...project.technologies,
      ],
    }));

const articleEntries: SearchItem[] =
  getPublishedArticles().map(article => ({
    id: `article-${article.slug}`,
    title: article.title,
    description: article.excerpt,
    href: `/blog/${article.slug}`,
    category: "Article",
    keywords: [
      article.category,
      ...article.tags,
      article.seo.primaryKeyword,
      ...article.seo.relatedKeywords,
      ...article.seo.searchQuestions,
    ],
  }));

export const searchIndex: SearchItem[] =
  Array.from(
    new Map(
      [
        ...pageEntries,
        ...serviceEntries,
        ...categoryEntries,
        ...projectEntries,
        ...articleEntries,
      ].map(item => [item.href, item])
    ).values()
  );
