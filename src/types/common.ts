export type TimeRange = '1h' | '6h' | '24h' | '7d' | '30d';

export type Role = 'pm' | 'engineer';

export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info';

export type Status = 'healthy' | 'degraded' | 'down';

export interface TimeSeriesPoint {
  timestamp: string;
  value: number;
}

export interface LabeledTimeSeries {
  label: string;
  data: TimeSeriesPoint[];
  color?: string;
}

export interface KPI {
  label: string;
  value: number;
  previousValue: number;
  format: 'currency' | 'number' | 'percent';
  sparkline: number[];
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
