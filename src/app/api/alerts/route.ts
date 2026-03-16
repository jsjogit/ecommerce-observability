import { NextRequest, NextResponse } from 'next/server';
import { getDataProvider } from '@/data/providers/factory';

export async function GET() {
  const provider = getDataProvider();

  const [alerts, rules, incidents] = await Promise.all([
    provider.getAlerts(),
    provider.getAlertRules(),
    provider.getIncidents(),
  ]);

  return NextResponse.json({ alerts, rules, incidents });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  // Mock: just echo back with an id
  return NextResponse.json({ ...body, id: `rule_${Date.now()}`, enabled: true }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const body = await req.json();
  return NextResponse.json({ success: true, ...body });
}
