import { Alert, AlertRule, Incident, Severity, AlertStatus } from '@/types';
import { generateId, pickRandom, randomBetween, randomInt } from './utils';
import { SERVICES } from '@/lib/constants';

const ALERT_TEMPLATES = [
  { title: 'High Error Rate on Payment Service', metric: 'error_rate', severity: 'critical' as Severity },
  { title: 'Elevated Latency on API Gateway', metric: 'p95_latency', severity: 'high' as Severity },
  { title: 'Memory Usage Critical on db-primary', metric: 'memory_percent', severity: 'critical' as Severity },
  { title: 'Cart Abandonment Rate Spike', metric: 'cart_abandonment', severity: 'medium' as Severity },
  { title: 'Stripe Success Rate Below Threshold', metric: 'gateway_success_rate', severity: 'high' as Severity },
  { title: 'CPU Usage Warning on web-1', metric: 'cpu_percent', severity: 'medium' as Severity },
  { title: 'Revenue Drop Detected', metric: 'revenue_hourly', severity: 'high' as Severity },
  { title: 'Slow Inventory Sync', metric: 'sync_duration', severity: 'low' as Severity },
  { title: 'High 5xx Error Count', metric: 'http_5xx_count', severity: 'critical' as Severity },
  { title: 'Certificate Expiry Warning', metric: 'cert_days_remaining', severity: 'info' as Severity },
];

export function generateAlerts(count: number = 12): Alert[] {
  const now = Date.now();
  return Array.from({ length: count }, (_, i) => {
    const template = ALERT_TEMPLATES[i % ALERT_TEMPLATES.length];
    const status: AlertStatus = i < 3 ? 'firing' : i < 6 ? 'acknowledged' : 'resolved';
    const firedAt = new Date(now - randomBetween(60000, 86400000));

    return {
      id: `alert_${generateId()}`,
      title: template.title,
      description: `${template.metric} has exceeded threshold`,
      severity: template.severity,
      status,
      source: pickRandom([...SERVICES]),
      metric: template.metric,
      threshold: Math.round(randomBetween(50, 99)),
      currentValue: Math.round(randomBetween(80, 120)),
      firedAt: firedAt.toISOString(),
      acknowledgedAt: status !== 'firing' ? new Date(firedAt.getTime() + randomBetween(60000, 600000)).toISOString() : undefined,
      resolvedAt: status === 'resolved' ? new Date(firedAt.getTime() + randomBetween(600000, 3600000)).toISOString() : undefined,
      assignee: status !== 'firing' ? pickRandom(['Alice', 'Bob', 'Charlie', 'Diana']) : undefined,
      estimatedImpact: template.severity === 'critical' ? `~$${randomInt(5000, 50000)} revenue at risk` : undefined,
    };
  });
}

export function generateAlertRules(): AlertRule[] {
  return [
    { id: 'rule_1', name: 'High Error Rate', metric: 'error_rate', condition: 'gt', threshold: 5, severity: 'critical', enabled: true, cooldownMinutes: 5, notifyChannels: ['slack', 'pagerduty'] },
    { id: 'rule_2', name: 'Latency Spike', metric: 'p95_latency', condition: 'gt', threshold: 2000, severity: 'high', enabled: true, cooldownMinutes: 10, notifyChannels: ['slack'] },
    { id: 'rule_3', name: 'Revenue Drop', metric: 'revenue_hourly', condition: 'lt', threshold: 5000, severity: 'high', enabled: true, cooldownMinutes: 30, notifyChannels: ['slack', 'email'] },
    { id: 'rule_4', name: 'Memory Warning', metric: 'memory_percent', condition: 'gt', threshold: 85, severity: 'medium', enabled: true, cooldownMinutes: 15, notifyChannels: ['slack'] },
    { id: 'rule_5', name: 'Gateway Down', metric: 'gateway_success_rate', condition: 'lt', threshold: 90, severity: 'critical', enabled: true, cooldownMinutes: 5, notifyChannels: ['slack', 'pagerduty'] },
    { id: 'rule_6', name: 'Cart Abandonment', metric: 'cart_abandonment', condition: 'gt', threshold: 75, severity: 'low', enabled: false, cooldownMinutes: 60, notifyChannels: ['email'] },
  ];
}

export function generateIncidents(): Incident[] {
  const now = Date.now();
  return [
    {
      id: 'inc_1',
      title: 'Payment Service Degradation',
      severity: 'critical',
      status: 'monitoring',
      startedAt: new Date(now - 7200000).toISOString(),
      affectedServices: ['payment-service', 'cart-service'],
      estimatedRevenueLoss: randomInt(15000, 45000),
      timeline: [
        { timestamp: new Date(now - 7200000).toISOString(), message: 'Elevated error rates detected on payment service', author: 'System', type: 'update' },
        { timestamp: new Date(now - 6600000).toISOString(), message: 'Root cause identified: database connection pool exhaustion', author: 'Alice', type: 'update' },
        { timestamp: new Date(now - 6000000).toISOString(), message: 'Increased connection pool size from 50 to 200', author: 'Bob', type: 'action' },
        { timestamp: new Date(now - 5400000).toISOString(), message: 'Error rates returning to normal levels', author: 'System', type: 'update' },
      ],
    },
    {
      id: 'inc_2',
      title: 'CDN Cache Invalidation Storm',
      severity: 'high',
      status: 'resolved',
      startedAt: new Date(now - 86400000).toISOString(),
      resolvedAt: new Date(now - 82800000).toISOString(),
      affectedServices: ['api-gateway'],
      estimatedRevenueLoss: randomInt(5000, 15000),
      timeline: [
        { timestamp: new Date(now - 86400000).toISOString(), message: 'Origin server load increased 5x due to cache misses', author: 'System', type: 'update' },
        { timestamp: new Date(now - 85800000).toISOString(), message: 'Identified bad deployment that triggered full cache purge', author: 'Charlie', type: 'update' },
        { timestamp: new Date(now - 84600000).toISOString(), message: 'Rolled back deployment, cache warming in progress', author: 'Charlie', type: 'action' },
        { timestamp: new Date(now - 82800000).toISOString(), message: 'Cache hit rate restored to normal. Incident resolved.', author: 'Diana', type: 'resolution' },
      ],
    },
  ];
}
