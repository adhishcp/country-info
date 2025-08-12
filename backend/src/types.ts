// backend/src/types.ts
export interface CountrySummaryDto {
  code: string;
  name: string;
  population: number;
  region: string;
  flagUrl: string;
  currency: string | null;
}

export interface CountryDetailDto extends CountrySummaryDto {
  subregion?: string | null;
  capital?: string | null;
  languages?: string[];
  timezones?: string[];
  latlng?: number[];
}
