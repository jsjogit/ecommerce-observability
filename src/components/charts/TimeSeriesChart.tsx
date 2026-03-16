'use client';

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { TimeSeriesPoint } from '@/types';
import { format } from 'date-fns';

interface TimeSeriesChartProps {
  data: TimeSeriesPoint[];
  title: string;
  color?: string;
  valueFormatter?: (v: number) => string;
  height?: number;
}

export function TimeSeriesChart({ data, title, color = '#3B82F6', valueFormatter = String, height = 240 }: TimeSeriesChartProps) {
  const chartData = data.map((d) => ({
    ...d,
    time: format(new Date(d.timestamp), 'HH:mm'),
  }));

  return (
    <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4">
      <h3 className="text-xs font-medium text-[#94A3B8] mb-3">{title}</h3>
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id={`grad-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#2A2E3D" />
          <XAxis dataKey="time" tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={valueFormatter} />
          <Tooltip
            contentStyle={{ backgroundColor: '#1A1D27', border: '1px solid #2A2E3D', borderRadius: 8, fontSize: 12 }}
            labelStyle={{ color: '#94A3B8' }}
            formatter={(value) => [valueFormatter(Number(value)), title]}
          />
          <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2} fill={`url(#grad-${color.replace('#', '')})`} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
