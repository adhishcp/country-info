import { CountrySummary, CountryDetail, ApiResponse, SearchFilters } from '@/types';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

class ApiService {
  private async request<T>(endpoint: string): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
        },
        next: { revalidate: 3600 }, // Cache for 1 hour
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw new Error(error instanceof Error ? error.message : 'Unknown error occurred');
    }
  }

  async getAllCountries(): Promise<CountrySummary[]> {
    const response = await this.request<CountrySummary[]>('/countries');
    return response.data;
  }

  async getCountryByCode(code: string): Promise<CountryDetail> {
    const response = await this.request<CountryDetail>(`/countries/${code}`);
    return response.data;
  }

  async getCountriesByRegion(region: string): Promise<CountrySummary[]> {
    const response = await this.request<CountrySummary[]>(`/countries/region/${region}`);
    return response.data;
  }

  async searchCountries(filters: SearchFilters): Promise<CountrySummary[]> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    
    const queryString = params.toString();
    const endpoint = queryString ? `/countries/search?${queryString}` : '/countries';
    
    const response = await this.request<CountrySummary[]>(endpoint);
    return response.data;
  }
}

export const apiService = new ApiService();