'use client';

import { Alert } from '@/types';
import { AlertTriangle, X } from 'lucide-react';
import { useState } from 'react';

export function AlertBanner({ alerts }: { alerts: Alert[] }) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || alerts.length === 0) return null;

  return (
    <div className="bg-[#EF4444]/10 border border-[#EF4444]/30 rounded-lg px-4 py-2.5 flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <AlertTriangle size={16} className="text-[#EF4444]" />
        <span className="text-sm text-[#EF4444] font-medium">
          {alerts.length} critical alert{alerts.length > 1 ? 's' : ''} firing
        </span>
        <span className="text-xs text-[#EF4444]/70 ml-2">{alerts[0].title}</span>
      </div>
      <button onClick={() => setDismissed(true)} className="text-[#EF4444]/50 hover:text-[#EF4444]">
        <X size={14} />
      </button>
    </div>
  );
}
