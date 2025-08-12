"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { CountryDetail } from "@/types";
import { apiService } from "@/services/api";
import { formatPopulation, getCurrentTimeInTimezone } from "@/utils/timezone";
import {
  ArrowLeft,
  Clock,
  Languages,
} from "lucide-react";

const CountryDetailPage: React.FC = () => {
  const params = useParams();
  const router = useRouter();
  const code = params?.code as string;

  const [country, setCountry] = useState<CountryDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentTimes, setCurrentTimes] = useState<{ [tz: string]: string }>(
    {}
  );

  useEffect(() => {
    if (!code) return;

    const fetchCountry = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await apiService.getCountryByCode(code);
        setCountry(data);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to load country");
      } finally {
        setLoading(false);
      }
    };

    fetchCountry();
  }, [code]);

  useEffect(() => {
    if (!country?.timezones) return;

    const updateTimes = () => {
      const times: { [key: string]: string } = {};
      country.timezones.forEach((tz) => {
        times[tz] = getCurrentTimeInTimezone(tz);
      });
      setCurrentTimes(times);
    };

    updateTimes();
    const interval = setInterval(updateTimes, 60000);
    return () => clearInterval(interval);
  }, [country?.timezones]);

  if (loading) {
    return (
      <p className="text-center mt-20 text-white">Loading country details...</p>
    );
  }

  if (error) {
    return (
      <div className="p-4 max-w-xl mx-auto text-center text-red-400">
        <p>{error}</p>
        <button
          onClick={() => router.back()}
          className="mt-4 underline text-blue-300"
        >
          Go Back
        </button>
      </div>
    );
  }

  if (!country) {
    return (
      <p className="text-center mt-20 text-yellow-300">
        Country not found.
        <button
          onClick={() => router.back()}
          className="block mt-2 underline text-blue-300"
        >
          Go Back
        </button>
      </p>
    );
  }

  return (
    <main className="max-w-3xl mx-auto p-6 bg-white/90 rounded-md mt-8 shadow-md">
      <button
        onClick={() => router.back()}
        className="mb-6 text-blue-600 hover:underline flex items-center gap-2"
      >
        <ArrowLeft size={18} /> Back
      </button>

      <h1 className="text-3xl font-bold mb-4">{country.name}</h1>

      {/* Flag */}
      <div className="mx-auto mb-6 w-64 h-40 rounded overflow-hidden border border-gray-300 relative">
        <Image
          src={country.flagUrl}
          alt={`Flag of ${country.name}`}
          className="object-contain"
          priority
          width={250}
          height={120}
        />
      </div>

      {/* Basic Info */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Basic Information</h2>
        <ul className="space-y-1 text-gray-700">
          <li>
            <strong>Capital:</strong> {country.capital || "N/A"}
          </li>
          <li>
            <strong>Region:</strong> {country.region}
          </li>
          <li>
            <strong>Subregion:</strong> {country.subregion || "N/A"}
          </li>
          <li>
            <strong>Population:</strong> {formatPopulation(country.population)}
          </li>
          <li>
            <strong>Currency:</strong> {country.currency || "N/A"}
          </li>
        </ul>
      </section>

      {/* Languages */}
      {country.languages && country.languages.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
            <Languages size={20} /> Languages
          </h2>
          <ul className="list-disc list-inside text-gray-700">
            {country.languages.map((lang, idx) => (
              <li key={idx}>{lang}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Timezones */}
      {country.timezones && country.timezones.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
            <Clock size={20} /> Current Times
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            {country.timezones.map((tz, idx) => (
              <li key={idx}>
                <strong>{tz}:</strong> {currentTimes[tz] || "Loading..."}
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
};

export default CountryDetailPage;
