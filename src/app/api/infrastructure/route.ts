import { NextResponse } from 'next/server';
import { getDataProvider } from '@/data/providers/factory';

export async function GET() {
  const provider = getDataProvider();

  const [servers, endpoints, deployments, webVitals] = await Promise.all([
    provider.getServerMetrics(),
    provider.getEndpointMetrics(),
    provider.getDeployments(),
    provider.getCoreWebVitals(),
  ]);

  return NextResponse.json({ servers, endpoints, deployments, webVitals });
}
