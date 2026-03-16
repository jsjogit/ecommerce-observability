import { NextRequest, NextResponse } from 'next/server';
import { getDataProvider } from '@/data/providers/factory';

export async function GET(req: NextRequest) {
  const timeRange = req.nextUrl.searchParams.get('timeRange') ?? '24h';
  const page = parseInt(req.nextUrl.searchParams.get('page') ?? '1');
  const pageSize = parseInt(req.nextUrl.searchParams.get('pageSize') ?? '20');
  const provider = getDataProvider();

  const [gateways, transactions] = await Promise.all([
    provider.getGatewayMetrics(),
    provider.getTransactions(timeRange, page, pageSize),
  ]);

  return NextResponse.json({ gateways, transactions });
}
