'use client';

import { KPI } from '@/types';
import { formatValue } from '@/lib/formatters';
import { TrendIndicator } from '../indicators/TrendIndicator';
import { Sparkline } from '../charts/Sparkline';

export function StatCard({ kpi, invertTrend = false }: { kpi: KPI; invertTrend?: boolean }) {
  return (
    <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4 flex flex-col gap-2">
      <span className="text-[10px] uppercase tracking-wider text-[#64748B] font-medium">{kpi.label}</span>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-semibold text-[#F1F5F9]">
          {formatValue(kpi.value, kpi.format)}
        </span>
        <TrendIndicator current={kpi.value} previous={kpi.previousValue} invertColors={invertTrend} />
      </div>
      <Sparkline data={kpi.sparkline} />
    </div>
  );
}
