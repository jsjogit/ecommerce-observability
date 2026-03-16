'use client';

import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface BarChartProps {
  data: { name: string; value: number; color?: string }[];
  title: string;
  color?: string;
  valueFormatter?: (v: number) => string;
  height?: number;
}

export function BarChartComponent({ data, title, color = '#3B82F6', valueFormatter = String, height = 240 }: BarChartProps) {
  return (
    <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4">
      <h3 className="text-xs font-medium text-[#94A3B8] mb-3">{title}</h3>
      <ResponsiveContainer width="100%" height={height}>
        <RechartsBarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2A2E3D" />
          <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={valueFormatter} />
          <Tooltip
            contentStyle={{ backgroundColor: '#1A1D27', border: '1px solid #2A2E3D', borderRadius: 8, fontSize: 12 }}
            formatter={(value) => [valueFormatter(Number(value))]}
          />
          <Bar dataKey="value" fill={color} radius={[4, 4, 0, 0]} />
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
}
