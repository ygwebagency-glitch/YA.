import type { MetadataRoute } from "next";

import {
  siteUrl,
  indexingEnabled,
} from "@/lib/seo/site.config";

import { internalPages } from "@/config/internal-pages";

import { getActiveServicePages } from "@/content/services-page";
import { serviceCategories } from "@/content/service-catalog";
import { getActiveProjects } from "@/content/projects";
import { getCaseStudy } from "@/content/case-studies";
import { getPublishedArticles } from "@/content/blog";
import { getPublishedTestimonials } from "@/content/testimonials";

import { isServicePublished } from "@/config/service-publication";
import { isProjectPublished } from "@/config/project-publication";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl || !indexingEnabled) {
    return [];
  }

  const articles = getPublishedArticles();

  const hasTestimonials =
    getPublishedTestimonials().some(
      item =>
        Boolean(item.name.trim()) &&
        Boolean(item.quote.trim())
    );

  const pages = Object.values(internalPages)
    .filter(page => {
      if (page.id === "blog") {
        return articles.length > 0;
      }

      if (page.id === "testimonials") {
        return hasTestimonials;
      }

      return true;
    })
    .map(page => page.path);

  const services = getActiveServicePages()
    .filter(service =>
      isServicePublished(service.slug)
    )
    .map(service =>
      `/services/${service.slug}`
    );

  const projects = getActiveProjects()
    .filter(project =>
      isProjectPublished(project.slug) &&
      Boolean(getCaseStudy(project.slug))
    )
    .map(project =>
      `/work/${project.slug}`
    );

  const paths = Array.from(
    new Set([
      "/",
      ...pages,
      serviceCategories.shopify.landingPath,
      serviceCategories.ebay.landingPath,
      ...services,
      ...projects,
    ])
  );

  const entries: MetadataRoute.Sitemap =
    paths.map(path => ({
      url: new URL(path, siteUrl).toString(),
    }));

  for (const article of articles) {
    const modified =
      article.updatedAt || article.publishedAt;

    const validDate =
      modified &&
      Number.isFinite(Date.parse(modified));

    entries.push({
      url: new URL(
        `/blog/${article.slug}`,
        siteUrl
      ).toString(),

      ...(validDate && modified
        ? { lastModified: modified }
        : {}),
    });
  }

  return entries;
}
