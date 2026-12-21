import type { ServiceCategoryId } from "@/types/service-catalog";

export type ProjectCategory = ServiceCategoryId;
export type StoredProjectCategory = ProjectCategory | "archived-legacy";

export type ProjectStatus =
  | "concept"
  | "in-progress"
  | "completed";

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  temporary: boolean;
}

export interface ProjectComparison {
  before: ProjectImage;
  after: ProjectImage;
  enabled: boolean;
  verified: boolean;
}

export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: StoredProjectCategory;
  categoryLabel: string;
  status: ProjectStatus;

  cover: ProjectImage;
  preview: ProjectImage;
  comparison: ProjectComparison | null;

  gallery: ProjectImage[];
  technologies: string[];
  services: string[];

  featured: boolean;
  enabled: boolean;
  order: number;

  href: string;
  liveUrl: string | null;
}

export interface ProjectFilter {
  id: "all" | ProjectCategory;
  label: string;
}

export interface WorkContentData {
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

  filters: ProjectFilter[];
  projects: ProjectItem[];
}
