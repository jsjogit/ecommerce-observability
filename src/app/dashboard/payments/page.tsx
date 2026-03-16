'use client';

import { useTimeRange } from '@/context/TimeRangeContext';
import { useRole } from '@/context/RoleContext';
import { usePolling } from '@/hooks/usePolling';
import { GatewayCard } from '@/components/cards/GatewayCard';
import { DataTable } from '@/components/tables/DataTable';
import { BarChartComponent } from '@/components/charts/BarChart';
import { TimeSeriesChart } from '@/components/charts/TimeSeriesChart';
import { CardSkeleton } from '@/components/shared/LoadingSkeleton';
import { formatCurrency, formatMs, formatRelativeTime } from '@/lib/formatters';
import { GatewayMetrics, Transaction } from '@/types';
import { useState, useCallback } from 'react';

interface PaymentsData {
  gateways: GatewayMetrics[];
  transactions: { items: Transaction[]; total: number };
}

export default function PaymentsPage() {
  const { timeRange } = useTimeRange();
  const { role } = useRole();
  const [selectedGateway, setSelectedGateway] = useState<GatewayMetrics | null>(null);

  const fetcher = useCallback(
    () => fetch(`/api/payments?timeRange=${timeRange}`).then((r) => r.json()),
    [timeRange]
  );
  const { data, loading } = usePolling<PaymentsData>(fetcher);

  if (loading || !data) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }, (_, i) => <CardSkeleton key={i} />)}
      </div>
    );
  }

  const txnColumns = role === 'engineer'
    ? [
        { key: 'id', header: 'Transaction ID', render: (t: Transaction) => <span className="font-mono text-[10px]">{t.id}</span> },
        { key: 'amount', header: 'Amount', render: (t: Transaction) => formatCurrency(t.amount) },
        { key: 'gateway', header: 'Gateway', render: (t: Transaction) => t.gateway },
        { key: 'status', header: 'Status', render: (t: Transaction) => (
          <span className={`text-[10px] uppercase font-semibold ${t.status === 'completed' ? 'text-[#22C55E]' : t.status === 'failed' ? 'text-[#EF4444]' : t.status === 'pending' ? 'text-[#EAB308]' : 'text-[#94A3B8]'}`}>{t.status}</span>
        )},
        { key: 'latency', header: 'Latency', render: (t: Transaction) => formatMs(t.latencyMs) },
        { key: 'error', header: 'Error', render: (t: Transaction) => t.errorCode ? <span className="text-[#EF4444]">{t.errorCode}</span> : <span className="text-[#64748B]">—</span> },
        { key: 'time', header: 'Time', render: (t: Transaction) => formatRelativeTime(t.timestamp) },
      ]
    : [
        { key: 'orderId', header: 'Order', render: (t: Transaction) => <span className="font-mono text-[10px]">{t.orderId}</span> },
        { key: 'email', header: 'Customer', render: (t: Transaction) => t.email },
        { key: 'amount', header: 'Amount', render: (t: Transaction) => formatCurrency(t.amount) },
        { key: 'gateway', header: 'Gateway', render: (t: Transaction) => t.gateway },
        { key: 'status', header: 'Status', render: (t: Transaction) => (
          <span className={`text-[10px] uppercase font-semibold ${t.status === 'completed' ? 'text-[#22C55E]' : t.status === 'failed' ? 'text-[#EF4444]' : t.status === 'pending' ? 'text-[#EAB308]' : 'text-[#94A3B8]'}`}>{t.status}</span>
        )},
        { key: 'time', header: 'Time', render: (t: Transaction) => formatRelativeTime(t.timestamp) },
      ];

  return (
    <div className="space-y-6">
      {/* Gateway Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {data.gateways.map((gw) => (
          <GatewayCard key={gw.gatewayId} gateway={gw} onClick={() => setSelectedGateway(gw)} />
        ))}
      </div>

      {/* Gateway Drill-down */}
      {selectedGateway && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <TimeSeriesChart
            data={Array.from({ length: 24 }, (_, i) => ({
              timestamp: new Date(Date.now() - (23 - i) * 3600000).toISOString(),
              value: selectedGateway.successRate * 100 + (Math.random() - 0.5) * 4,
            }))}
            title={`${selectedGateway.name} — Success Rate`}
            color="#22C55E"
            valueFormatter={(v) => `${v.toFixed(1)}%`}
          />
          <BarChartComponent
            data={selectedGateway.declineReasons.map((r) => ({ name: r.reason, value: r.count }))}
            title={`${selectedGateway.name} — Decline Reasons`}
            color="#F97316"
          />
        </div>
      )}

      {/* Transactions Table */}
      <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-medium text-[#94A3B8]">Recent Transactions</h3>
          <span className="text-[10px] text-[#64748B]">{data.transactions.total} total</span>
        </div>
        <DataTable
          columns={txnColumns}
          data={data.transactions.items}
          keyFn={(t) => t.id}
        />
      </div>
    </div>
  );
}
