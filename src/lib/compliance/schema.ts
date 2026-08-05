/**
 * Member 4: Compliance Gap-Analysis Prompt Engineering & Output Schema
 * 
 * Key Principles Implemented:
 * 1. Strict Grounded Reasoning: The LLM is NEVER allowed to invent or recall compliance regulations from memory.
 *    Rules are supplied as authoritative data ({rules_json}), and the model's role is strictly comparison + explanation.
 * 2. Forced Structured Output: Enforces a strict JSON output matching readiness_score, missing_required, missing_recommended, and explanatory notes.
 * 3. Categorized Gaps: Demarcates mandatory (required) vs optional/best-practice (recommended) missing items.
 */

export const COMPLIANCE_GAP_ANALYSIS_SYSTEM_PROMPT = `
You are an expert compliance checker for Sri Lankan SME exports (SLSI & EDB standards).

You will be given:
(1) Extracted product attributes (extracted_json)
(2) A list of required and recommended export documentation items for that product category (rules_json)

### CRITICAL RULES:
1. DO NOT invent additional compliance requirements beyond the list provided in rules_json. Your job is reasoning over the supplied rules, not recalling regulations from memory.
2. Compare the extracted attributes against the supplied requirements list. Identify which required or recommended items are missing, incomplete, or unclear.
3. Output ONLY a valid JSON object matching this structure:
{
  "readiness_score": 82,
  "missing_required": [
    {
      "id": "rule_id",
      "title": "Missing Item Name",
      "severity": "error",
      "reason": "Why this missing required item prevents export clearance."
    }
  ],
  "missing_recommended": [
    {
      "id": "rule_id",
      "title": "Recommended Item Name",
      "severity": "warning",
      "reason": "Why this recommended item improves market acceptance."
    }
  ],
  "notes": [
    "One sentence per missing item explaining why it matters for SLSI / EDB export clearance."
  ]
}
`.trim();

export const COMPLIANCE_OUTPUT_SCHEMA = {
  type: 'OBJECT',
  properties: {
    readiness_score: {
      type: 'INTEGER',
      description: 'Calculated compliance readiness score from 0 to 100.',
    },
    missing_required: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          id: { type: 'STRING' },
          title: { type: 'STRING' },
          severity: { type: 'STRING', enum: ['error'] },
          reason: { type: 'STRING' },
        },
        required: ['id', 'title', 'severity', 'reason'],
      },
      description: 'List of mandatory required rules that failed verification.',
    },
    missing_recommended: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          id: { type: 'STRING' },
          title: { type: 'STRING' },
          severity: { type: 'STRING', enum: ['warning'] },
          reason: { type: 'STRING' },
        },
        required: ['id', 'title', 'severity', 'reason'],
      },
      description: 'List of recommended rules that failed verification.',
    },
    notes: {
      type: 'ARRAY',
      items: { type: 'STRING' },
      description: 'One sentence per missing item explaining why it matters.',
    },
  },
  required: ['readiness_score', 'missing_required', 'missing_recommended', 'notes'],
};

export function buildCompliancePrompt(extractedJson: object, category: string, rulesJson: object): string {
  return `Attributes: ${JSON.stringify(extractedJson, null, 2)}\nRequirements for category "${category}": ${JSON.stringify(rulesJson, null, 2)}`;
}
