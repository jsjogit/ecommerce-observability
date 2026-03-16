'use client';

import { ServerMetric } from '@/types';
import { StatusDot } from '../indicators/StatusDot';
import { HealthBar } from '../indicators/HealthBar';

export function ServerCard({ server }: { server: ServerMetric }) {
  return (
    <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <StatusDot status={server.status} />
          <span className="text-sm font-medium text-[#F1F5F9]">{server.name}</span>
        </div>
        <span className="text-[10px] text-[#64748B]">{server.region}</span>
      </div>

      <div className="space-y-2">
        <HealthBar value={server.cpuPercent} label="CPU" />
        <HealthBar value={server.memoryPercent} label="Memory" />
        <HealthBar value={server.diskPercent} label="Disk" />
      </div>

      <div className="mt-3 flex justify-between text-[10px] text-[#64748B]">
        <span>{server.activeConnections} connections</span>
        <span>{Math.round(server.uptime / 86400)}d uptime</span>
      </div>
    </div>
  );
}
