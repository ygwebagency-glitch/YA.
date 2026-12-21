export interface CaseStudyObjective {
  title: string;
  description: string;
}

export interface CaseStudyStep {
  title: string;
  description: string;
}

export interface CaseStudyOutcome {
  label: string;
  value: string;
  methodology: string;
  verified: boolean;
}

export interface CaseStudyContent {
  headline: string;
  overview: string;
  objectives: readonly CaseStudyObjective[];
  approach: readonly CaseStudyStep[];
  outcomes: readonly CaseStudyOutcome[];

  seo: {
    title: string;
    description: string;
    primaryKeyword: string;
    relatedKeywords: readonly string[];
    searchQuestions: readonly string[];
  };
}