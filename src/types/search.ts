export type SearchCategory =
  | "Page"
  | "Service"
  | "Project"
  | "Article";

export interface SearchItem {
  id: string;
  title: string;
  description: string;
  href: string;
  category: SearchCategory;
  keywords: string[];
}