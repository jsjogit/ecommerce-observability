'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRole } from '@/context/RoleContext';
import { LayoutDashboard, CreditCard, TrendingUp, Server, Bell, Terminal, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard, roles: ['pm', 'engineer'] },
  { href: '/dashboard/payments', label: 'Payments', icon: CreditCard, roles: ['pm', 'engineer'] },
  { href: '/dashboard/conversions', label: 'Conversions', icon: TrendingUp, roles: ['pm', 'engineer'] },
  { href: '/dashboard/infrastructure', label: 'Infrastructure', icon: Server, roles: ['pm', 'engineer'] },
  { href: '/dashboard/alerts', label: 'Alerts', icon: Bell, roles: ['pm', 'engineer'] },
  { href: '/dashboard/debug', label: 'Debug Console', icon: Terminal, roles: ['engineer'] },
] as const;

export function Sidebar() {
  const pathname = usePathname();
  const { role } = useRole();
  const [collapsed, setCollapsed] = useState(false);

  const filtered = NAV_ITEMS.filter((item) => (item.roles as readonly string[]).includes(role));

  return (
    <aside
      className={clsx(
        'h-screen sticky top-0 flex flex-col border-r border-[#2A2E3D] bg-[#1A1D27] transition-all duration-200',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      <div className="flex items-center justify-between px-4 h-14 border-b border-[#2A2E3D]">
        {!collapsed && <span className="text-sm font-semibold text-[#F1F5F9]">Ecom Observability</span>}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded hover:bg-[#2A2E3D] text-[#94A3B8]"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <nav className="flex-1 py-2 space-y-0.5 px-2">
        {filtered.map((item) => {
          const active = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors',
                active
                  ? 'bg-[#3B82F6]/10 text-[#3B82F6]'
                  : 'text-[#94A3B8] hover:bg-[#2A2E3D] hover:text-[#F1F5F9]'
              )}
            >
              <item.icon size={18} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 py-3 border-t border-[#2A2E3D] text-xs text-[#64748B]">
        {!collapsed && <span>Role: {role.toUpperCase()}</span>}
      </div>
    </aside>
  );
}
