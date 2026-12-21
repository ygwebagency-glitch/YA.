import type {
  InternalPageHeroData,
} from "@/types/internal-page";

export type AboutValueIcon =
  | "code"
  | "design"
  | "performance"
  | "communication";

export interface AboutValue {
  id: string;
  title: string;
  description: string;
  icon: AboutValueIcon;
}

export interface AboutJourneyItem {
  id: string;
  label: string;
  title: string;
  description: string;
  focus: readonly string[];
}

export interface AboutToolkitGroup {
  title: string;
  technologies: readonly string[];
}

export interface AboutPlatformFocus {
  id: "shopify" | "ebay";
  label: string;
  title: string;
  description: string;
  capabilities: readonly string[];
  note: string;
}

export interface AboutPageContent {
  hero: InternalPageHeroData;

  biography: {
    title: string;
    paragraphs: readonly string[];
    capabilities: readonly string[];
  };

  values: readonly AboutValue[];
  platformFocus: readonly AboutPlatformFocus[];
  journey: readonly AboutJourneyItem[];
  toolkit: readonly AboutToolkitGroup[];

  portrait: {
    src: string | null;
    alt: string;
  };

  workspace: {
    src: string;
    alt: string;
  };
}
