'use client';

import { useTimeRange } from '@/context/TimeRangeContext';
import { TIME_RANGE_OPTIONS } from '@/lib/constants';
import { TimeRange } from '@/types';
import clsx from 'clsx';

export function TimeRangeSelector() {
  const { timeRange, setTimeRange } = useTimeRange();

  return (
    <div className="flex items-center bg-[#1A1D27] rounded-lg p-0.5 border border-[#2A2E3D]">
      {TIME_RANGE_OPTIONS.map((opt) => (
        <button
          key={opt.value}
          onClick={() => setTimeRange(opt.value as TimeRange)}
          className={clsx(
            'px-2.5 py-1 text-xs font-medium rounded-md transition-colors',
            timeRange === opt.value
              ? 'bg-[#3B82F6] text-white'
              : 'text-[#94A3B8] hover:text-[#F1F5F9]'
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
