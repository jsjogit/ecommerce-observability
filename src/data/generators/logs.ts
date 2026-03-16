import { LogEntry, LogLevel, RequestTrace, TraceSpan } from '@/types';
import { LOG_MESSAGES } from '../seeds/constants';
import { generateId, pickRandom, randomBetween, randomInt } from './utils';
import { SERVICES } from '@/lib/constants';

export function generateLogs(count: number = 200, filters?: { level?: string; service?: string; search?: string }): LogEntry[] {
  const now = Date.now();
  const levels: LogLevel[] = ['debug', 'info', 'info', 'info', 'warn', 'warn', 'error', 'error', 'fatal'];

  const logs: LogEntry[] = Array.from({ length: count }, () => {
    const level = pickRandom(levels);
    const messages = LOG_MESSAGES[level] ?? LOG_MESSAGES['info'];
    const hasTrace = level === 'error' || level === 'fatal' || Math.random() > 0.7;

    return {
      id: `log_${generateId()}`,
      timestamp: new Date(now - randomBetween(0, 86400000)).toISOString(),
      level,
      service: pickRandom([...SERVICES]),
      message: pickRandom(messages),
      traceId: hasTrace ? `trace_${generateId()}` : undefined,
      spanId: hasTrace ? `span_${generateId()}` : undefined,
      metadata: {
        host: pickRandom(['web-1', 'web-2', 'api-1', 'api-2']),
        pid: String(randomInt(1000, 9999)),
      },
      stackTrace: level === 'error' || level === 'fatal'
        ? `Error: ${pickRandom(messages)}\n    at processRequest (/app/src/handlers/${pickRandom([...SERVICES])}.ts:${randomInt(10, 200)}:${randomInt(1, 40)})\n    at async Router.handle (/app/node_modules/express/router.js:${randomInt(50, 300)}:${randomInt(1, 20)})\n    at async Layer.handle (/app/node_modules/express/layer.js:95:5)`
        : undefined,
    };
  });

  let filtered = logs;
  if (filters?.level) filtered = filtered.filter((l) => l.level === filters.level);
  if (filters?.service) filtered = filtered.filter((l) => l.service === filters.service);
  if (filters?.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter((l) => l.message.toLowerCase().includes(q));
  }

  return filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export function generateRequestTrace(traceId: string): RequestTrace {
  const baseTime = Date.now() - randomInt(60000, 3600000);
  const services = ['api-gateway', 'cart-service', 'payment-service', 'inventory-service'];
  const operations = ['handleRequest', 'validateCart', 'processPayment', 'checkInventory', 'sendConfirmation'];
  const hasError = Math.random() > 0.6;

  const spans: TraceSpan[] = [];
  let cursor = 0;

  services.forEach((service, i) => {
    const dur = randomInt(5, 200);
    spans.push({
      spanId: `span_${generateId()}`,
      parentSpanId: i > 0 ? spans[i - 1].spanId : undefined,
      service,
      operation: operations[i] ?? 'process',
      startTime: new Date(baseTime + cursor).toISOString(),
      durationMs: dur,
      status: hasError && i === services.length - 1 ? 'error' : 'ok',
      tags: { 'http.method': 'POST', 'http.url': `/api/${service.split('-')[0]}` },
    });
    cursor += dur + randomInt(1, 10);
  });

  return {
    traceId,
    spans,
    totalDurationMs: cursor,
    hasError,
  };
}
