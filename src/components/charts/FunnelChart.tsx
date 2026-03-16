'use client';

import { FunnelEvent } from '@/types';
import { formatNumber, formatPercent } from '@/lib/formatters';

const STAGE_LABELS: Record<string, string> = {
  visit: 'Visit',
  product_view: 'Product View',
  add_to_cart: 'Add to Cart',
  checkout_start: 'Checkout Start',
  payment: 'Payment',
  confirmation: 'Confirmation',
};

const COLORS = ['#3B82F6', '#6366F1', '#8B5CF6', '#A855F7', '#D946EF', '#EC4899'];

export function FunnelChart({ stages }: { stages: FunnelEvent[] }) {
  if (stages.length === 0) return null;
  const maxCount = stages[0].count;
  const chartHeight = 320;
  const stageHeight = chartHeight / stages.length;

  return (
    <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4">
      <h3 className="text-xs font-medium text-[#94A3B8] mb-4">Conversion Funnel</h3>
      <svg width="100%" viewBox={`0 0 500 ${chartHeight}`} className="overflow-visible">
        {stages.map((stage, i) => {
          const widthPct = (stage.count / maxCount) * 100;
          const barWidth = (widthPct / 100) * 400;
          const x = (500 - barWidth) / 2;
          const y = i * stageHeight;

          return (
            <g key={stage.stage}>
              <rect
                x={x}
                y={y + 2}
                width={barWidth}
                height={stageHeight - 4}
                rx={4}
                fill={COLORS[i % COLORS.length]}
                opacity={0.8}
              />
              <text x={250} y={y + stageHeight / 2 - 6} textAnchor="middle" fill="#F1F5F9" fontSize={12} fontWeight={500}>
                {STAGE_LABELS[stage.stage] ?? stage.stage}
              </text>
              <text x={250} y={y + stageHeight / 2 + 10} textAnchor="middle" fill="#94A3B8" fontSize={11}>
                {formatNumber(stage.count)} {i > 0 ? `(-${formatPercent(stage.dropOffRate)})` : ''}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
