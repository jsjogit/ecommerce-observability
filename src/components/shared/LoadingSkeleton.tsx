import clsx from 'clsx';

export function LoadingSkeleton({ className }: { className?: string }) {
  return (
    <div className={clsx('animate-pulse bg-[#2A2E3D] rounded', className)} />
  );
}

export function CardSkeleton() {
  return (
    <div className="bg-[#1E2130] rounded-lg border border-[#2A2E3D] p-4 space-y-3">
      <LoadingSkeleton className="h-4 w-24" />
      <LoadingSkeleton className="h-8 w-32" />
      <LoadingSkeleton className="h-10 w-full" />
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: rows }, (_, i) => (
        <LoadingSkeleton key={i} className="h-10 w-full" />
      ))}
    </div>
  );
}
