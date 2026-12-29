import { apiFetch } from './api';
import { CurrentWeather, DailyForecast, HourlyForecast } from '@/types';

export interface FetchForecastParams {
  latitude: number;
  longitude: number;
  timezone: string;
  temperatureUnit: 'celsius' | 'fahrenheit';
  windSpeedUnit: 'kmh' | 'mph';
}

interface RawForecast {
  current: {
    temperature: number | null;
    apparent_temperature: number | null;
    humidity: number | null;
    wind_speed: number | null;
    precipitation: number | null;
    weather_code: number | null;
    is_day: boolean;
    timestamp: string | null;
  };
  daily: Array<{
    date: string;
    weather_code: number | null;
    weather_label: string;
    weather_icon: string;
    weather_alt_text: string;
    temp_max: number | null;
    temp_min: number | null;
    precipitation_sum: number | null;
  }>;
  hourly: Array<{
    time: string;
    temperature: number | null;
    weather_code: number | null;
    weather_label: string;
    weather_icon: string;
    weather_alt_text: string;
    precipitation_probability: number | null;
    precipitation: number | null;
    wind_speed: number | null;
    is_day: number | null;
  }>;
}

export interface ForecastPayload {
  current: CurrentWeather;
  daily: DailyForecast[];
  hourly: HourlyForecast[];
  isStale: boolean;
  cachedAt: number | null;
}

// ---------------------------------------------------------------------------
// Cache
// ---------------------------------------------------------------------------

export const CACHE_TTL_MS = 10 * 60 * 1000;

interface CacheEntry {
  payload: Omit<ForecastPayload, 'isStale' | 'cachedAt'>;
  cachedAt: number;
}

const cache = new Map<string, CacheEntry>();

function cacheKey(params: FetchForecastParams): string {
  return `${params.latitude}:${params.longitude}:${params.timezone}:${params.temperatureUnit}:${params.windSpeedUnit}`;
}

// ---------------------------------------------------------------------------
// Mapping
// ---------------------------------------------------------------------------

function mapForecast(raw: RawForecast): Omit<ForecastPayload, 'isStale' | 'cachedAt'> {
  const current: CurrentWeather = {
    temperature: raw.current.temperature,
    apparentTemperature: raw.current.apparent_temperature,
    humidity: raw.current.humidity,
    windSpeed: raw.current.wind_speed,
    precipitation: raw.current.precipitation,
    weatherCode: raw.current.weather_code,
    isDay: raw.current.is_day,
    timestamp: raw.current.timestamp,
  };

  const daily: DailyForecast[] = raw.daily.map((d) => ({
    date: d.date,
    weatherCode: d.weather_code,
    weatherLabel: d.weather_label,
    weatherIcon: d.weather_icon,
    weatherAltText: d.weather_alt_text,
    tempMax: d.temp_max,
    tempMin: d.temp_min,
    precipitationSum: d.precipitation_sum,
  }));

  const hourly: HourlyForecast[] = raw.hourly.map((h) => ({
    time: h.time,
    temperature: h.temperature,
    weatherCode: h.weather_code,
    weatherLabel: h.weather_label,
    weatherIcon: h.weather_icon,
    weatherAltText: h.weather_alt_text,
    precipitationProbability: h.precipitation_probability,
    precipitation: h.precipitation,
    windSpeed: h.wind_speed,
    isDay: Boolean(h.is_day),
  }));

  return { current, daily, hourly };
}

// ---------------------------------------------------------------------------
// Public fetch with caching
// ---------------------------------------------------------------------------

export async function fetchForecast(params: FetchForecastParams, signal?: AbortSignal): Promise<ForecastPayload> {
  const key = cacheKey(params);
  const entry = cache.get(key);
  const now = Date.now();

  // Fresh cache hit — return immediately without a network call
  if (entry && now - entry.cachedAt < CACHE_TTL_MS) {
    return { ...entry.payload, isStale: false, cachedAt: entry.cachedAt };
  }

  // Miss or expired — attempt the API
  try {
    const raw = await apiFetch<RawForecast>('/api/v1/weather/forecast', {
      latitude: params.latitude,
      longitude: params.longitude,
      timezone: params.timezone,
      temperature_unit: params.temperatureUnit,
      wind_speed_unit: params.windSpeedUnit,
      forecast_days: 7,
    }, signal);
    const payload = mapForecast(raw);
    const cachedAt = Date.now();
    cache.set(key, { payload, cachedAt });
    return { ...payload, isStale: false, cachedAt };
  } catch (err) {
    // Abort: propagate so the thunk's AbortError guard handles it
    if (err instanceof DOMException && err.name === 'AbortError') throw err;

    // Non-abort failure with an expired entry: return stale data
    if (entry) {
      return { ...entry.payload, isStale: true, cachedAt: entry.cachedAt };
    }

    // No cache at all: propagate so the thunk shows the existing error message
    throw err;
  }
}
