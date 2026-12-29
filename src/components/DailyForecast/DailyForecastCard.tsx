import { useAppSelector } from '@/hooks/redux';
import { DailyForecast } from '@/types';
import { getWeatherMapping } from '@/utils/wmoMapping';

interface Props {
  item: DailyForecast;
  isFirst: boolean;
  isLast: boolean;
}

function todayDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

function formatDayLabel(dateStr: string): string {
  const today = todayDateString();
  if (dateStr === today) return 'Today';
  const d = new Date(`${dateStr}T12:00:00`);
  return d.toLocaleDateString('en-US', { weekday: 'short' });
}

export function DailyForecastCard({ item, isFirst, isLast }: Props) {
  const temperatureUnit = useAppSelector((s) => s.units.temperatureUnit);
  const isToday = item.date === todayDateString();
  const dayLabel = formatDayLabel(item.date);
  const { icon, altText } = getWeatherMapping(item.weatherCode, true);
  const unitLabel = temperatureUnit === 'celsius' ? '°C' : '°F';

  const tempMax = item.tempMax != null ? `${Math.round(item.tempMax)}${unitLabel}` : '—';
  const tempMin = item.tempMin != null ? `${Math.round(item.tempMin)}${unitLabel}` : '—';

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '11px 0',
        borderBottom: isLast ? 'none' : '1px solid rgba(255,255,255,0.08)',
        fontWeight: isFirst && isToday ? 700 : undefined,
      }}
      aria-label={`${dayLabel}: ${item.weatherLabel}, high ${tempMax}, low ${tempMin}`}
    >
      <div style={{ width: '72px', fontWeight: 700, fontSize: '14px' }}>
        {dayLabel}
      </div>
      <div style={{ fontSize: '22px', flex: '0 0 36px', textAlign: 'center' }}>
        <span role="img" aria-label={altText}>{icon}</span>
      </div>
      <div style={{ flex: 1, fontSize: '12px', color: 'rgba(255,255,255,0.7)', padding: '0 8px' }}>
        {item.weatherLabel}
      </div>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <span style={{ fontWeight: 700, fontSize: '14px' }}>{tempMax}</span>
        <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>{tempMin}</span>
      </div>
    </div>
  );
}
