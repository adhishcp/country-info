"use client";

import React, { useState, useEffect } from "react";
import CountryCard from "@/components/CountryCard";
import SearchFilter from "@/components/SearchFilter";
import { CountrySummary, SearchFilters } from "@/types";
import { apiService } from "@/services/api";

export default function HomePage() {
  const [countries, setCountries] = useState<CountrySummary[]>([]);
  const [displayed, setDisplayed] = useState<CountrySummary[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [filters, setFilters] = useState<SearchFilters>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadCountries = async (appliedFilters: SearchFilters = {}) => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.searchCountries(appliedFilters);
      setCountries(data || []);
      setDisplayed((data || []).slice(0, 20));
      setHasMore((data || []).length > 20);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load countries");
      setCountries([]);
      setDisplayed([]);
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  };

  const fetchMore = () => {
    if (displayed.length >= countries.length) {
      setHasMore(false);
      return;
    }
    const nextBatch = countries.slice(displayed.length, displayed.length + 20);
    setDisplayed((prev) => [...prev, ...nextBatch]);
    if (displayed.length + nextBatch.length >= countries.length) {
      setHasMore(false);
    }
  };

  const handleFilterChange = (newFilters: SearchFilters) => {
    setFilters(newFilters);
    loadCountries(newFilters);
  };

  useEffect(() => {
    loadCountries();
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-4xl font-extrabold text-center mb-10 tracking-tight text-gray-900">
        🌍 Explore Countries Around the World
      </h1>

      <SearchFilter onFilterChange={handleFilterChange} loading={loading} />

      {error && (
        <p className="text-center text-red-600 mb-6 font-semibold">{error}</p>
      )}

      {!loading && displayed.length === 0 && !error && (
        <p className="text-center mt-10 text-gray-600 text-lg">
          No countries found.
        </p>
      )}

      <div className="grid md:grid-cols-3 gap-8 mt-6 border border-red-500">
        {displayed.map((country) => (
          <div key={country.code} className="border border-blue-500 p-4">
            <CountryCard {...country} flag={country.flagUrl} />
          </div>
        ))}
      </div>

      {loading && displayed.length > 0 && (
        <p className="text-center mt-6 text-gray-500">
          Loading more countries...
        </p>
      )}

      {hasMore && !loading && (
        <div className="flex justify-center mt-10">
          <button
            onClick={fetchMore}
            className="px-7 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold shadow-md transition"
            aria-label="Load more countries"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
