import {
  publishedServices,
  getPublishedServiceBySlug,
} from "@/content/service-catalog";
import type { ServiceSlug } from "@/types/service-catalog";

/** Compatibility export derived from the sole service catalog. */
export const publishedServiceSlugs: readonly ServiceSlug[] =
  publishedServices.map(service => service.slug);

export function isServicePublished(slug: string): slug is ServiceSlug {
  return Boolean(getPublishedServiceBySlug(slug));
}
