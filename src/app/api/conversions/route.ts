import { NextRequest, NextResponse } from 'next/server';
import { getDataProvider } from '@/data/providers/factory';

export async function GET(req: NextRequest) {
  const timeRange = req.nextUrl.searchParams.get('timeRange') ?? '24h';
  const provider = getDataProvider();

  const [funnel, attribution, abTests, campaigns] = await Promise.all([
    provider.getFunnelData(timeRange),
    provider.getAttributionData(),
    provider.getABTests(),
    provider.getCampaignData(),
  ]);

  return NextResponse.json({ funnel, attribution, abTests, campaigns });
}
