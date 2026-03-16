import { Severity, Status } from '@/types';
import { colors } from '@/styles/theme';

export function severityColor(severity: Severity): string {
  return colors.severity[severity];
}

export function statusColor(status: Status): string {
  return colors.status[status];
}

export function severityOrder(severity: Severity): number {
  const order: Record<Severity, number> = {
    critical: 0,
    high: 1,
    medium: 2,
    low: 3,
    info: 4,
  };
  return order[severity];
}

export function logLevelColor(level: string): string {
  const map: Record<string, string> = {
    fatal: colors.severity.critical,
    error: colors.severity.high,
    warn: colors.severity.medium,
    info: colors.severity.info,
    debug: colors.text.muted,
  };
  return map[level] ?? colors.text.muted;
}
