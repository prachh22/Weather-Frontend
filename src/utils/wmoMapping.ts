export interface WmoMapping {
  label: string;
  icon: string;
  altText: string;
}

interface WmoEntry {
  label: string;
  dayIcon: string;
  nightIcon: string;
}

const UNAVAILABLE: WmoMapping = {
  label: 'No data',
  icon: '—',
  altText: 'Weather data unavailable',
};

const FALLBACK: WmoMapping = {
  label: 'Unknown conditions',
  icon: '❓',
  altText: 'Unknown weather conditions',
};

const WMO_TABLE: Record<number, WmoEntry> = Object.freeze({
  0:  { label: 'Clear sky',               dayIcon: '☀️',  nightIcon: '🌙'  },
  1:  { label: 'Mainly clear',            dayIcon: '🌤️', nightIcon: '🌙'  },
  2:  { label: 'Partly cloudy',           dayIcon: '⛅',  nightIcon: '🌙'  },
  3:  { label: 'Overcast',               dayIcon: '☁️',  nightIcon: '☁️'  },
  45: { label: 'Foggy',                  dayIcon: '🌫️', nightIcon: '🌫️' },
  48: { label: 'Rime fog',               dayIcon: '🌫️', nightIcon: '🌫️' },
  51: { label: 'Light drizzle',          dayIcon: '🌦️', nightIcon: '🌧️' },
  53: { label: 'Moderate drizzle',       dayIcon: '🌦️', nightIcon: '🌧️' },
  55: { label: 'Dense drizzle',          dayIcon: '🌧️', nightIcon: '🌧️' },
  56: { label: 'Light freezing drizzle', dayIcon: '🌨️', nightIcon: '🌨️' },
  57: { label: 'Heavy freezing drizzle', dayIcon: '🌨️', nightIcon: '🌨️' },
  61: { label: 'Slight rain',            dayIcon: '🌦️', nightIcon: '🌧️' },
  63: { label: 'Moderate rain',          dayIcon: '🌧️', nightIcon: '🌧️' },
  65: { label: 'Heavy rain',             dayIcon: '🌧️', nightIcon: '🌧️' },
  66: { label: 'Light freezing rain',    dayIcon: '🌨️', nightIcon: '🌨️' },
  67: { label: 'Heavy freezing rain',    dayIcon: '🌨️', nightIcon: '🌨️' },
  71: { label: 'Slight snowfall',        dayIcon: '🌨️', nightIcon: '🌨️' },
  73: { label: 'Moderate snowfall',      dayIcon: '🌨️', nightIcon: '🌨️' },
  75: { label: 'Heavy snowfall',         dayIcon: '🌨️', nightIcon: '🌨️' },
  77: { label: 'Snow grains',            dayIcon: '🌨️', nightIcon: '🌨️' },
  80: { label: 'Slight rain showers',    dayIcon: '🌦️', nightIcon: '🌧️' },
  81: { label: 'Moderate rain showers',  dayIcon: '🌦️', nightIcon: '🌧️' },
  82: { label: 'Violent rain showers',   dayIcon: '🌧️', nightIcon: '🌧️' },
  85: { label: 'Slight snow showers',    dayIcon: '🌨️', nightIcon: '🌨️' },
  86: { label: 'Heavy snow showers',     dayIcon: '🌨️', nightIcon: '🌨️' },
  95: { label: 'Thunderstorm',           dayIcon: '⛈️',  nightIcon: '⛈️'  },
  96: { label: 'Thunderstorm with hail', dayIcon: '⛈️',  nightIcon: '⛈️'  },
  99: { label: 'Thunderstorm with hail', dayIcon: '⛈️',  nightIcon: '⛈️'  },
});

export function getWeatherMapping(code: number | null | undefined, isDay: boolean): WmoMapping {
  if (code == null) return UNAVAILABLE;
  const entry = WMO_TABLE[code];
  if (!entry) return FALLBACK;
  const icon = isDay ? entry.dayIcon : entry.nightIcon;
  return { label: entry.label, icon, altText: entry.label };
}
