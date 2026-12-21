export type HeroStorePosition =
  | "far-left"
  | "left"
  | "center"
  | "right"
  | "far-right";

export interface HeroStore {
  id: string;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  position: HeroStorePosition;
  href: string | null;
}

export interface HeroStat {
  id: string;
  value: number | null;
  suffix: string;
  label: string;
  verified: boolean;
}

export interface HeroAction {
  label: string;
  href: string;
}

export type HeroBadgeIcon =
  | "shopify"
  | "code"
  | "ebay"
  | "speed"
  | "mobile";

export interface HeroBadge {
  id: string;
  label: string;
  value?: string;
  icon: HeroBadgeIcon;
  verified: boolean;
}

export interface HeroContentData {
  availability: {
    label: string;
    active: boolean;
  };

  headline: {
    firstLine: string;
    secondLine: string;
    accent: string;
  };

  description: string;

  primaryAction: HeroAction;
  secondaryAction: HeroAction;

  stores: HeroStore[];
  badges: HeroBadge[];
  stats: HeroStat[];

  scrollLabel: string;
}
