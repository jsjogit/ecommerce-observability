import { NextRequest, NextResponse } from 'next/server';
import { getDataProvider } from '@/data/providers/factory';

export async function GET(req: NextRequest) {
  const level = req.nextUrl.searchParams.get('level') ?? undefined;
  const service = req.nextUrl.searchParams.get('service') ?? undefined;
  const search = req.nextUrl.searchParams.get('search') ?? undefined;
  const traceId = req.nextUrl.searchParams.get('traceId') ?? undefined;
  const provider = getDataProvider();

  if (traceId) {
    const trace = await provider.getTrace(traceId);
    return NextResponse.json({ trace });
  }

  const logs = await provider.getLogs({ level, service, search });
  return NextResponse.json({ logs, total: logs.length });
}
