'use client';

import { Search } from 'lucide-react';

interface FilterBarProps {
  filters: { label: string; value: string; options: { label: string; value: string }[] }[];
  values: Record<string, string>;
  onFilterChange: (key: string, value: string) => void;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
}

export function FilterBar({ filters, values, onFilterChange, searchValue, onSearchChange, searchPlaceholder = 'Search...' }: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {onSearchChange && (
        <div className="relative">
          <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
          <input
            type="text"
            value={searchValue ?? ''}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="pl-8 pr-3 py-1.5 text-xs bg-[#1A1D27] border border-[#2A2E3D] rounded-md text-[#F1F5F9] placeholder-[#64748B] focus:outline-none focus:border-[#3B82F6] w-52"
          />
        </div>
      )}
      {filters.map((filter) => (
        <select
          key={filter.value}
          value={values[filter.value] ?? ''}
          onChange={(e) => onFilterChange(filter.value, e.target.value)}
          className="px-2.5 py-1.5 text-xs bg-[#1A1D27] border border-[#2A2E3D] rounded-md text-[#F1F5F9] focus:outline-none focus:border-[#3B82F6]"
        >
          <option value="">{filter.label}</option>
          {filter.options.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      ))}
    </div>
  );
}
