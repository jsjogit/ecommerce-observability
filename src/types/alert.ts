import { Severity } from './common';

export type AlertStatus = 'firing' | 'acknowledged' | 'resolved';

export interface Alert {
  id: string;
  title: string;
  description: string;
  severity: Severity;
  status: AlertStatus;
  source: string;
  metric: string;
  threshold: number;
  currentValue: number;
  firedAt: string;
  acknowledgedAt?: string;
  resolvedAt?: string;
  assignee?: string;
  estimatedImpact?: string;
}

export interface AlertRule {
  id: string;
  name: string;
  metric: string;
  condition: 'gt' | 'lt' | 'eq' | 'gte' | 'lte';
  threshold: number;
  severity: Severity;
  enabled: boolean;
  cooldownMinutes: number;
  notifyChannels: string[];
}

export interface Incident {
  id: string;
  title: string;
  severity: Severity;
  status: 'investigating' | 'identified' | 'monitoring' | 'resolved';
  startedAt: string;
  resolvedAt?: string;
  timeline: IncidentTimelineEntry[];
  affectedServices: string[];
  estimatedRevenueLoss?: number;
}

export interface IncidentTimelineEntry {
  timestamp: string;
  message: string;
  author: string;
  type: 'update' | 'action' | 'resolution';
}
