'use client';

import { useState, useCallback, useMemo } from 'react';
import { lodges } from '@/data/lodges';
import LodgeFilters, { type FilterState } from '@/components/LodgeFilters';
import LodgeCard from '@/components/LodgeCard';
import type { LodgeImageData } from '@/lib/supabase-images';

const budgetOrder: Record<string, number> = {
  Luxury: 3,
  'Mid-range': 2,
  Budget: 1,
};

export default function LodgesDirectory({ imageOverrides = {} }: { imageOverrides?: Record<string, LodgeImageData> }) {
  const [filters, setFilters] = useState<FilterState>({
    sector: 'All',
    budget: 'All',
    sort: 'Recommended',
  });

  const handleFilterChange = useCallback((newFilters: FilterState) => {
    setFilters(newFilters);
  }, []);

  const filtered = useMemo(() => {
    let result = [...lodges];

    if (filters.sector !== 'All') {
      result = result.filter((l) => l.sector === filters.sector);
    }

    if (filters.budget !== 'All') {
      result = result.filter((l) => l.budget === filters.budget);
    }

    switch (filters.sort) {
      case 'Recommended':
        result.sort((a, b) => {
          if (a.featured !== b.featured) return a.featured ? -1 : 1;
          return (budgetOrder[b.budget] ?? 0) - (budgetOrder[a.budget] ?? 0);
        });
        break;
      case 'Luxury First':
        result.sort((a, b) => (budgetOrder[b.budget] ?? 0) - (budgetOrder[a.budget] ?? 0));
        break;
      case 'Budget First':
        result.sort((a, b) => (budgetOrder[a.budget] ?? 0) - (budgetOrder[b.budget] ?? 0));
        break;
    }

    return result;
  }, [filters]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <LodgeFilters onFilterChange={handleFilterChange} />
      <div className="mt-8 mb-6 flex items-center justify-between">
        <p className="text-sm text-dark/50">
          Showing <span className="font-semibold text-dark/80">{filtered.length}</span> of{' '}
          <span className="font-semibold text-dark/80">{lodges.length}</span> lodges
        </p>
      </div>
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8">
          {filtered.map((lodge) => (
            <LodgeCard
              key={lodge.slug}
              lodge={lodge}
              overrideImage={imageOverrides[lodge.slug]?.image}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-dark/15 bg-white/50 px-6 py-20 text-center">
          <svg className="mb-4 h-12 w-12 text-dark/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <h3 className="font-serif text-lg font-semibold text-dark/70">No lodges match your filters</h3>
          <p className="mt-2 max-w-sm text-sm text-dark/50">
            Try adjusting your sector or budget selection to discover more accommodation options in Bwindi.
          </p>
        </div>
      )}
    </section>
  );
}
