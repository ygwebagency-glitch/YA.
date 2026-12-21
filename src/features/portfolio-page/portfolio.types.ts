import type {
  ProjectCategory,
} from "@/types/projects";

export type PortfolioCategory =
  | "all"
  | ProjectCategory;

export type PortfolioSort =
  | "featured"
  | "project-order"
  | "alphabetical";

export type PortfolioView =
  | "grid"
  | "list";