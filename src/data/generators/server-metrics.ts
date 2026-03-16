import { ServerMetric, EndpointMetric, DeploymentEvent, CoreWebVitals, Status } from '@/types';
import { SERVER_DEFS, ENDPOINT_PATHS } from '../seeds/constants';
import { randomBetween, randomInt, pickRandom, generateId } from './utils';

export function generateServerMetrics(): ServerMetric[] {
  return SERVER_DEFS.map((server) => {
    const cpu = randomBetween(15, 85);
    const memory = randomBetween(30, 90);
    const status: Status = cpu > 90 || memory > 95 ? 'down' : cpu > 75 || memory > 85 ? 'degraded' : 'healthy';

    return {
      serverId: server.id,
      name: server.name,
      region: server.region,
      status,
      cpuPercent: Math.round(cpu * 10) / 10,
      memoryPercent: Math.round(memory * 10) / 10,
      diskPercent: Math.round(randomBetween(20, 70) * 10) / 10,
      networkInMbps: Math.round(randomBetween(50, 500)),
      networkOutMbps: Math.round(randomBetween(100, 800)),
      activeConnections: randomInt(50, 2000),
      uptime: randomInt(86400, 8640000),
      lastUpdated: new Date().toISOString(),
    };
  });
}

export function generateEndpointMetrics(): EndpointMetric[] {
  return ENDPOINT_PATHS.map((ep) => {
    const avgLatency = randomBetween(20, 400);
    const errorRate = randomBetween(0, 5);
    const status: Status = errorRate > 3 ? 'down' : errorRate > 1 ? 'degraded' : 'healthy';

    return {
      path: ep.path,
      method: ep.method,
      avgLatencyMs: Math.round(avgLatency),
      p95LatencyMs: Math.round(avgLatency * 2.5),
      p99LatencyMs: Math.round(avgLatency * 4),
      requestsPerMinute: randomInt(50, 2000),
      errorRate: Math.round(errorRate * 10) / 10,
      status,
    };
  });
}

export function generateDeployments(count: number = 8): DeploymentEvent[] {
  const now = Date.now();
  return Array.from({ length: count }, (_, i) => ({
    id: `deploy_${generateId()}`,
    version: `v${randomInt(2, 4)}.${randomInt(0, 20)}.${randomInt(0, 99)}`,
    timestamp: new Date(now - i * randomBetween(3600000, 28800000)).toISOString(),
    status: pickRandom(['success', 'success', 'success', 'success', 'failed', 'rolled_back']) as 'success' | 'failed' | 'rolled_back',
    service: pickRandom(['api-gateway', 'payment-service', 'cart-service', 'user-service']),
    author: pickRandom(['alice', 'bob', 'charlie', 'diana', 'eve']),
    commitHash: generateId().substring(0, 7),
    duration: randomInt(30, 300),
  })).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export function generateCoreWebVitals(): CoreWebVitals {
  return {
    ttfb: Math.round(randomBetween(50, 300)),
    fcp: Math.round(randomBetween(800, 2500)),
    lcp: Math.round(randomBetween(1200, 4000)),
    cls: Math.round(randomBetween(0.01, 0.25) * 1000) / 1000,
    fid: Math.round(randomBetween(10, 100)),
  };
}
