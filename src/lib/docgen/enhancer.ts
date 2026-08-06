import { GoogleGenerativeAI } from '@google/generative-ai';
import { ComplianceReport, ExtractedProductAttributes } from '@/types';
import { EnhancedContent } from './enhancer-schema';

export async function enhanceDocumentContent(
  attributes: ExtractedProductAttributes,
  compliance: ComplianceReport
): Promise<EnhancedContent> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey.trim() === '' || apiKey === 'your_gemini_api_key_here') {
    return getFallbackEnhancedContent(attributes, compliance);
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: process.env.GEMINI_MODEL || 'gemini-2.0-flash',
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.2,
      },
    });

    const prompt = `You are an AI Export Documentation Specialist for Sri Lanka Standards Institution (SLSI) and Export Development Board (EDB).
Given the following product attributes and compliance evaluation, generate enhanced documentation snippets:

Product Category: ${attributes.category}
Subcategory: ${attributes.subCategory || 'N/A'}
Product Name: ${attributes.productName || 'Export Item'}
Materials/Ingredients: ${attributes.materialComposition?.join(', ') || 'N/A'}
Packaging: ${attributes.packagingType || 'N/A'}
Net Weight/Dimensions: ${attributes.netWeightOrDimensions || 'N/A'}
Country of Origin Tag: ${attributes.countryOfOriginLabel ? 'Yes' : 'No'}
HS Code: ${compliance.recommendedHsCode}
Overall Compliance Score: ${compliance.overallScore}/100
Missing Requirements: ${JSON.stringify(compliance.missingRequirements)}

Instructions:
1. Provide a professional, formal 2-3 sentence product summary suitable for export trade spec sheets.
2. Provide a JSON string map where keys are requirement IDs from missing requirements, and values are specific step-by-step remediation advice for Sri Lankan SMEs.
3. Provide neutral draft invoice notes. Do not claim certification, regulatory compliance, verified HS classification, or invent requirements beyond the supplied report.`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    const parsed = JSON.parse(responseText);

    let parsedRemediations: Record<string, string> = {};
    try {
      if (typeof parsed.checklistRemediations === 'string') {
        parsedRemediations = JSON.parse(parsed.checklistRemediations);
      } else if (typeof parsed.checklistRemediations === 'object') {
        parsedRemediations = parsed.checklistRemediations;
      }
    } catch {
      parsedRemediations = {};
    }

    return {
      productSummary: parsed.productSummary || getFallbackSummary(attributes),
      checklistRemediations: parsedRemediations,
      invoiceTermsNotes: parsed.invoiceTermsNotes || 'Commercial terms to be reviewed and completed by the exporter.',
    };
  } catch (error) {
    console.warn('Gemini Document Enhancer fallback active:', error);
    return getFallbackEnhancedContent(attributes, compliance);
  }
}

function getFallbackSummary(attributes: ExtractedProductAttributes): string {
  const name = attributes.productName || attributes.subCategory || 'Premium Sri Lankan Product';
  const categoryStr = attributes.category.replace('_', ' ').toUpperCase();
  return `${name} is recorded under the ${categoryStr} category from the evidence supplied by the exporter. All extracted values and preliminary rule checks require human review before the document is used for trade or regulatory purposes.`;
}

function getFallbackEnhancedContent(
  attributes: ExtractedProductAttributes,
  compliance: ComplianceReport
): EnhancedContent {
  const checklistRemediations: Record<string, string> = {};
  for (const req of compliance.missingRequirements) {
    checklistRemediations[req.id] = req.remediationStep || `Ensure clear compliance with ${req.governingBody} requirements for ${req.field}.`;
  }

  return {
    productSummary: getFallbackSummary(attributes),
    checklistRemediations,
    invoiceTermsNotes: 'Commercial terms to be reviewed and completed by the exporter.',
  };
}
