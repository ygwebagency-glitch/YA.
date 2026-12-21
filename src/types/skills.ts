export type SkillCategory =
  | "ecommerce"
  | "frontend"
  | "animation"
  | "tools";

export type SkillFilterId =
  | "all"
  | SkillCategory;

export type SkillRow = 1 | 2 | 3;

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  categoryLabel: string;
  description: string;
  applications: string[];
  icon: string | null;
  brandColor: string;
  fallbackLabel: string;
  row: SkillRow;
  order: number;
  enabled: boolean;
}

export interface SkillFilter {
  id: SkillFilterId;
  label: string;
}

export interface SkillRowConfig {
  id: SkillRow;
  direction: "left" | "right";
  duration: number;
}

export interface SkillsContentData {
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

  filters: SkillFilter[];

  skills: SkillItem[];

  rows: SkillRowConfig[];

  discovery: {
    eyebrow: string;
    heading: string;
    description: string;
  };
}

export interface SkillsPracticeCategory {
  id: "shopify" | "ebay";
  label: string;
  title: string;
  introduction: string;
  capabilities: readonly string[];
  scopeNote: string;
}
