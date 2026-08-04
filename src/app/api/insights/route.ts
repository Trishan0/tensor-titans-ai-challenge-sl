import { NextResponse } from 'next/server';
import { getIndustryInsightSummary } from '@/lib/insights/tracker';

export async function GET() {
  try {
    const data = await getIndustryInsightSummary();
    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch insights' }, { status: 500 });
  }
}
