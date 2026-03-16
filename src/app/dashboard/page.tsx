'use client';

import { useTimeRange } from '@/context/TimeRangeContext';
import { useRole } from '@/context/RoleContext';
import { usePolling } from '@/hooks/usePolling';
import { useAlerts } from '@/hooks/useAlerts';
import { StatCard } from '@/components/cards/StatCard';
import { TimeSeriesChart } from '@/components/charts/TimeSeriesChart';
import { DonutChart } from '@/components/charts/DonutChart';
import { AlertBanner } from '@/components/alerts/AlertBanner';
import { SeverityBadge } from '@/components/indicators/SeverityBadge';
import { CardSkeleton } from '@/components/shared/LoadingSkeleton';
import { formatCurrency, formatNumber, formatRelativeTime } from '@/lib/formatters';
import { KPI, TimeSeriesPoint, Alert } from '@/types';
import { useCallback } from 'react';

interface MetricsData {
  kpis: KPI[];
  revenueSeries: TimeSeriesPoint[];
  orderSeries: TimeSeriesPoint[];
}

export default function DashboardPage() {
  const { timeRange } = useTimeRange();
  const { role } = useRole();
  const { criticalAlerts, alerts } = useAlerts();

  const fetcher = useCallback(
    () => fetch(`/api/metrics?timeRange=${timeRange}`).then((r) => r.json()),
    [timeRange]
  );
  const { data, loading } = usePolling<MetricsData>(fetcher);

  if (loading || !data) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-5 gap-4">
          {Array.from({ length: 5 }, (_, i) => <CardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  const recentAlerts = alerts.filter((a: Alert) => a.status === 'firing').slice(0, 5);

  return (
    <div className="space-y-6">
      <AlertBanner alerts={criticalAlerts} />

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {data.kpis.map((kpi) => (
          <StatCard key={kpi.label} kpi={kpi} invertTrend={kpi.label === 'Error Rate'} />
        ))}
      </div>

      {/* Time Series Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <TimeSeriesChart
          data={data.revenueSeries}
          title="Revenue Over Time"
          color="#22C55E"
          valueFormatter={(v) => formatCurrency(v)}
        />
        <TimeSeriesChart
          data={data.orderSeries}
          title="Orders Over Time"
          color="#3B82F6"
          valueFormatter={(v) => formatNumber(v)}
        />
      </div>

      {/* Donut Charts - Role dependent */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DonutChart
          data={
            role === 'pm'
              ? [
                  { name: 'Stripe', value: 45 },
                  { name: 'PayPal', value: 28 },
                  { name: 'Square', value: 15 },
                  { name: 'Braintree', value: 12 },
                ]
              : [
                  { name: 'Timeout', value: 35 },
                  { name: 'Gateway Error', value: 25 },
                  { name: 'Validation', value: 20 },
                  { name: 'Auth', value: 12 },
                  { name: 'Other', value: 8 },
                ]
          }
          title={role === 'pm' ? 'Revenue by Gateway' : 'Errors by Type'}
        />
        <DonutChart
          data={
            role === 'pm'
              ? [
                  { name: 'Organic', value: 35 },
                  { name: 'Paid Search', value: 25 },
                  { name: 'Social', value: 20 },
                  { name: 'Email', value: 12 },
                  { name: 'Direct', value: 8 },
                ]
              : [
                  { name: 'Stripe', value: 40 },
                  { name: 'PayPal', value: 30 },
                  { name: 'Square', value: 18 },
                  { name: 'Braintree', value: 12 },
                ]
          }
          title={role === 'pm' ? 'Revenue by Source' : 'Errors by Gateway'}
        />
      </div>

      {/* Recent Alerts */}
      {recentAlerts.length > 0 && (
        <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4">
          <h3 className="text-xs font-medium text-[#94A3B8] mb-3">Recent Alerts</h3>
          <div className="space-y-2">
            {recentAlerts.map((alert: Alert) => (
              <div key={alert.id} className="flex items-center justify-between text-xs py-1.5">
                <div className="flex items-center gap-2">
                  <SeverityBadge severity={alert.severity} />
                  <span className="text-[#F1F5F9]">{alert.title}</span>
                </div>
                <span className="text-[#64748B]">{formatRelativeTime(alert.firedAt)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
