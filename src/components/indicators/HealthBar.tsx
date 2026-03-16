import clsx from 'clsx';

export function HealthBar({ value, max = 100, label }: { value: number; max?: number; label?: string }) {
  const pct = Math.min(100, (value / max) * 100);
  const color = pct > 90 ? '#EF4444' : pct > 75 ? '#EAB308' : '#22C55E';

  return (
    <div className="space-y-1">
      {label && (
        <div className="flex justify-between text-[10px] text-[#94A3B8]">
          <span>{label}</span>
          <span>{pct.toFixed(1)}%</span>
        </div>
      )}
      <div className="h-1.5 bg-[#2A2E3D] rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}
