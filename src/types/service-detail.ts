export interface ServiceChallenge {
  problem: string;
  solution: string;
  description: string;
}

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface ServiceQuestion {
  question: string;
  answer: string;
}

export interface ServicePackage {
  id: string;
  title: string;
  description: string;
  deliverables: readonly string[];
  price: number | null;
  currency: string | null;
  enabled: boolean;
}

export interface ServiceDetailContent {
  headline: string;
  introduction: string;

  challenges: readonly ServiceChallenge[];

  process: readonly ServiceProcessStep[];

  faq: readonly ServiceQuestion[];

  packages: readonly ServicePackage[];

}
