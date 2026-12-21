export type RecoveryIcon =
  | "home"
  | "user"
  | "services"
  | "work"
  | "skills"
  | "process"
  | "testimonials"
  | "faq"
  | "blog"
  | "contact";

export interface RecoveryDestination {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: RecoveryIcon;
  keywords: readonly string[];
  featured: boolean;
}