'use client';

import { RequestTrace as RequestTraceType } from '@/types';
import { X } from 'lucide-react';

export function RequestTracePanel({ trace, onClose }: { trace: RequestTraceType; onClose: () => void }) {
  const maxDuration = trace.totalDurationMs;

  return (
    <div className="fixed inset-y-0 right-0 w-[480px] bg-[#1A1D27] border-l border-[#2A2E3D] shadow-xl z-50 flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#2A2E3D]">
        <div>
          <h3 className="text-sm font-medium text-[#F1F5F9]">Request Trace</h3>
          <p className="text-[10px] font-mono text-[#64748B] mt-0.5">{trace.traceId}</p>
        </div>
        <button onClick={onClose} className="text-[#64748B] hover:text-[#F1F5F9]">
          <X size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-1">
        <div className="text-xs text-[#64748B] mb-3">
          Total: {trace.totalDurationMs}ms {trace.hasError && <span className="text-[#EF4444]">&middot; Has Errors</span>}
        </div>

        {trace.spans.map((span) => {
          const startOffset = (new Date(span.startTime).getTime() - new Date(trace.spans[0].startTime).getTime());
          const leftPct = maxDuration > 0 ? (startOffset / maxDuration) * 100 : 0;
          const widthPct = maxDuration > 0 ? Math.max(2, (span.durationMs / maxDuration) * 100) : 100;

          return (
            <div key={span.spanId} className="group">
              <div className="flex items-center justify-between text-[10px] mb-0.5">
                <span className="text-[#94A3B8]">{span.service} &middot; {span.operation}</span>
                <span className={span.status === 'error' ? 'text-[#EF4444]' : 'text-[#64748B]'}>{span.durationMs}ms</span>
              </div>
              <div className="h-5 bg-[#0F1117] rounded relative">
                <div
                  className="absolute h-full rounded"
                  style={{
                    left: `${leftPct}%`,
                    width: `${widthPct}%`,
                    backgroundColor: span.status === 'error' ? '#EF4444' : '#3B82F6',
                    opacity: 0.7,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
