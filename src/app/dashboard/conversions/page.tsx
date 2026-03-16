'use client';

import { useTimeRange } from '@/context/TimeRangeContext';
import { useRole } from '@/context/RoleContext';
import { usePolling } from '@/hooks/usePolling';
import { StatCard } from '@/components/cards/StatCard';
import { FunnelChart } from '@/components/charts/FunnelChart';
import { BarChartComponent } from '@/components/charts/BarChart';
import { DataTable } from '@/components/tables/DataTable';
import { CardSkeleton } from '@/components/shared/LoadingSkeleton';
import { formatCurrency, formatPercent, formatMs } from '@/lib/formatters';
import { FunnelData, AttributionSource, ABTestResult } from '@/types';
import { useCallback } from 'react';

interface ConversionsData {
  funnel: FunnelData;
  attribution: AttributionSource[];
  abTests: ABTestResult[];
  campaigns: { name: string; impressions: number; clicks: number; conversions: number; revenue: number; roas: number }[];
}

export default function ConversionsPage() {
  const { timeRange } = useTimeRange();
  const { role } = useRole();

  const fetcher = useCallback(
    () => fetch(`/api/conversions?timeRange=${timeRange}`).then((r) => r.json()),
    [timeRange]
  );
  const { data, loading } = usePolling<ConversionsData>(fetcher);

  if (loading || !data) {
    return (
      <div className="grid grid-cols-4 gap-4">
        {Array.from({ length: 4 }, (_, i) => <CardSkeleton key={i} />)}
      </div>
    );
  }

  const kpiCards = [
    { label: 'Conversion Rate', value: data.funnel.conversionRate, previousValue: data.funnel.conversionRate * 0.95, format: 'percent' as const, sparkline: Array.from({ length: 12 }, () => data.funnel.conversionRate + (Math.random() - 0.5) * 2) },
    { label: 'Avg Order Value', value: data.funnel.avgOrderValue, previousValue: data.funnel.avgOrderValue * 0.98, format: 'currency' as const, sparkline: Array.from({ length: 12 }, () => data.funnel.avgOrderValue + (Math.random() - 0.5) * 20) },
    { label: 'Cart Abandonment', value: data.funnel.cartAbandonmentRate, previousValue: data.funnel.cartAbandonmentRate * 1.02, format: 'percent' as const, sparkline: Array.from({ length: 12 }, () => data.funnel.cartAbandonmentRate + (Math.random() - 0.5) * 5) },
    { label: 'Checkout Completion', value: data.funnel.checkoutCompletionRate, previousValue: data.funnel.checkoutCompletionRate * 0.97, format: 'percent' as const, sparkline: Array.from({ length: 12 }, () => data.funnel.checkoutCompletionRate + (Math.random() - 0.5) * 5) },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi) => (
          <StatCard key={kpi.label} kpi={kpi} invertTrend={kpi.label === 'Cart Abandonment'} />
        ))}
      </div>

      {/* Funnel */}
      <FunnelChart stages={data.funnel.stages} />

      {role === 'pm' ? (
        <>
          {/* Attribution */}
          <BarChartComponent
            data={data.attribution.map((a) => ({ name: a.source, value: a.revenue }))}
            title="Revenue by Attribution Source"
            color="#A855F7"
            valueFormatter={(v) => formatCurrency(v)}
          />

          {/* A/B Tests */}
          <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4">
            <h3 className="text-xs font-medium text-[#94A3B8] mb-3">A/B Test Results</h3>
            <DataTable
              columns={[
                { key: 'test', header: 'Test', render: (t: ABTestResult) => t.testName },
                { key: 'variant', header: 'Variant', render: (t: ABTestResult) => (
                  <span className="flex items-center gap-1">
                    {t.variant}
                    {t.isWinner && <span className="text-[10px] px-1 py-0.5 rounded bg-[#22C55E]/10 text-[#22C55E]">Winner</span>}
                  </span>
                )},
                { key: 'visitors', header: 'Visitors', render: (t: ABTestResult) => t.visitors.toLocaleString() },
                { key: 'convRate', header: 'Conv. Rate', render: (t: ABTestResult) => formatPercent(t.conversionRate) },
                { key: 'revenue', header: 'Revenue', render: (t: ABTestResult) => formatCurrency(t.revenue) },
              ]}
              data={data.abTests}
              keyFn={(t) => `${t.testName}-${t.variant}`}
            />
          </div>

          {/* Campaigns */}
          <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4">
            <h3 className="text-xs font-medium text-[#94A3B8] mb-3">Top Campaigns</h3>
            <DataTable
              columns={[
                { key: 'name', header: 'Campaign', render: (c: ConversionsData['campaigns'][0]) => c.name },
                { key: 'impressions', header: 'Impressions', render: (c: ConversionsData['campaigns'][0]) => c.impressions.toLocaleString() },
                { key: 'conversions', header: 'Conversions', render: (c: ConversionsData['campaigns'][0]) => c.conversions.toLocaleString() },
                { key: 'revenue', header: 'Revenue', render: (c: ConversionsData['campaigns'][0]) => formatCurrency(c.revenue) },
                { key: 'roas', header: 'ROAS', render: (c: ConversionsData['campaigns'][0]) => `${c.roas}x` },
              ]}
              data={data.campaigns}
              keyFn={(c) => c.name}
            />
          </div>
        </>
      ) : (
        <>
          {/* Engineer: Stage Latency */}
          <BarChartComponent
            data={data.funnel.stages.map((s) => ({
              name: s.stage.replace(/_/g, ' '),
              value: s.avgDurationMs,
            }))}
            title="Stage Latency"
            color="#3B82F6"
            valueFormatter={(v) => formatMs(v)}
          />

          {/* Engineer: Error-caused drop-offs */}
          <BarChartComponent
            data={data.funnel.stages.filter((s) => s.errorCount > 0).map((s) => ({
              name: s.stage.replace(/_/g, ' '),
              value: s.errorCount,
            }))}
            title="Error-Caused Drop-offs by Stage"
            color="#EF4444"
          />
        </>
      )}
    </div>
  );
}
