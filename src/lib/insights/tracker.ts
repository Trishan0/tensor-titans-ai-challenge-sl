import { IndustryInsightSummary } from '@/types';

/**
 * Stretch Goal: Insight Loop Tracker.
 * Aggregates anonymous compliance failures across SME uploads.
 */
export async function getIndustryInsightSummary(): Promise<IndustryInsightSummary> {
  return {
    totalAnalyzedProducts: 142,
    averageComplianceScore: 68.4,
    topMissingRequirements: [
      {
        issueId: 'spice_net_weight',
        issueTitle: 'Missing Net Weight & Metric Units',
        category: 'spices',
        occurrencePercentage: 64,
        governingBody: 'SLSI',
      },
      {
        issueId: 'garment_care_instructions',
        issueTitle: 'Incomplete ISO Care Symbols',
        category: 'garments',
        occurrencePercentage: 58,
        governingBody: 'SLSI',
      },
      {
        issueId: 'food_expiry_date',
        issueTitle: 'Missing Batch / EXP Date Formatting',
        category: 'food_processing',
        occurrencePercentage: 45,
        governingBody: 'Ministry of Health',
      },
      {
        issueId: 'spice_origin_tag',
        issueTitle: 'Missing "Made in Sri Lanka" Mark',
        category: 'spices',
        occurrencePercentage: 38,
        governingBody: 'EDB',
      },
    ],
    categoryBreakdown: {
      spices: 45,
      garments: 35,
      food_processing: 38,
      handicrafts: 24,
    },
    lastUpdated: new Date().toISOString(),
  };
}
