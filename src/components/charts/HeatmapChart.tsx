'use client';

import { EndpointMetric } from '@/types';

function latencyColor(ms: number): string {
  if (ms < 100) return '#22C55E';
  if (ms < 200) return '#84CC16';
  if (ms < 500) return '#EAB308';
  if (ms < 1000) return '#F97316';
  return '#EF4444';
}

export function HeatmapChart({ endpoints }: { endpoints: EndpointMetric[] }) {
  const cols = ['Avg', 'P95', 'P99'];

  return (
    <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4">
      <h3 className="text-xs font-medium text-[#94A3B8] mb-3">Endpoint Latency Heatmap</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr>
              <th className="text-left py-1.5 px-2 text-[#64748B] font-medium">Endpoint</th>
              {cols.map((c) => (
                <th key={c} className="text-center py-1.5 px-2 text-[#64748B] font-medium w-20">{c}</th>
              ))}
              <th className="text-center py-1.5 px-2 text-[#64748B] font-medium w-20">RPM</th>
            </tr>
          </thead>
          <tbody>
            {endpoints.map((ep) => (
              <tr key={ep.path}>
                <td className="py-1.5 px-2 text-[#F1F5F9] font-mono">
                  <span className="text-[#64748B] mr-1">{ep.method}</span>
                  {ep.path}
                </td>
                {[ep.avgLatencyMs, ep.p95LatencyMs, ep.p99LatencyMs].map((val, i) => (
                  <td key={i} className="py-1 px-1 text-center">
                    <span
                      className="inline-block w-full py-1 rounded text-[10px] font-medium"
                      style={{ backgroundColor: `${latencyColor(val)}20`, color: latencyColor(val) }}
                    >
                      {val}ms
                    </span>
                  </td>
                ))}
                <td className="py-1.5 px-2 text-center text-[#94A3B8]">{ep.requestsPerMinute}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
