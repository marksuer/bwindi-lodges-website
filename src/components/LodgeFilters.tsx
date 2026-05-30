'use client';

import { useState, useRef, useEffect } from 'react';

const sectors = ['All', 'Buhoma', 'Rushaga', 'Nkuringo', 'Ruhija'] as const;
const budgets = ['All', 'Budget', 'Mid-range', 'Luxury'] as const;
const sorts = ['Recommended', 'Luxury First', 'Budget First'] as const;

export type SectorFilter = (typeof sectors)[number];
export type BudgetFilter = (typeof budgets)[number];
export type SortOption = (typeof sorts)[number];

export interface FilterState {
  sector: SectorFilter;
  budget: BudgetFilter;
  sort: SortOption;
}

interface LodgeFiltersProps {
  onFilterChange: (filters: FilterState) => void;
}

export default function LodgeFilters({ onFilterChange }: LodgeFiltersProps) {
  const [sector, setSector] = useState<SectorFilter>('All');
  const [budget, setBudget] = useState<BudgetFilter>('All');
  const [sort, setSort] = useState<SortOption>('Recommended');
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  // Close sort dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Notify parent on any change
  useEffect(() => {
    onFilterChange({ sector, budget, sort });
  }, [sector, budget, sort, onFilterChange]);

  const pillBase =
    'inline-flex items-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer select-none border';

  const pillActive = 'bg-forest text-cream border-forest shadow-sm';
  const pillInactive =
    'bg-white text-dark border-dark/15 hover:border-safari/40 hover:bg-cream/50';

  return (
    <div className="space-y-5">
      {/* Sector row */}
      <div className="flex items-center gap-3">
        <span className="hidden text-xs font-semibold uppercase tracking-wider text-dark/50 sm:block">
          Sector
        </span>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {sectors.map((s) => (
            <button
              key={s}
              onClick={() => setSector(s)}
              className={`${pillBase} ${sector === s ? pillActive : pillInactive}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Budget + Sort row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="hidden text-xs font-semibold uppercase tracking-wider text-dark/50 sm:block">
            Budget
          </span>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {budgets.map((b) => (
              <button
                key={b}
                onClick={() => setBudget(b)}
                className={`${pillBase} ${budget === b ? pillActive : pillInactive}`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        {/* Sort dropdown */}
        <div className="relative" ref={sortRef}>
          <button
            onClick={() => setSortOpen(!sortOpen)}
            className="inline-flex items-center gap-2 rounded-full border border-dark/15 bg-white px-4 py-2 text-sm font-medium text-dark transition-all duration-200 hover:border-safari/40 hover:bg-cream/50"
          >
            <svg
              className="h-4 w-4 text-dark/40"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 7h6M3 12h10M3 17h14"
              />
            </svg>
            {sort}
            <svg
              className={`h-3.5 w-3.5 text-dark/40 transition-transform duration-200 ${
                sortOpen ? 'rotate-180' : ''
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {sortOpen && (
            <div className="absolute right-0 z-20 mt-2 w-44 rounded-xl border border-dark/10 bg-white py-1.5 shadow-lg">
              {sorts.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setSort(s);
                    setSortOpen(false);
                  }}
                  className={`block w-full px-4 py-2 text-left text-sm transition-colors duration-150 ${
                    sort === s
                      ? 'bg-cream font-medium text-forest'
                      : 'text-dark/70 hover:bg-cream/50'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
