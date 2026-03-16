import { GatewayMetrics } from '@/types';
import { GATEWAY_DEFS, DECLINE_REASONS } from '../seeds/constants';
import { randomBetween, randomInt, pickRandom } from './utils';
import { Status } from '@/types';

export function generateGatewayMetrics(): GatewayMetrics[] {
  return GATEWAY_DEFS.map((gw) => {
    const successRate = gw.baseSuccessRate + randomBetween(-0.02, 0.01);
    const avgLatency = gw.baseLatencyMs * randomBetween(0.8, 1.4);
    const status: Status = successRate > 0.97 ? 'healthy' : successRate > 0.93 ? 'degraded' : 'down';

    return {
      gatewayId: gw.id,
      name: gw.name,
      status,
      successRate: Math.min(1, successRate),
      avgLatencyMs: Math.round(avgLatency),
      p50LatencyMs: Math.round(avgLatency * 0.7),
      p95LatencyMs: Math.round(avgLatency * 2.1),
      p99LatencyMs: Math.round(avgLatency * 3.5),
      transactionsPerMinute: randomInt(40, 180),
      errorRate: Math.round((1 - successRate) * 1000) / 10,
      declineReasons: DECLINE_REASONS.slice(0, randomInt(3, 7)).map((reason) => ({
        reason,
        count: randomInt(5, 200),
      })),
      revenueProcessed: Math.round(randomBetween(50000, 300000) * 100) / 100,
      reconciliationStatus: pickRandom(['matched', 'matched', 'matched', 'pending', 'mismatch']),
      lastUpdated: new Date().toISOString(),
    };
  });
}
