import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import clsx from 'clsx';

interface TrendIndicatorProps {
  current: number;
  previous: number;
  invertColors?: boolean; // true for metrics where down is good (e.g., error rate)
}

export function TrendIndicator({ current, previous, invertColors = false }: TrendIndicatorProps) {
  if (previous === 0) return <Minus size={14} className="text-[#64748B]" />;

  const change = ((current - previous) / previous) * 100;
  const isUp = change > 0;
  const isGood = invertColors ? !isUp : isUp;

  return (
    <span className={clsx('inline-flex items-center gap-0.5 text-xs font-medium', isGood ? 'text-[#22C55E]' : 'text-[#EF4444]')}>
      {isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
      {Math.abs(change).toFixed(1)}%
    </span>
  );
}
