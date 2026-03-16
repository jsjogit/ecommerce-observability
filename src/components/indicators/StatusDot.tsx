import { Status } from '@/types';
import { statusColor } from '@/lib/severity';
import clsx from 'clsx';

export function StatusDot({ status, size = 'md' }: { status: Status; size?: 'sm' | 'md' }) {
  const color = statusColor(status);
  return (
    <span className="relative inline-flex">
      <span
        className={clsx('rounded-full', size === 'sm' ? 'w-2 h-2' : 'w-2.5 h-2.5')}
        style={{ backgroundColor: color }}
      />
      {status === 'down' && (
        <span
          className="absolute inset-0 rounded-full animate-ping opacity-50"
          style={{ backgroundColor: color }}
        />
      )}
    </span>
  );
}
