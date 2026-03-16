'use client';

import { useState } from 'react';
import { Severity } from '@/types';

interface AlertRuleEditorProps {
  onSave: (rule: { name: string; metric: string; condition: string; threshold: number; severity: Severity }) => void;
  onCancel: () => void;
}

export function AlertRuleEditor({ onSave, onCancel }: AlertRuleEditorProps) {
  const [name, setName] = useState('');
  const [metric, setMetric] = useState('error_rate');
  const [condition, setCondition] = useState('gt');
  const [threshold, setThreshold] = useState(5);
  const [severity, setSeverity] = useState<Severity>('high');

  return (
    <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4 space-y-4">
      <h3 className="text-sm font-medium text-[#F1F5F9]">Create Alert Rule</h3>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-[10px] text-[#64748B] uppercase">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full mt-1 px-2.5 py-1.5 text-xs bg-[#0F1117] border border-[#2A2E3D] rounded text-[#F1F5F9] focus:outline-none focus:border-[#3B82F6]"
          />
        </div>
        <div>
          <label className="text-[10px] text-[#64748B] uppercase">Metric</label>
          <select
            value={metric}
            onChange={(e) => setMetric(e.target.value)}
            className="w-full mt-1 px-2.5 py-1.5 text-xs bg-[#0F1117] border border-[#2A2E3D] rounded text-[#F1F5F9] focus:outline-none focus:border-[#3B82F6]"
          >
            <option value="error_rate">Error Rate</option>
            <option value="p95_latency">P95 Latency</option>
            <option value="revenue_hourly">Hourly Revenue</option>
            <option value="cpu_percent">CPU %</option>
            <option value="memory_percent">Memory %</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] text-[#64748B] uppercase">Condition</label>
          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            className="w-full mt-1 px-2.5 py-1.5 text-xs bg-[#0F1117] border border-[#2A2E3D] rounded text-[#F1F5F9] focus:outline-none focus:border-[#3B82F6]"
          >
            <option value="gt">Greater than</option>
            <option value="lt">Less than</option>
            <option value="gte">Greater or equal</option>
            <option value="lte">Less or equal</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] text-[#64748B] uppercase">Threshold</label>
          <input
            type="number"
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="w-full mt-1 px-2.5 py-1.5 text-xs bg-[#0F1117] border border-[#2A2E3D] rounded text-[#F1F5F9] focus:outline-none focus:border-[#3B82F6]"
          />
        </div>
        <div>
          <label className="text-[10px] text-[#64748B] uppercase">Severity</label>
          <select
            value={severity}
            onChange={(e) => setSeverity(e.target.value as Severity)}
            className="w-full mt-1 px-2.5 py-1.5 text-xs bg-[#0F1117] border border-[#2A2E3D] rounded text-[#F1F5F9] focus:outline-none focus:border-[#3B82F6]"
          >
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      <div className="flex gap-2 justify-end">
        <button onClick={onCancel} className="px-3 py-1.5 text-xs text-[#94A3B8] hover:text-[#F1F5F9] transition-colors">Cancel</button>
        <button
          onClick={() => name && onSave({ name, metric, condition, threshold, severity })}
          className="px-3 py-1.5 text-xs bg-[#3B82F6] text-white rounded hover:bg-[#3B82F6]/80 transition-colors"
        >
          Create Rule
        </button>
      </div>
    </div>
  );
}
