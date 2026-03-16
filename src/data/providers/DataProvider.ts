import { Transaction, GatewayMetrics, FunnelData, AttributionSource, ABTestResult, ServerMetric, EndpointMetric, DeploymentEvent, CoreWebVitals, Alert, AlertRule, Incident, LogEntry, RequestTrace, KPI, TimeSeriesPoint } from '@/types';

export interface DataProvider {
  // Metrics
  getKPIs(timeRange: string): Promise<KPI[]>;
  getRevenueSeries(timeRange: string): Promise<TimeSeriesPoint[]>;
  getOrderSeries(timeRange: string): Promise<TimeSeriesPoint[]>;

  // Payments
  getTransactions(timeRange: string, page?: number, pageSize?: number): Promise<{ items: Transaction[]; total: number }>;
  getGatewayMetrics(): Promise<GatewayMetrics[]>;

  // Conversions
  getFunnelData(timeRange: string): Promise<FunnelData>;
  getAttributionData(): Promise<AttributionSource[]>;
  getABTests(): Promise<ABTestResult[]>;
  getCampaignData(): Promise<{ name: string; impressions: number; clicks: number; conversions: number; revenue: number; roas: number }[]>;

  // Infrastructure
  getServerMetrics(): Promise<ServerMetric[]>;
  getEndpointMetrics(): Promise<EndpointMetric[]>;
  getDeployments(): Promise<DeploymentEvent[]>;
  getCoreWebVitals(): Promise<CoreWebVitals>;

  // Alerts
  getAlerts(): Promise<Alert[]>;
  getAlertRules(): Promise<AlertRule[]>;
  getIncidents(): Promise<Incident[]>;

  // Logs
  getLogs(filters?: { level?: string; service?: string; search?: string }): Promise<LogEntry[]>;
  getTrace(traceId: string): Promise<RequestTrace>;
}
