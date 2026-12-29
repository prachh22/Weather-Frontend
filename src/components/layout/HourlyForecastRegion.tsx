import { Loader } from '@mantine/core';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { fetchForecast } from '@/store/weatherSlice';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { DaySelectorRegion } from '@/components/DaySelector/DaySelectorRegion';
import { getWeatherMapping } from '@/utils/wmoMapping';

function formatTime(isoTime: string | null | undefined): string {
  if (isoTime == null) return 'Time unavailable';
  const timePart = isoTime.split('T')[1] ?? isoTime;
  return timePart.slice(0, 5);
}

export function HourlyForecastRegion() {
  const dispatch = useAppDispatch();
  const activeLocation = useAppSelector((s) => s.location.activeLocation);
  const { status, error, hourly, daily, selectedDayIndex, lastFetchParams } = useAppSelector(
    (s) => s.weather,
  );
  const { temperatureUnit } = useAppSelector((s) => s.units);
  const tempLabel = temperatureUnit === 'celsius' ? '°C' : '°F';

  if (!activeLocation && status === 'idle') return null;

  function handleRetry() {
    if (lastFetchParams) dispatch(fetchForecast(lastFetchParams));
  }

  const selectedDate = daily[selectedDayIndex]?.date ?? null;
  const filteredHourly = selectedDate
    ? hourly.filter((h) => h.time != null && h.time.startsWith(selectedDate))
    : [];

  return (
    <section
      className="glass"
      aria-label="Hourly forecast"
      style={{ padding: '18px 20px' }}
    >
      <div className="sec-title">Hourly Forecast</div>

      <DaySelectorRegion />

      {status === 'loading' && (
        <div style={{ textAlign: 'center', padding: '12px 0' }}>
          <Loader size="sm" color="white" aria-label="Loading hourly forecast…" />
        </div>
      )}

      {status === 'error' && error && (
        <ErrorMessage message={error} onRetry={handleRetry} retryLabel="Retry hourly forecast" />
      )}

      {status === 'idle' && filteredHourly.length === 0 && (
        <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.92)', padding: '8px 0' }}>
          No hourly data available for the selected day.
        </div>
      )}

      {status === 'idle' && filteredHourly.length > 0 && (
        <div
          id="hourly-forecast-panel"
          role="list"
          aria-label="Hourly forecast items — scroll to view more"
          tabIndex={0}
          style={{
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
            paddingBottom: '4px',
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(255,255,255,0.2) transparent',
          }}
        >
          {filteredHourly.map((item, idx) => {
            const mapping = getWeatherMapping(item.weatherCode, item.isDay);
            const timeStr = formatTime(item.time);
            return (
              <div
                key={item.time ?? idx}
                role="listitem"
                style={{
                  flexShrink: 0,
                  textAlign: 'center',
                  padding: '11px 12px',
                  borderRadius: '14px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  minWidth: '80px',
                }}
              >
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.92)', marginBottom: '5px' }}>
                  {timeStr}
                </div>
                <span
                  role="img"
                  aria-label={mapping.altText}
                  style={{ fontSize: '20px', display: 'block', marginBottom: '4px' }}
                >
                  {mapping.icon}
                </span>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.92)', marginBottom: '4px' }}>
                  {mapping.label}
                </div>
                <div style={{ fontSize: '14px', fontWeight: 700, marginBottom: '3px' }}>
                  {item.temperature != null
                    ? `${Math.round(item.temperature)}${tempLabel}`
                    : '—'}
                </div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.92)' }}>
                  {item.precipitation != null ? `${item.precipitation.toFixed(1)} mm` : '—'}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
