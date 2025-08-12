import NodeCache from "node-cache";
import { apiClient } from "../utils/apiClient";
import { ApiError } from "../utils/errorHandler";
import { CountrySummaryDto, CountryDetailDto } from "../types";

const cache = new NodeCache({ stdTTL: 3600 }); 

// ---- Data Mapping Helpers ----
const toSummaryDto = (raw: any): CountrySummaryDto => {
  const currency = raw.currencies
    ? (Object.values(raw.currencies)[0] as { name?: string })?.name || null
    : null;

  return {
    code: raw.cca2 || raw.cca3 || "N/A",
    name: raw.name?.common || "Unknown",
    population: raw.population || 0,
    region: raw.region || "Unknown",
    flagUrl: raw.flags?.png || raw.flags?.svg || "",
    currency
  };
};

const toDetailDto = (raw: any): CountryDetailDto => {
  const base = toSummaryDto(raw);
  const languages = raw.languages ? (Object.values(raw.languages) as string[]) : [];

  return {
    ...base,
    subregion: raw.subregion || null,
    capital: raw.capital ? raw.capital[0] : null,
    languages,
    timezones: raw.timezones || [],
    latlng: raw.latlng || []
  };
};

// ---- API Methods ----

// 1. Get all countries
export const getAllCountries = async (): Promise<CountrySummaryDto[]> => {
  const cacheKey = "allCountries";
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey) as CountrySummaryDto[];
  }

  try {
    const { data } = await apiClient.get(
      "/all?fields=name,cca2,cca3,flags,region,population,currencies"
    );

    if (!Array.isArray(data)) throw new ApiError(500, "Invalid data format");

    const processed = data.map(toSummaryDto);
    cache.set(cacheKey, processed);
    return processed;
  } catch (err) {
    throw new ApiError(500, "Failed to fetch countries", err);
  }
};

// 2. Get country by code
export const getCountryByCode = async (code: string): Promise<CountryDetailDto> => {
  if (!code || code.length > 3) {
    throw new ApiError(400, "Invalid country code");
  }

  const cacheKey = `country_${code}`;
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey) as CountryDetailDto;
  }

  try {
    const { data } = await apiClient.get(
      `/alpha/${code}?fields=name,cca2,cca3,flags,region,subregion,population,currencies,capital,languages,timezones,latlng`
    );

    const raw = Array.isArray(data) ? data[0] : data;
    if (!raw) throw new ApiError(404, `Country ${code} not found`);

    const processed = toDetailDto(raw);
    cache.set(cacheKey, processed);
    return processed;
  } catch (err) {
    throw new ApiError(500, "Failed to fetch country", err);
  }
};

// 3. Search countries (multi-filter)
export const searchCountries = async (filters: {
  name?: string;
  capital?: string;
  region?: string;
  timezone?: string;
}): Promise<CountrySummaryDto[]> => {
  const cacheKey = `filters_${JSON.stringify(filters)}`;
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey) as CountrySummaryDto[];
  }

  try {
    const { data } = await apiClient.get(
      "/all?fields=name,cca2,cca3,flags,region,population,currencies,capital,timezones"
    );

    if (!Array.isArray(data)) throw new ApiError(500, "Invalid data format");

    let results = data;

    if (filters.name) {
      results = results.filter((c: any) =>
        c.name?.common?.toLowerCase().includes(filters.name!.toLowerCase())
      );
    }
    if (filters.capital) {
      results = results.filter(
        (c: any) =>
          c.capital &&
          c.capital[0]?.toLowerCase().includes(filters.capital!.toLowerCase())
      );
    }
    if (filters.region) {
      results = results.filter(
        (c: any) => c.region?.toLowerCase() === filters.region!.toLowerCase()
      );
    }
    if (filters.timezone) {
      results = results.filter(
        (c: any) =>
          c.timezones &&
          c.timezones.some((tz: string) =>
            tz.toLowerCase().includes(filters.timezone!.toLowerCase())
          )
      );
    }

    const processed = results.map(toSummaryDto);
    cache.set(cacheKey, processed);
    return processed;
  } catch (err) {
    throw new ApiError(500, "Failed to search countries with filters", err);
  }
};

// 4. Get countries by region
export const getCountriesByRegion = async (region: string): Promise<CountrySummaryDto[]> => {
  const allowedRegions = ["africa", "americas", "asia", "europe", "oceania", "antarctic"];

  if (!allowedRegions.includes(region.toLowerCase())) {
    throw new ApiError(400, `Invalid region '${region}'. Allowed: ${allowedRegions.join(", ")}`);
  }

  const cacheKey = `region_${region.toLowerCase()}`;
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey) as CountrySummaryDto[];
  }

  try {
    const { data } = await apiClient.get(
      `/region/${region}?fields=name,cca2,cca3,flags,region,population,currencies`
    );

    if (!Array.isArray(data)) throw new ApiError(404, `No countries found for region ${region}`);

    const processed = data.map(toSummaryDto);
    cache.set(cacheKey, processed);
    return processed;
  } catch (err) {
    throw new ApiError(500, "Failed to fetch countries by region", err);
  }
};