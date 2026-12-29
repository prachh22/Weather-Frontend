import { Box, Loader, Paper, Text, Title } from '@mantine/core';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { fetchForecast } from '@/store/weatherSlice';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { getWeatherMapping } from '@/utils/wmoMapping';

function formatTime(isoTime: string | null): string {
  if (isoTime == null) return 'Time unavailable';
  const timePart = isoTime.split('T')[1] ?? isoTime;
  return timePart.slice(0, 5);
}

function formatTemperature(value: number | null, unit: string): string {
  if (value == null) return '—';
  const symbol = unit === 'fahrenheit' ? '°F' : '°C';
  return `${Math.round(value)}${symbol}`;
}

export function HourlyForecastRegion() {
  const dispatch = useAppDispatch();
  const activeLocation = useAppSelector((state) => state.location.activeLocation);
  const { status, error, hourly, daily, selectedDayIndex, lastFetchParams } = useAppSelector(
    (state) => state.weather
  );
  const { temperatureUnit } = useAppSelector((state) => state.units);

  if (!activeLocation && status === 'idle') {
    return null;
  }

  function handleRetry() {
    if (lastFetchParams) {
      dispatch(fetchForecast(lastFetchParams));
    }
  }

  const selectedDate = daily[selectedDayIndex]?.date ?? null;
  const filteredHourly = selectedDate
    ? hourly.filter((h) => h.time != null && h.time.startsWith(selectedDate))
    : [];

  return (
    <Box component="section" id="hourly-forecast-panel" role="tabpanel" aria-label="Hourly forecast" aria-live="polite">
      <Title order={2} size="h4" mb="sm">
        Hourly Forecast
      </Title>

      {status === 'loading' && (
        <Box ta="center" py="sm">
          <Loader size="sm" aria-label="Loading hourly forecast…" />
        </Box>
      )}

      {status === 'error' && error && (
        <ErrorMessage message={error} onRetry={handleRetry} />
      )}

      {status === 'idle' && (
        <Paper
          withBorder
          radius="md"
          tabIndex={0}
          aria-label="Hourly forecast items — scroll to view more"
          style={{ overflowX: 'auto' }}
        >
          {filteredHourly.length === 0 ? (
            <Box p="lg">
              <Text c="dimmed" size="sm">
                No hourly data available for the selected day.
              </Text>
            </Box>
          ) : (
            <Box
              component="ul"
              role="list"
              aria-label="Hourly forecast items"
              style={{
                display: 'flex',
                flexDirection: 'row',
                listStyle: 'none',
                margin: 0,
                padding: 0,
                minWidth: 'max-content',
              }}
            >
              {filteredHourly.map((item, idx) => {
                const mapping = getWeatherMapping(item.weatherCode, item.isDay);
                return (
                  <Box
                    component="li"
                    key={item.time ?? idx}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 4,
                      padding: '12px 16px',
                      minWidth: 72,
                    }}
                  >
                    <Text size="xs" c="dimmed" fw={500}>
                      {formatTime(item.time)}
                    </Text>
                    <span
                      role="img"
                      aria-label={mapping.altText}
                      style={{ fontSize: '1.5rem', lineHeight: 1 }}
                    >
                      {mapping.icon}
                    </span>
                    <Text size="xs" c="dimmed" ta="center" style={{ maxWidth: 68 }}>
                      {mapping.label}
                    </Text>
                    <Text size="sm" fw={600}>
                      {item.temperature != null
                        ? formatTemperature(item.temperature, temperatureUnit)
                        : <span aria-label="temperature: data unavailable" style={{ color: 'var(--mantine-color-dimmed)' }}>—</span>}
                    </Text>
                    <Text size="xs" c="dimmed" aria-label={`Precipitation: ${item.precipitation != null ? `${item.precipitation} mm` : 'data unavailable'}`}>
                      {item.precipitation != null ? `${item.precipitation} mm` : '—'}
                    </Text>
                  </Box>
                );
              })}
            </Box>
          )}
        </Paper>
      )}
    </Box>
  );
}
