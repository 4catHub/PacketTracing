export type Category = 'workflow' | 'attack' | 'failure' | 'algorithm' | 'architecture';

export interface ComplexityInfo {
  best: string;
  avg: string;
  worst: string;
  space: string;
  stable?: boolean;
}

export interface RelatedItem {
  slug: string;
  category: Category;
  relation?: string;
}

export interface AdoptionCase {
  region: string;
  organization: string;
  useCase: string;
  sourceTitle: string;
  sourceUrl: string;
  verifiedAt: string;
}

export interface ContentItem {
  slug: string;
  category: Category;
  title: string;
  subtitle: string;
  tags: string[];
  description: string;
  steps?: string[];
  examples: string[];
  complexity?: ComplexityInfo;
  related?: RelatedItem[];
  adoptionCasesKind?: "observed-abuse";
  adoptionCases?: AdoptionCase[];
  keyTakeaways?: string[];
}

