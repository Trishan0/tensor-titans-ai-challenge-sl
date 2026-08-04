export interface ComplianceFailureMetric {
  issueId: string;
  issueTitle: string;
  category: string;
  occurrencePercentage: number;
  governingBody: string;
}

export interface IndustryInsightSummary {
  totalAnalyzedProducts: number;
  averageComplianceScore: number;
  topMissingRequirements: ComplianceFailureMetric[];
  categoryBreakdown: Record<string, number>;
  lastUpdated: string;
}
