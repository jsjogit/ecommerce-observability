'use client';

import { DeploymentEvent } from '@/types';
import { formatRelativeTime } from '@/lib/formatters';
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react';

const STATUS_ICON = {
  success: <CheckCircle size={14} className="text-[#22C55E]" />,
  failed: <XCircle size={14} className="text-[#EF4444]" />,
  rolled_back: <RotateCcw size={14} className="text-[#F97316]" />,
};

export function DeploymentTimeline({ deployments }: { deployments: DeploymentEvent[] }) {
  return (
    <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4">
      <h3 className="text-xs font-medium text-[#94A3B8] mb-3">Recent Deployments</h3>
      <div className="space-y-3">
        {deployments.map((d, i) => (
          <div key={d.id} className="flex gap-3 text-xs">
            <div className="flex flex-col items-center">
              {STATUS_ICON[d.status]}
              {i < deployments.length - 1 && <div className="w-px flex-1 bg-[#2A2E3D] mt-1" />}
            </div>
            <div className="pb-2">
              <p className="text-[#F1F5F9]">
                <span className="font-medium">{d.version}</span>
                <span className="text-[#64748B] ml-2">{d.service}</span>
              </p>
              <p className="text-[#64748B] mt-0.5">
                {d.author} &middot; {formatRelativeTime(d.timestamp)} &middot; {d.duration}s
                <span className="font-mono ml-2 text-[#94A3B8]">{d.commitHash}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
