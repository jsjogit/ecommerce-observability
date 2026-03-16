'use client';

import { Incident } from '@/types';
import { SeverityBadge } from '../indicators/SeverityBadge';
import { formatRelativeTime, formatCurrency } from '@/lib/formatters';
import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

export function IncidentTimeline({ incidents }: { incidents: Incident[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      {incidents.map((inc) => {
        const expanded = expandedId === inc.id;
        return (
          <div key={inc.id} className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] overflow-hidden">
            <button
              onClick={() => setExpandedId(expanded ? null : inc.id)}
              className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-[#2A2E3D]/30"
            >
              <div className="flex items-center gap-3">
                {expanded ? <ChevronDown size={14} className="text-[#64748B]" /> : <ChevronRight size={14} className="text-[#64748B]" />}
                <SeverityBadge severity={inc.severity} />
                <span className="text-sm text-[#F1F5F9]">{inc.title}</span>
                <span className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-[#2A2E3D] text-[#94A3B8]">{inc.status}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#64748B]">
                {inc.estimatedRevenueLoss && (
                  <span className="text-[#EF4444]">~{formatCurrency(inc.estimatedRevenueLoss)} loss</span>
                )}
                <span>{formatRelativeTime(inc.startedAt)}</span>
              </div>
            </button>

            {expanded && (
              <div className="px-4 pb-4 border-t border-[#2A2E3D]">
                <div className="mt-3 space-y-3">
                  {inc.timeline.map((entry, i) => (
                    <div key={i} className="flex gap-3 text-xs">
                      <div className="flex flex-col items-center">
                        <div className={`w-2 h-2 rounded-full mt-1 ${entry.type === 'resolution' ? 'bg-[#22C55E]' : entry.type === 'action' ? 'bg-[#3B82F6]' : 'bg-[#64748B]'}`} />
                        {i < inc.timeline.length - 1 && <div className="w-px flex-1 bg-[#2A2E3D] mt-1" />}
                      </div>
                      <div className="pb-3">
                        <p className="text-[#F1F5F9]">{entry.message}</p>
                        <p className="text-[#64748B] mt-0.5">{entry.author} &middot; {formatRelativeTime(entry.timestamp)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
