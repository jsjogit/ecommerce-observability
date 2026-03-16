'use client';

import { LogEntry } from '@/types';
import { logLevelColor } from '@/lib/severity';
import { format } from 'date-fns';
import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface LogTableProps {
  logs: LogEntry[];
  onTraceClick?: (traceId: string) => void;
}

export function LogTable({ logs, onTraceClick }: LogTableProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs font-mono">
        <thead>
          <tr className="border-b border-[#2A2E3D]">
            <th className="w-6" />
            <th className="text-left py-2 px-2 text-[#64748B] font-medium">Time</th>
            <th className="text-left py-2 px-2 text-[#64748B] font-medium w-16">Level</th>
            <th className="text-left py-2 px-2 text-[#64748B] font-medium">Service</th>
            <th className="text-left py-2 px-2 text-[#64748B] font-medium">Message</th>
            <th className="text-left py-2 px-2 text-[#64748B] font-medium">Trace</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => {
            const expanded = expandedId === log.id;
            return (
              <>
                <tr
                  key={log.id}
                  className="border-b border-[#2A2E3D]/50 hover:bg-[#2A2E3D]/30 cursor-pointer"
                  onClick={() => setExpandedId(expanded ? null : log.id)}
                >
                  <td className="py-1.5 px-1 text-[#64748B]">
                    {log.stackTrace ? (expanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />) : null}
                  </td>
                  <td className="py-1.5 px-2 text-[#94A3B8] whitespace-nowrap">
                    {format(new Date(log.timestamp), 'HH:mm:ss.SSS')}
                  </td>
                  <td className="py-1.5 px-2">
                    <span style={{ color: logLevelColor(log.level) }} className="uppercase font-semibold">
                      {log.level}
                    </span>
                  </td>
                  <td className="py-1.5 px-2 text-[#94A3B8]">{log.service}</td>
                  <td className="py-1.5 px-2 text-[#F1F5F9] max-w-md truncate">{log.message}</td>
                  <td className="py-1.5 px-2">
                    {log.traceId && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onTraceClick?.(log.traceId!);
                        }}
                        className="text-[#3B82F6] hover:underline"
                      >
                        {log.traceId.substring(0, 12)}...
                      </button>
                    )}
                  </td>
                </tr>
                {expanded && log.stackTrace && (
                  <tr key={`${log.id}-stack`}>
                    <td colSpan={6} className="p-3 bg-[#0F1117]">
                      <pre className="text-[10px] text-[#F97316] whitespace-pre-wrap">{log.stackTrace}</pre>
                    </td>
                  </tr>
                )}
              </>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
