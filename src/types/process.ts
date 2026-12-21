export type ProcessIconName =
  | "discovery"
  | "strategy"
  | "design"
  | "development"
  | "testing"
  | "launch";

export type ProcessCardSide =
  | "left"
  | "right";

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverable: string;
  activities: string[];
  icon: ProcessIconName;
  order: number;
  enabled: boolean;
}

export interface ProcessContentData {
  eyebrow: string;

  heading: {
    firstLine: string;
    accent: string;
  };

  description: string;

  signature: string;

  steps: ProcessStep[];

  action: {
    label: string;
    href: string;
  };

  closing: {
    heading: string;
    description: string;
  };
}

export interface ProcessWorkflow {
  id: "shopify" | "ebay";
  label: string;
  title: string;
  description: string;
  steps: readonly ProcessStep[];
}
