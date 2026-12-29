import { useEffect, useRef } from 'react';
import { Alert, Box, Button, Group, Loader, Paper, SimpleGrid, Stack, Text, Title } from '@mantine/core';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { clearWeather, fetchForecast } from '@/store/weatherSlice';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { getWeatherMapping } from '@/utils/wmoMapping';

function fmt(value: number | null, decimals = 0): string {
  return value !== null ? value.toFixed(decimals) : '—';
}

function MetricCard({
  label,
  value,
  unavailable = false,
}: {
  label: string;
  value: string;
  unavailable?: boolean;
}) {
  return (
    <Stack gap={2}>
      <Text size="xs" c="dimmed" fw={600} tt="uppercase">
        {label}
      </Text>
      {unavailable ? (
        <Text fw={500} size="sm" c="dimmed">
          <span aria-label={`${label}: data unavailable`}>—</span>
        </Text>
      ) : (
        <Text fw={500} size="sm">
          {value}
        </Text>
      )}
    </Stack>
  );
}

export function CurrentConditionsRegion() {
  const dispatch = useAppDispatch();
  const activeLocation = useAppSelector((state) => state.location.activeLocation);
  const { status, error, current, lastFetchParams, isStale, cachedAt } = useAppSelector((state) => state.weather);
  const { temperatureUnit, windSpeedUnit } = useAppSelector((state) => state.units);

  const prevLocationIdRef = useRef<number | null>(null);

  useEffect(() => {
    const currentId = activeLocation?.id ?? null;
    const locationChanged = currentId !== prevLocationIdRef.current;
    prevLocationIdRef.current = currentId;

    if (!activeLocation) {
      if (locationChanged) dispatch(clearWeather());
      return;
    }
    if (locationChanged) {
      dispatch(clearWeather());
    }
    dispatch(
      fetchForecast({
        latitude: activeLocation.latitude,
        longitude: activeLocation.longitude,
        timezone: activeLocation.timezone,
        temperatureUnit,
        windSpeedUnit,
      })
    );
  }, [activeLocation, dispatch, temperatureUnit, windSpeedUnit]);

  if (!activeLocation && status === 'idle') {
    return null;
  }

  function handleRetry() {
    if (lastFetchParams) {
      dispatch(fetchForecast(lastFetchParams));
    }
  }

  const tempLabel = temperatureUnit === 'celsius' ? '°C' : '°F';
  const windLabel = windSpeedUnit === 'kmh' ? 'km/h' : 'mph';
  const wmo = current ? getWeatherMapping(current.weatherCode, current.isDay) : null;

  return (
    <Box component="section" aria-label="Current weather conditions" aria-live="polite">
      <Title order={2} size="h4" mb="sm">
        Current Conditions
      </Title>

      {status === 'loading' && (
        <Box ta="center" py="sm">
          <Loader size="sm" aria-label="Loading current conditions…" />
        </Box>
      )}

      {status === 'error' && error && (
        <ErrorMessage message={error} onRetry={handleRetry} />
      )}

      {status === 'idle' && current && isStale && cachedAt != null && (
        <Alert
          role="status"
          aria-live="polite"
          color="yellow"
          mb="sm"
          icon="⚠️"
        >
          <Group justify="space-between" align="center" wrap="wrap" gap="xs">
            <Text size="sm">
              Showing saved data from{' '}
              {new Date(cachedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })},
              it may be out of date.
            </Text>
            {lastFetchParams && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleRetry}
                aria-label="Retry loading fresh weather data"
                style={{
                  flexShrink: 0,
                  minHeight: 44,
                  color: '#92400e',
                  borderColor: '#92400e',
                }}
              >
                Retry
              </Button>
            )}
          </Group>
        </Alert>
      )}

      {status === 'idle' && current && wmo && (
        <Paper withBorder p="lg" radius="md">
          <Stack gap="md">
            <Group gap="sm" align="center">
              <Text size="3rem" role="img" aria-label={wmo.altText} lh={1}>
                {wmo.icon}
              </Text>
              <Stack gap={2}>
                <Text fw={700} size="lg">
                  {activeLocation?.displayName}
                </Text>
                <Text c="dimmed" size="sm">
                  {wmo.label}
                </Text>
              </Stack>
            </Group>

            <SimpleGrid cols={{ base: 2, sm: 3 }} spacing="sm">
              <MetricCard
                label="Temperature"
                value={`${fmt(current.temperature)} ${tempLabel}`}
                unavailable={current.temperature == null}
              />
              <MetricCard
                label="Feels Like"
                value={`${fmt(current.apparentTemperature)} ${tempLabel}`}
                unavailable={current.apparentTemperature == null}
              />
              <MetricCard
                label="Humidity"
                value={`${fmt(current.humidity)} %`}
                unavailable={current.humidity == null}
              />
              <MetricCard
                label="Wind Speed"
                value={`${fmt(current.windSpeed, 1)} ${windLabel}`}
                unavailable={current.windSpeed == null}
              />
              <MetricCard
                label="Precipitation"
                value={`${fmt(current.precipitation, 1)} mm`}
                unavailable={current.precipitation == null}
              />
            </SimpleGrid>
          </Stack>
        </Paper>
      )}
    </Box>
  );
}
