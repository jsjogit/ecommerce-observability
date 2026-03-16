'use client';

import { useRole } from '@/context/RoleContext';
import { Role } from '@/types';
import clsx from 'clsx';

export function RoleSwitcher() {
  const { role, setRole } = useRole();

  return (
    <div className="flex items-center bg-[#1A1D27] rounded-lg p-0.5 border border-[#2A2E3D]">
      {(['pm', 'engineer'] as Role[]).map((r) => (
        <button
          key={r}
          onClick={() => setRole(r)}
          className={clsx(
            'px-3 py-1 text-xs font-medium rounded-md transition-colors',
            role === r
              ? 'bg-[#3B82F6] text-white'
              : 'text-[#94A3B8] hover:text-[#F1F5F9]'
          )}
        >
          {r === 'pm' ? 'Product Manager' : 'Engineer'}
        </button>
      ))}
    </div>
  );
}
