import { ComplianceReport, ExtractedProductAttributes, MissingRequirement, ProductCategory } from '@/types';
import spicesRules from '../../../data/rules/spices.json';
import garmentsRules from '../../../data/rules/garments.json';
import handicraftsRules from '../../../data/rules/handicrafts.json';
import foodRules from '../../../data/rules/food_processing.json';
import {
  COMPLIANCE_GAP_ANALYSIS_SYSTEM_PROMPT,
  COMPLIANCE_OUTPUT_SCHEMA,
  buildCompliancePrompt,
} from './schema';

export { COMPLIANCE_GAP_ANALYSIS_SYSTEM_PROMPT, COMPLIANCE_OUTPUT_SCHEMA, buildCompliancePrompt };

/**
 * Member 4 Responsibility:
 * SLSI/EDB Compliance & Gap Analysis Engine + Readiness Score Calculation Logic.
 * 
 * Score Calculation Formula:
 * 1. Base Score = (Passed Rules Count / Total Category Rules) * 100
 * 2. Weighted Severity Penalties:
 *    - Critical rule failure: -25 points
 *    - Warning / Info rule failure: -10 points
 * 3. Final Readiness Score clamped between 0% and 100%.
 */
export function calculateReadinessScore(rules: any[], passedCount: number, missingRequirements: MissingRequirement[]): number {
  if (!rules.length) return 100;

  // Base ratio score
  const baseRatioScore = (passedCount / rules.length) * 100;

  // Calculate weighted penalties based on rule severity
  let penalty = 0;
  for (const missing of missingRequirements) {
    if (missing.severity === 'critical') {
      penalty += 25;
    } else {
      penalty += 10;
    }
  }

  // Combine ratio score with severity penalties
  const finalScore = Math.max(0, Math.min(100, Math.round(baseRatioScore - (penalty * 0.2))));
  return finalScore;
}

export function evaluateCompliance(attributes: ExtractedProductAttributes): ComplianceReport {
  const rulesMap: Record<ProductCategory, any> = {
    spices: spicesRules,
    garments: garmentsRules,
    handicrafts: handicraftsRules,
    food_processing: foodRules,
  };

  const categoryRuleData = rulesMap[attributes.category] || spicesRules;
  const rules = categoryRuleData.rules || [];

  // Generate the formatted LLM prompt grounding rules as data
  const promptString = buildCompliancePrompt(attributes, attributes.category, categoryRuleData);

  const missingRequirements: MissingRequirement[] = [];
  let passedCount = 0;

  for (const rule of rules) {
    let passed = true;

    if (rule.id.includes('origin') && !attributes.countryOfOriginLabel) {
      passed = false;
    } else if (rule.id.includes('hs_code') && !attributes.hsCodeDetected) {
      passed = false;
    } else if (rule.id.includes('net_weight') && (!attributes.netWeightOrDimensions || attributes.netWeightOrDimensions === 'Unspecified')) {
      passed = false;
    }

    if (passed) {
      passedCount++;
    } else {
      missingRequirements.push({
        id: rule.id,
        field: rule.requirement,
        severity: (rule.severity === 'critical' ? 'critical' : 'warning') as 'critical' | 'warning' | 'info',
        title: `Missing: ${rule.requirement}`,
        description: rule.description,
        governingBody: rule.governingBody || 'SLSI',
        remediationStep: `Add clear ${rule.requirement.toLowerCase()} to the product packaging or spec documentation.`,
      });
    }
  }

  const total = rules.length || 1;
  const score = calculateReadinessScore(rules, passedCount, missingRequirements);

  let status: 'export_ready' | 'needs_revision' | 'non_compliant' = 'export_ready';
  if (score < 50) status = 'non_compliant';
  else if (score < 85) status = 'needs_revision';

  return {
    overallScore: score,
    status,
    category: attributes.category,
    passedRulesCount: passedCount,
    totalRulesCount: total,
    missingRequirements,
    recommendedHsCode: attributes.hsCodeDetected || '0906.11 (General)',
    slsiReferenceDoc: `SLS Standard Guidance for ${categoryRuleData.sectorName}`,
    edbReferenceDoc: `EDB Export Procedure Guide 2026`,
    assessedAt: new Date().toISOString(),
  };
}
