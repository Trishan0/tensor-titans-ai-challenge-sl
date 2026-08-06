import type { RuleSourceReference } from "@/types";

// These references are intentionally marked for review. A compliance/domain owner
// must verify exact editions, clauses and market applicability before production use.
export const RULESET_VERSION = "draft-2026-08";

export function sourceForRule(ruleId: string, governingBody: string): RuleSourceReference {
  return {
    ruleId,
    sourceStatus: "needs_domain_review",
    reference: `${governingBody} source/edition/section to be verified by domain owner`,
  };
}
