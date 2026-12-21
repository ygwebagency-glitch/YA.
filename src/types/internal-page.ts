export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface InternalPageAction {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
}

export interface InternalPageHeroData {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  actions?: readonly InternalPageAction[];
}

export type InternalPageId =
  | "about"
  | "services"
  | "work"
  | "skills"
  | "process"
  | "testimonials"
  | "faq"
  | "contact"
  | "blog";

export interface InternalPageDefinition {
  id: InternalPageId;
  label: string;
  path: string;
  homepageAnchor?: string;
}