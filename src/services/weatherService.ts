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
}

function mapForecast(raw: RawForecast): ForecastPayload {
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

export async function fetchForecast(params: FetchForecastParams, signal?: AbortSignal): Promise<ForecastPayload> {
  const raw = await apiFetch<RawForecast>('/api/v1/weather/forecast', {
    latitude: params.latitude,
    longitude: params.longitude,
    timezone: params.timezone,
    temperature_unit: params.temperatureUnit,
    wind_speed_unit: params.windSpeedUnit,
    forecast_days: 7,
  }, signal);
  return mapForecast(raw);
}
