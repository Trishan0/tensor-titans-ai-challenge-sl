import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/api/auth';
import type { ComplianceReport } from '@/types';

export async function GET() {
  const auth = await requireUser();
  if (auth.response) return auth.response;
  try {
    const { data: rows = [] } = await auth.supabase.from('analyses').select('overall_score, report, products(category)');
    const safeRows = rows || [];
    const issueCounts = new Map<string, { title: string; category: string; governingBody: string; count: number }>();
    const categoryBreakdown: Record<string, number> = {};
    for (const row of safeRows) {
      const product = Array.isArray(row.products) ? row.products[0] : row.products;
      if (product?.category) categoryBreakdown[product.category] = (categoryBreakdown[product.category] || 0) + 1;
      for (const issue of (row.report as ComplianceReport).missingRequirements || []) {
        const current = issueCounts.get(issue.id) || { title: issue.title, category: product?.category || 'unknown', governingBody: issue.governingBody, count: 0 };
        current.count += 1; issueCounts.set(issue.id, current);
      }
    }
    const data = {
      totalAnalyzedProducts: safeRows.length,
      averageComplianceScore: safeRows.length ? Math.round(safeRows.reduce((sum, row) => sum + row.overall_score, 0) / safeRows.length) : 0,
      topMissingRequirements: [...issueCounts.entries()].map(([issueId, item]) => ({ issueId, issueTitle: item.title, category: item.category, governingBody: item.governingBody, occurrencePercentage: safeRows.length ? Math.round(item.count * 100 / safeRows.length) : 0 })).sort((a, b) => b.occurrencePercentage - a.occurrencePercentage).slice(0, 5),
      categoryBreakdown,
      lastUpdated: new Date().toISOString(),
    };
    return NextResponse.json({ success: true, data });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch insights' }, { status: 500 });
  }
}
