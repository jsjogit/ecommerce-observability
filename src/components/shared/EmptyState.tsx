import { Inbox } from 'lucide-react';

export function EmptyState({ message = 'No data available' }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-[#64748B]">
      <Inbox size={40} className="mb-3" />
      <p className="text-sm">{message}</p>
    </div>
  );
}
