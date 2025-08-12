export interface CountrySummary {
  code: string;
  name: string;
  population: number;
  region: string;
  flagUrl: string;
  currency: string | null;
  timezones?: string[];
}

export interface CountryDetail extends CountrySummary {
  subregion: string | null;
  capital: string | null;
  languages: string[];
  timezones: string[];
  latlng: number[];
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface SearchFilters {
  name?: string;
  capital?: string;
  region?: string;
  timezone?: string;
}

export interface PaginationState {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
}