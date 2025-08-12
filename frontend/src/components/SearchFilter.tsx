'use client';

import React, { useState, useEffect } from 'react';
import { SearchFilters } from '@/types';
import { cn } from '@/utils/timezone';

interface SearchFilterProps {
  onFilterChange: (filters: SearchFilters) => void;
  loading?: boolean;
}

const REGIONS = [
  { value: '', label: 'All Regions' },
  { value: 'africa', label: 'Africa' },
  { value: 'americas', label: 'Americas' },
  { value: 'asia', label: 'Asia' },
  { value: 'europe', label: 'Europe' },
  { value: 'oceania', label: 'Oceania' },
];

const COMMON_TIMEZONES = [
  { value: '', label: 'All Timezones' },
  { value: 'UTC', label: 'UTC' },
  { value: 'UTC+01:00', label: 'UTC+1 (Europe)' },
  { value: 'UTC+05:30', label: 'UTC+5:30 (India)' },
  { value: 'UTC-05:00', label: 'UTC-5 (US East)' },
  { value: 'UTC-08:00', label: 'UTC-8 (US West)' },
  { value: 'UTC+09:00', label: 'UTC+9 (Japan)' },
  { value: 'UTC+08:00', label: 'UTC+8 (China)' },
];

const SearchFilter: React.FC<SearchFilterProps> = ({ onFilterChange, loading }) => {
  const [filters, setFilters] = useState<SearchFilters>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState<'name' | 'capital'>('name');

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      const newFilters: SearchFilters = {
        ...filters,
        [searchType]: searchTerm || undefined,
      };
      
      if (searchType === 'name') {
        delete newFilters.capital;
      } else {
        delete newFilters.name;
      }
      
      setFilters(newFilters);
      onFilterChange(newFilters);
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [searchTerm, searchType]);

  const handleFilterChange = (key: keyof SearchFilters, value: string) => {
    const newFilters = {
      ...filters,
      [key]: value || undefined,
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    setFilters({});
    setSearchTerm('');
    setSearchType('name');
    onFilterChange({});
  };

  const hasActiveFilters = Object.values(filters).some(value => value) || searchTerm;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
      {/* Search Section */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row gap-0 max-w-2xl mx-auto rounded-lg overflow-hidden shadow-md">
          <select
            value={searchType}
            onChange={(e) => setSearchType(e.target.value as 'name' | 'capital')}
            disabled={loading}
            className={cn(
              "px-4 py-3 bg-blue-500 text-white font-medium cursor-pointer outline-none border-0",
              "disabled:bg-gray-400 disabled:cursor-not-allowed",
              "sm:rounded-none sm:rounded-l-lg"
            )}
          >
            <option value="name">Search by Name</option>
            <option value="capital">Search by Capital</option>
          </select>
          
          <input
            type="text"
            placeholder={`Search countries by ${searchType}...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            disabled={loading}
            className={cn(
              "flex-1 px-4 py-3 text-gray-700 outline-none border-0",
              "disabled:bg-gray-50 disabled:text-gray-400",
              "focus:ring-2 focus:ring-blue-500 focus:ring-inset"
            )}
          />
          
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              disabled={loading}
              className={cn(
                "px-4 py-3 bg-red-500 text-white font-bold transition-colors",
                "hover:bg-red-600 disabled:bg-gray-400 disabled:cursor-not-allowed",
                "sm:rounded-none sm:rounded-r-lg"
              )}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Filters Section */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
        <div className="flex flex-col gap-2 min-w-40">
          <label htmlFor="region-filter" className="text-sm font-semibold text-gray-700">
            Region:
          </label>
          <select
            id="region-filter"
            value={filters.region || ''}
            onChange={(e) => handleFilterChange('region', e.target.value)}
            disabled={loading}
            className={cn(
              "px-3 py-2 border-2 border-gray-200 rounded-md text-sm bg-white cursor-pointer",
              "focus:border-blue-500 focus:outline-none transition-colors",
              "disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed"
            )}
          >
            {REGIONS.map(region => (
              <option key={region.value} value={region.value}>
                {region.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2 min-w-48">
          <label htmlFor="timezone-filter" className="text-sm font-semibold text-gray-700">
            Timezone:
          </label>
          <select
            id="timezone-filter"
            value={filters.timezone || ''}
            onChange={(e) => handleFilterChange('timezone', e.target.value)}
            disabled={loading}
            className={cn(
              "px-3 py-2 border-2 border-gray-200 rounded-md text-sm bg-white cursor-pointer",
              "focus:border-blue-500 focus:outline-none transition-colors",
              "disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed"
            )}
          >
            {COMMON_TIMEZONES.map(tz => (
              <option key={tz.value} value={tz.value}>
                {tz.label}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            disabled={loading}
            className={cn(
              "px-5 py-2 bg-orange-500 text-white rounded-md font-medium transition-colors",
              "hover:bg-orange-600 disabled:bg-gray-400 disabled:cursor-not-allowed",
              "sm:mt-6"
            )}
          >
            Clear All Filters
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchFilter;