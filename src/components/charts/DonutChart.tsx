'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { colors } from '@/styles/theme';

interface DonutChartProps {
  data: { name: string; value: number }[];
  title: string;
  height?: number;
}

const PALETTE = [colors.chart.blue, colors.chart.green, colors.chart.yellow, colors.chart.orange, colors.chart.purple, colors.chart.cyan, colors.chart.pink, colors.chart.red];

export function DonutChart({ data, title, height = 240 }: DonutChartProps) {
  return (
    <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4">
      <h3 className="text-xs font-medium text-[#94A3B8] mb-3">{title}</h3>
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={data}
            innerRadius="55%"
            outerRadius="80%"
            dataKey="value"
            nameKey="name"
            paddingAngle={2}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ backgroundColor: '#1A1D27', border: '1px solid #2A2E3D', borderRadius: 8, fontSize: 12 }}
          />
          <Legend
            wrapperStyle={{ fontSize: 11, color: '#94A3B8' }}
            formatter={(value) => <span style={{ color: '#94A3B8' }}>{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
