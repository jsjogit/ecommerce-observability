'use client';

import { useRole } from '@/context/RoleContext';
import { usePolling } from '@/hooks/usePolling';
import { ServerCard } from '@/components/cards/ServerCard';
import { HeatmapChart } from '@/components/charts/HeatmapChart';
import { DeploymentTimeline } from '@/components/alerts/DeploymentTimeline';
import { TimeSeriesChart } from '@/components/charts/TimeSeriesChart';
import { DataTable } from '@/components/tables/DataTable';
import { CardSkeleton } from '@/components/shared/LoadingSkeleton';
import { formatMs } from '@/lib/formatters';
import { ServerMetric, EndpointMetric, DeploymentEvent, CoreWebVitals } from '@/types';
import { useCallback } from 'react';

interface InfraData {
  servers: ServerMetric[];
  endpoints: EndpointMetric[];
  deployments: DeploymentEvent[];
  webVitals: CoreWebVitals;
}

function vitalRating(metric: string, value: number): string {
  const thresholds: Record<string, [number, number]> = {
    ttfb: [200, 500],
    fcp: [1800, 3000],
    lcp: [2500, 4000],
    cls: [0.1, 0.25],
    fid: [100, 300],
  };
  const [good, poor] = thresholds[metric] ?? [0, 0];
  if (value <= good) return '#22C55E';
  if (value <= poor) return '#EAB308';
  return '#EF4444';
}

export default function InfrastructurePage() {
  const { role } = useRole();

  const fetcher = useCallback(
    () => fetch('/api/infrastructure').then((r) => r.json()),
    []
  );
  const { data, loading } = usePolling<InfraData>(fetcher);

  if (loading || !data) {
    return (
      <div className="grid grid-cols-4 gap-4">
        {Array.from({ length: 8 }, (_, i) => <CardSkeleton key={i} />)}
      </div>
    );
  }

  if (role === 'pm') {
    // Simplified PM view
    const healthy = data.servers.filter((s) => s.status === 'healthy').length;
    const avgLatency = Math.round(data.endpoints.reduce((s, e) => s + e.avgLatencyMs, 0) / data.endpoints.length);
    const avgErrorRate = (data.endpoints.reduce((s, e) => s + e.errorRate, 0) / data.endpoints.length).toFixed(1);

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-6 text-center">
            <p className="text-[10px] uppercase tracking-wider text-[#64748B] mb-1">Server Health</p>
            <p className="text-3xl font-semibold text-[#22C55E]">{healthy}/{data.servers.length}</p>
            <p className="text-xs text-[#64748B] mt-1">servers healthy</p>
          </div>
          <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-6 text-center">
            <p className="text-[10px] uppercase tracking-wider text-[#64748B] mb-1">Avg Latency</p>
            <p className="text-3xl font-semibold text-[#F1F5F9]">{avgLatency}ms</p>
            <p className="text-xs text-[#64748B] mt-1">across all endpoints</p>
          </div>
          <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-6 text-center">
            <p className="text-[10px] uppercase tracking-wider text-[#64748B] mb-1">Error Rate</p>
            <p className="text-3xl font-semibold text-[#F1F5F9]">{avgErrorRate}%</p>
            <p className="text-xs text-[#64748B] mt-1">average across endpoints</p>
          </div>
        </div>

        <TimeSeriesChart
          data={Array.from({ length: 48 }, (_, i) => ({
            timestamp: new Date(Date.now() - (47 - i) * 1800000).toISOString(),
            value: 800 + Math.random() * 1600,
          }))}
          title="Page Load Time (ms)"
          color="#A855F7"
          valueFormatter={(v) => formatMs(v)}
        />
      </div>
    );
  }

  // Engineer view
  return (
    <div className="space-y-6">
      {/* Server Grid */}
      <div>
        <h3 className="text-xs font-medium text-[#94A3B8] mb-3">Servers ({data.servers.length})</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {data.servers.map((server) => (
            <ServerCard key={server.serverId} server={server} />
          ))}
        </div>
      </div>

      {/* Endpoint Latency Heatmap */}
      <HeatmapChart endpoints={data.endpoints} />

      {/* Error Rate by Endpoint */}
      <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4">
        <h3 className="text-xs font-medium text-[#94A3B8] mb-3">Endpoint Error Rates</h3>
        <DataTable
          columns={[
            { key: 'path', header: 'Endpoint', render: (e: EndpointMetric) => <span className="font-mono"><span className="text-[#64748B] mr-1">{e.method}</span>{e.path}</span> },
            { key: 'errorRate', header: 'Error Rate', render: (e: EndpointMetric) => (
              <span className={e.errorRate > 3 ? 'text-[#EF4444]' : e.errorRate > 1 ? 'text-[#EAB308]' : 'text-[#22C55E]'}>{e.errorRate}%</span>
            )},
            { key: 'rpm', header: 'RPM', render: (e: EndpointMetric) => e.requestsPerMinute.toLocaleString() },
          ]}
          data={data.endpoints}
          keyFn={(e) => `${e.method}-${e.path}`}
        />
      </div>

      {/* Deployments */}
      <DeploymentTimeline deployments={data.deployments} />

      {/* Core Web Vitals */}
      <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4">
        <h3 className="text-xs font-medium text-[#94A3B8] mb-3">Core Web Vitals</h3>
        <div className="grid grid-cols-5 gap-4">
          {[
            { key: 'ttfb', label: 'TTFB', value: data.webVitals.ttfb, unit: 'ms' },
            { key: 'fcp', label: 'FCP', value: data.webVitals.fcp, unit: 'ms' },
            { key: 'lcp', label: 'LCP', value: data.webVitals.lcp, unit: 'ms' },
            { key: 'cls', label: 'CLS', value: data.webVitals.cls, unit: '' },
            { key: 'fid', label: 'FID', value: data.webVitals.fid, unit: 'ms' },
          ].map((vital) => (
            <div key={vital.key} className="text-center">
              <p className="text-[10px] uppercase text-[#64748B] mb-1">{vital.label}</p>
              <p className="text-xl font-semibold" style={{ color: vitalRating(vital.key, vital.value) }}>
                {vital.key === 'cls' ? vital.value.toFixed(3) : vital.value}
                <span className="text-xs font-normal text-[#64748B]">{vital.unit}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
