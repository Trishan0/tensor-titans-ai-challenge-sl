import { describe, expect, it } from "vitest";
import { evaluateCompliance } from "./engine";
import type { ExtractedProductAttributes, ProductCategory } from "@/types";

function attributes(category: ProductCategory, overrides: Partial<ExtractedProductAttributes> = {}): ExtractedProductAttributes {
  return {
    category,
    countryOfOriginLabel: false,
    materialComposition: [],
    visibleQualityMarkers: [],
    warningsOrDefects: [],
    hasIngredientsList: false,
    hasExpiryAndBatchInfo: false,
    hasNutritionalPanel: false,
    hasCareInstructions: false,
    extractedAt: new Date(0).toISOString(),
    ...overrides,
  };
}

describe("draft compliance engine", () => {
  it.each(["spices", "garments", "handicrafts", "food_processing"] as const)("evaluates every %s rule deterministically", (category) => {
    const report = evaluateCompliance(attributes(category));
    expect(report.ruleChecks).toHaveLength(report.totalRulesCount);
    expect(report.sourceReferences).toHaveLength(report.totalRulesCount);
    expect(report.sourceReferences.every((source) => source.sourceStatus === "needs_domain_review")).toBe(true);
    expect(report.overallScore).toBeGreaterThanOrEqual(0);
    expect(report.overallScore).toBeLessThanOrEqual(100);
  });

  it("passes a spice rule only when its mapped evidence is present", () => {
    const report = evaluateCompliance(attributes("spices", {
      hsCodeDetected: "0906.11",
      netWeightOrDimensions: "250g",
      countryOfOriginLabel: true,
      visibleQualityMarkers: ["Certificate supplied for manual review"],
    }));
    expect(report.passedRulesCount).toBe(4);
    expect(report.missingRequirements).toHaveLength(0);
    expect(report.disclaimer).toContain("not SLSI/EDB certification");
  });
});
