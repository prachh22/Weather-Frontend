import { apiFetch } from './api';
import { Location } from '@/types';

interface RawLocationResult {
  id: number;
  name: string;
  display_name: string;
  region: string | null;
  country: string | null;
  latitude: number;
  longitude: number;
  timezone: string | null;
}

interface GeocodingResponse {
  results: RawLocationResult[];
}

function mapToLocation(raw: RawLocationResult): Location {
  return {
    id: raw.id,
    name: raw.name,
    displayName: raw.display_name,
    region: raw.region ?? '',
    country: raw.country ?? '',
    latitude: raw.latitude,
    longitude: raw.longitude,
    timezone: raw.timezone ?? 'auto',
  };
}

export async function searchLocations(name: string, count = 5, signal?: AbortSignal): Promise<Location[]> {
  const data = await apiFetch<GeocodingResponse>('/api/v1/geocoding/search', { name, count }, signal);
  return data.results.map(mapToLocation);
}
