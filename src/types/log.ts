export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'fatal';

export interface LogEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  service: string;
  message: string;
  traceId?: string;
  spanId?: string;
  metadata: Record<string, string>;
  stackTrace?: string;
}

export interface TraceSpan {
  spanId: string;
  parentSpanId?: string;
  service: string;
  operation: string;
  startTime: string;
  durationMs: number;
  status: 'ok' | 'error';
  tags: Record<string, string>;
}

export interface RequestTrace {
  traceId: string;
  spans: TraceSpan[];
  totalDurationMs: number;
  hasError: boolean;
}
