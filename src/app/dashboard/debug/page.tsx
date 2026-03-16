'use client';

import { useRole } from '@/context/RoleContext';
import { usePolling } from '@/hooks/usePolling';
import { LogTable } from '@/components/tables/LogTable';
import { FilterBar } from '@/components/shared/FilterBar';
import { RequestTracePanel } from '@/components/debug/RequestTrace';
import { CardSkeleton } from '@/components/shared/LoadingSkeleton';
import { LogEntry, RequestTrace } from '@/types';
import { useState, useCallback, useEffect } from 'react';
import { SERVICES } from '@/lib/constants';
import { redirect } from 'next/navigation';
import { Activity, AlertTriangle, Hash } from 'lucide-react';

interface LogsData {
  logs: LogEntry[];
  total: number;
}

export default function DebugPage() {
  const { role } = useRole();
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [search, setSearch] = useState('');
  const [liveTail, setLiveTail] = useState(false);
  const [trace, setTrace] = useState<RequestTrace | null>(null);

  // Redirect PM users
  useEffect(() => {
    if (role === 'pm') redirect('/dashboard');
  }, [role]);

  const queryParams = new URLSearchParams();
  if (filters.level) queryParams.set('level', filters.level);
  if (filters.service) queryParams.set('service', filters.service);
  if (search) queryParams.set('search', search);

  const fetcher = useCallback(
    () => fetch(`/api/logs?${queryParams.toString()}`).then((r) => r.json()),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filters.level, filters.service, search]
  );

  const pollInterval = liveTail ? 2000 : 5000;
  const { data, loading } = usePolling<LogsData>(fetcher, pollInterval);

  const handleTraceClick = async (traceId: string) => {
    const res = await fetch(`/api/logs?traceId=${traceId}`);
    const data = await res.json();
    setTrace(data.trace);
  };

  if (role === 'pm') return null;

  if (loading || !data) {
    return <div className="space-y-4">{Array.from({ length: 6 }, (_, i) => <CardSkeleton key={i} />)}</div>;
  }

  const errorCount = data.logs.filter((l) => l.level === 'error' || l.level === 'fatal').length;
  const traceCount = data.logs.filter((l) => l.traceId).length;

  return (
    <div className="space-y-4">
      {/* Stats Strip */}
      <div className="flex items-center gap-6 text-xs">
        <div className="flex items-center gap-1.5 text-[#94A3B8]">
          <Hash size={14} />
          <span>{data.total} logs</span>
        </div>
        <div className="flex items-center gap-1.5 text-[#EF4444]">
          <AlertTriangle size={14} />
          <span>{errorCount} errors</span>
        </div>
        <div className="flex items-center gap-1.5 text-[#3B82F6]">
          <Activity size={14} />
          <span>{traceCount} traces</span>
        </div>
        <div className="ml-auto">
          <button
            onClick={() => setLiveTail(!liveTail)}
            className={`px-3 py-1 text-xs rounded-full transition-colors ${
              liveTail
                ? 'bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/30'
                : 'bg-[#2A2E3D] text-[#94A3B8] border border-[#2A2E3D]'
            }`}
          >
            {liveTail ? 'Live Tail ON' : 'Live Tail OFF'}
          </button>
        </div>
      </div>

      {/* Filters */}
      <FilterBar
        filters={[
          {
            label: 'All Levels',
            value: 'level',
            options: ['debug', 'info', 'warn', 'error', 'fatal'].map((l) => ({ label: l.toUpperCase(), value: l })),
          },
          {
            label: 'All Services',
            value: 'service',
            options: SERVICES.map((s) => ({ label: s, value: s })),
          },
        ]}
        values={filters}
        onFilterChange={(key, val) => setFilters((prev) => ({ ...prev, [key]: val }))}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search log messages..."
      />

      {/* Log Table */}
      <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4">
        <LogTable logs={data.logs} onTraceClick={handleTraceClick} />
      </div>

      {/* Trace Panel */}
      {trace && <RequestTracePanel trace={trace} onClose={() => setTrace(null)} />}
    </div>
  );
}
