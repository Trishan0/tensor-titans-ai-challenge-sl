import { ComplianceReport, ExtractedProductAttributes, MissingRequirement, ProductCategory } from '@/types';
import spicesRules from '../../../data/rules/spices.json';
import garmentsRules from '../../../data/rules/garments.json';
import handicraftsRules from '../../../data/rules/handicrafts.json';
import foodRules from '../../../data/rules/food_processing.json';

/**
 * Member 4 Responsibility:
 * SLSI/EDB Compliance & Gap Analysis Engine.
 * Checks extracted product attributes against category rulebases and computes compliance score.
 */
export function evaluateCompliance(attributes: ExtractedProductAttributes): ComplianceReport {
  const rulesMap: Record<ProductCategory, any> = {
    spices: spicesRules,
    garments: garmentsRules,
    handicrafts: handicraftsRules,
    food_processing: foodRules,
  };

  const categoryRuleData = rulesMap[attributes.category] || spicesRules;
  const rules = categoryRuleData.rules || [];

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
        severity: rule.severity,
        title: `Missing: ${rule.requirement}`,
        description: rule.description,
        governingBody: rule.governingBody,
        remediationStep: `Add clear ${rule.requirement.toLowerCase()} to the product packaging or spec documentation.`,
      });
    }
  }

  const total = rules.length || 1;
  const score = Math.round((passedCount / total) * 100);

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
