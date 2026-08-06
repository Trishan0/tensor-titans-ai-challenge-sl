import { ProductCategory } from './product';

export interface MissingRequirement {
  id: string;
  field: string;
  severity: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  governingBody: 'SLSI' | 'EDB' | 'Customs';
  remediationStep: string;
}

export interface RuleCheckResult {
  ruleId: string;
  category: ProductCategory;
  passed: boolean;
  requirementName: string;
  details?: string;
}

export interface RuleSourceReference {
  ruleId: string;
  sourceStatus: 'needs_domain_review';
  reference: string;
}

export interface ComplianceReport {
  overallScore: number; // 0 - 100
  status: 'export_ready' | 'needs_revision' | 'non_compliant';
  category: ProductCategory;
  passedRulesCount: number;
  totalRulesCount: number;
  missingRequirements: MissingRequirement[];
  recommendedHsCode: string;
  slsiReferenceDoc?: string;
  edbReferenceDoc?: string;
  assessedAt: string;
  ruleChecks: RuleCheckResult[];
  sourceReferences: RuleSourceReference[];
  rulesetVersion: string;
  disclaimer: string;
}
