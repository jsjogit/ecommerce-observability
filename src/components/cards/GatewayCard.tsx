'use client';

import { GatewayMetrics } from '@/types';
import { StatusDot } from '../indicators/StatusDot';
import { formatPercent, formatMs, formatCurrency } from '@/lib/formatters';
import { useRole } from '@/context/RoleContext';

export function GatewayCard({ gateway, onClick }: { gateway: GatewayMetrics; onClick?: () => void }) {
  const { role } = useRole();

  return (
    <div
      onClick={onClick}
      className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4 cursor-pointer hover:border-[#3B82F6]/50 transition-colors"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <StatusDot status={gateway.status} />
          <span className="text-sm font-medium text-[#F1F5F9]">{gateway.name}</span>
        </div>
        <span className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-[#2A2E3D] text-[#94A3B8]">
          {gateway.reconciliationStatus}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <div>
          <span className="text-[#64748B]">Success Rate</span>
          <p className="text-[#F1F5F9] font-medium">{formatPercent(gateway.successRate * 100)}</p>
        </div>
        <div>
          <span className="text-[#64748B]">Revenue</span>
          <p className="text-[#F1F5F9] font-medium">{formatCurrency(gateway.revenueProcessed)}</p>
        </div>
        <div>
          <span className="text-[#64748B]">{role === 'engineer' ? 'P95 Latency' : 'Avg Latency'}</span>
          <p className="text-[#F1F5F9] font-medium">
            {formatMs(role === 'engineer' ? gateway.p95LatencyMs : gateway.avgLatencyMs)}
          </p>
        </div>
        <div>
          <span className="text-[#64748B]">TXN/min</span>
          <p className="text-[#F1F5F9] font-medium">{gateway.transactionsPerMinute}</p>
        </div>
      </div>
    </div>
  );
}
