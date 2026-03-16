import { Status } from './common';

export interface GatewayMetrics {
  gatewayId: string;
  name: string;
  status: Status;
  successRate: number;
  avgLatencyMs: number;
  p50LatencyMs: number;
  p95LatencyMs: number;
  p99LatencyMs: number;
  transactionsPerMinute: number;
  errorRate: number;
  declineReasons: { reason: string; count: number }[];
  revenueProcessed: number;
  reconciliationStatus: 'matched' | 'pending' | 'mismatch';
  lastUpdated: string;
}
