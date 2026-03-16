'use client';

import { useRole } from '@/context/RoleContext';
import { usePolling } from '@/hooks/usePolling';
import { DataTable } from '@/components/tables/DataTable';
import { SeverityBadge } from '@/components/indicators/SeverityBadge';
import { IncidentTimeline } from '@/components/alerts/IncidentTimeline';
import { AlertRuleEditor } from '@/components/alerts/AlertRuleEditor';
import { CardSkeleton } from '@/components/shared/LoadingSkeleton';
import { formatRelativeTime } from '@/lib/formatters';
import { Alert, AlertRule, Incident, Severity } from '@/types';
import { useState, useCallback } from 'react';

interface AlertsData {
  alerts: Alert[];
  rules: AlertRule[];
  incidents: Incident[];
}

export default function AlertsPage() {
  const { role } = useRole();
  const [tab, setTab] = useState<'active' | 'rules'>('active');
  const [showEditor, setShowEditor] = useState(false);

  const fetcher = useCallback(() => fetch('/api/alerts').then((r) => r.json()), []);
  const { data, loading, refresh } = usePolling<AlertsData>(fetcher);

  if (loading || !data) {
    return <div className="space-y-4">{Array.from({ length: 4 }, (_, i) => <CardSkeleton key={i} />)}</div>;
  }

  const handleAcknowledge = async (alertId: string) => {
    await fetch('/api/alerts', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: alertId, status: 'acknowledged' }),
    });
    refresh();
  };

  const handleResolve = async (alertId: string) => {
    await fetch('/api/alerts', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: alertId, status: 'resolved' }),
    });
    refresh();
  };

  const handleCreateRule = async (rule: { name: string; metric: string; condition: string; threshold: number; severity: Severity }) => {
    await fetch('/api/alerts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(rule),
    });
    setShowEditor(false);
    refresh();
  };

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex items-center gap-4 border-b border-[#2A2E3D] pb-2">
        {(['active', 'rules'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`text-xs font-medium pb-2 border-b-2 transition-colors ${
              tab === t ? 'border-[#3B82F6] text-[#3B82F6]' : 'border-transparent text-[#64748B] hover:text-[#94A3B8]'
            }`}
          >
            {t === 'active' ? `Active Alerts (${data.alerts.filter((a) => a.status !== 'resolved').length})` : 'Alert Rules'}
          </button>
        ))}
      </div>

      {tab === 'active' ? (
        <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4">
          <DataTable
            columns={[
              { key: 'severity', header: 'Severity', render: (a: Alert) => <SeverityBadge severity={a.severity} />, className: 'w-24' },
              { key: 'title', header: 'Alert', render: (a: Alert) => (
                <div>
                  <p className="text-[#F1F5F9]">{a.title}</p>
                  {role === 'pm' && a.estimatedImpact && <p className="text-[10px] text-[#EF4444] mt-0.5">{a.estimatedImpact}</p>}
                </div>
              )},
              { key: 'source', header: 'Source', render: (a: Alert) => <span className="text-[#94A3B8]">{a.source}</span> },
              { key: 'status', header: 'Status', render: (a: Alert) => (
                <span className={`text-[10px] uppercase font-semibold ${a.status === 'firing' ? 'text-[#EF4444]' : a.status === 'acknowledged' ? 'text-[#EAB308]' : 'text-[#22C55E]'}`}>{a.status}</span>
              )},
              { key: 'time', header: 'Fired', render: (a: Alert) => formatRelativeTime(a.firedAt) },
              { key: 'actions', header: '', render: (a: Alert) => a.status === 'firing' ? (
                <div className="flex gap-2">
                  <button onClick={() => handleAcknowledge(a.id)} className="text-[10px] px-2 py-0.5 rounded bg-[#EAB308]/10 text-[#EAB308] hover:bg-[#EAB308]/20">ACK</button>
                  <button onClick={() => handleResolve(a.id)} className="text-[10px] px-2 py-0.5 rounded bg-[#22C55E]/10 text-[#22C55E] hover:bg-[#22C55E]/20">Resolve</button>
                </div>
              ) : null },
            ]}
            data={data.alerts.filter((a) => a.status !== 'resolved')}
            keyFn={(a) => a.id}
          />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              onClick={() => setShowEditor(!showEditor)}
              className="px-3 py-1.5 text-xs bg-[#3B82F6] text-white rounded hover:bg-[#3B82F6]/80 transition-colors"
            >
              + Create Rule
            </button>
          </div>

          {showEditor && <AlertRuleEditor onSave={handleCreateRule} onCancel={() => setShowEditor(false)} />}

          <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4">
            <DataTable
              columns={[
                { key: 'name', header: 'Rule', render: (r: AlertRule) => r.name },
                { key: 'metric', header: 'Metric', render: (r: AlertRule) => <span className="font-mono text-[#94A3B8]">{r.metric}</span> },
                { key: 'condition', header: 'Condition', render: (r: AlertRule) => `${r.condition} ${r.threshold}` },
                { key: 'severity', header: 'Severity', render: (r: AlertRule) => <SeverityBadge severity={r.severity} /> },
                { key: 'channels', header: 'Channels', render: (r: AlertRule) => r.notifyChannels.join(', ') },
                { key: 'enabled', header: 'Enabled', render: (r: AlertRule) => (
                  <div className={`w-8 h-4 rounded-full ${r.enabled ? 'bg-[#22C55E]' : 'bg-[#2A2E3D]'} relative cursor-pointer`}>
                    <div className={`w-3 h-3 rounded-full bg-white absolute top-0.5 transition-all ${r.enabled ? 'left-4' : 'left-0.5'}`} />
                  </div>
                )},
              ]}
              data={data.rules}
              keyFn={(r) => r.id}
            />
          </div>
        </div>
      )}

      {/* Incidents */}
      <div>
        <h3 className="text-xs font-medium text-[#94A3B8] mb-3">Incidents</h3>
        <IncidentTimeline incidents={data.incidents} />
      </div>
    </div>
  );
}
