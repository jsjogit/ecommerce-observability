'use client';

import { LineChart, Line, ResponsiveContainer } from 'recharts';

export function Sparkline({ data, color = '#3B82F6', height = 32 }: { data: number[]; color?: string; height?: number }) {
  const chartData = data.map((value, i) => ({ i, value }));
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={chartData}>
        <Line type="monotone" dataKey="value" stroke={color} strokeWidth={1.5} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
