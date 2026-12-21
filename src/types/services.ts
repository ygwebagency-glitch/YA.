import type { ServiceIcon } from "@/types/service-catalog";

export type { ServiceIcon } from "@/types/service-catalog";

export interface ServiceImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  temporary: boolean;
}

/** Homepage display projection of the central service catalog. */
export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  icon: ServiceIcon;
  image: ServiceImage;
  features: string[];
  technologies: string[];
  href: string;
  enabled: boolean;
  order: number;
}

export interface ServicesContentData {
  eyebrow: string;
  heading: {
    firstLine: string;
    accent: string;
  };
  description: string;
  action: {
    label: string;
    href: string;
  };
  services: ServiceItem[];
}
