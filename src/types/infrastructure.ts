import { Status } from './common';

export interface ServerMetric {
  serverId: string;
  name: string;
  region: string;
  status: Status;
  cpuPercent: number;
  memoryPercent: number;
  diskPercent: number;
  networkInMbps: number;
  networkOutMbps: number;
  activeConnections: number;
  uptime: number;
  lastUpdated: string;
}

export interface EndpointMetric {
  path: string;
  method: string;
  avgLatencyMs: number;
  p95LatencyMs: number;
  p99LatencyMs: number;
  requestsPerMinute: number;
  errorRate: number;
  status: Status;
}

export interface DeploymentEvent {
  id: string;
  version: string;
  timestamp: string;
  status: 'success' | 'failed' | 'rolled_back';
  service: string;
  author: string;
  commitHash: string;
  duration: number;
}

export interface CoreWebVitals {
  ttfb: number;
  fcp: number;
  lcp: number;
  cls: number;
  fid: number;
}
