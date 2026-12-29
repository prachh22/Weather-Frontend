export type UnitPreset = 'metric' | 'imperial';
export type TemperatureUnit = 'celsius' | 'fahrenheit';
export type WindSpeedUnit = 'kmh' | 'mph';

export interface Location {
  id: number;
  name: string;
  displayName: string;
  region: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface CurrentWeather {
  temperature: number | null;
  apparentTemperature: number | null;
  humidity: number | null;
  windSpeed: number | null;
  precipitation: number | null;
  weatherCode: number | null;
  isDay: boolean;
  timestamp: string | null;
}

export interface DailyForecast {
  date: string;
  weatherCode: number | null;
  weatherLabel: string;
  weatherIcon: string;
  weatherAltText: string;
  tempMax: number | null;
  tempMin: number | null;
  precipitationSum: number | null;
}

export interface HourlyForecast {
  time: string | null;
  temperature: number | null;
  weatherCode: number | null;
  weatherLabel: string;
  weatherIcon: string;
  weatherAltText: string;
  precipitationProbability: number | null;
  precipitation: number | null;
  windSpeed: number | null;
  isDay: boolean;
}

export interface UnitSettings {
  preset: UnitPreset | null;
  temperatureUnit: TemperatureUnit;
  windSpeedUnit: WindSpeedUnit;
}
