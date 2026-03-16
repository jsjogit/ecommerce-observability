'use client';

import { usePathname } from 'next/navigation';
import { RoleSwitcher } from './RoleSwitcher';
import { TimeRangeSelector } from '../shared/TimeRangeSelector';

const BREADCRUMB_MAP: Record<string, string> = {
  '/dashboard': 'Executive Overview',
  '/dashboard/payments': 'Payment Gateway Monitor',
  '/dashboard/conversions': 'Conversion Funnel',
  '/dashboard/infrastructure': 'Infrastructure',
  '/dashboard/alerts': 'Alerts & Incidents',
  '/dashboard/debug': 'Debug Console',
};

export function Topbar() {
  const pathname = usePathname();
  const title = BREADCRUMB_MAP[pathname] ?? 'Dashboard';

  return (
    <header className="h-14 border-b border-[#2A2E3D] bg-[#0F1117] flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <h1 className="text-sm font-semibold text-[#F1F5F9]">{title}</h1>
      </div>
      <div className="flex items-center gap-3">
        <TimeRangeSelector />
        <RoleSwitcher />
      </div>
    </header>
  );
}
