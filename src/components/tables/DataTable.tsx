'use client';

interface Column<T> {
  key: string;
  header: string;
  render: (item: T) => React.ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyFn: (item: T) => string;
  onRowClick?: (item: T) => void;
}

export function DataTable<T>({ columns, data, keyFn, onRowClick }: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-[#2A2E3D]">
            {columns.map((col) => (
              <th key={col.key} className={`text-left py-2 px-3 text-[#64748B] font-medium ${col.className ?? ''}`}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr
              key={keyFn(item)}
              onClick={() => onRowClick?.(item)}
              className="border-b border-[#2A2E3D]/50 hover:bg-[#2A2E3D]/30 cursor-pointer transition-colors"
            >
              {columns.map((col) => (
                <td key={col.key} className={`py-2 px-3 text-[#F1F5F9] ${col.className ?? ''}`}>
                  {col.render(item)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
