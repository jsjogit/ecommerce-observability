import { NextRequest, NextResponse } from 'next/server';
import { getDataProvider } from '@/data/providers/factory';

export async function GET(req: NextRequest) {
  const timeRange = req.nextUrl.searchParams.get('timeRange') ?? '24h';
  const provider = getDataProvider();

  const [kpis, revenueSeries, orderSeries] = await Promise.all([
    provider.getKPIs(timeRange),
    provider.getRevenueSeries(timeRange),
    provider.getOrderSeries(timeRange),
  ]);

  return NextResponse.json({ kpis, revenueSeries, orderSeries });
}
