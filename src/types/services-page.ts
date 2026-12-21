import type { InternalPageHeroData } from "@/types/internal-page";
import type { ServiceCatalogEntry } from "@/types/service-catalog";

export type { ServicePageSlug } from "@/types/service-catalog";

export type ServicePageIcon = ServiceCatalogEntry["icon"];

/** Backward-compatible name for consumers of the old service page model. */
export type ServicePageItem = ServiceCatalogEntry;

export interface ServicesPageContent {
  hero: InternalPageHeroData;
  services: readonly ServicePageItem[];
}
