import { Box, Loader, Paper, Title } from '@mantine/core';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { fetchForecast } from '@/store/weatherSlice';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { DailyForecastList } from '@/components/DailyForecast/DailyForecastList';

export function DailyForecastRegion() {
  const dispatch = useAppDispatch();
  const activeLocation = useAppSelector((state) => state.location.activeLocation);
  const { status, error, lastFetchParams } = useAppSelector((state) => state.weather);

  if (!activeLocation && status === 'idle') {
    return null;
  }

  function handleRetry() {
    if (lastFetchParams) {
      dispatch(fetchForecast(lastFetchParams));
    }
  }

  return (
    <Box component="section" aria-label="Seven-day daily forecast" aria-live="polite">
      <Title order={2} size="h4" mb="sm">
        7-Day Forecast
      </Title>

      {status === 'loading' && (
        <Box ta="center" py="sm">
          <Loader size="sm" aria-label="Loading forecast…" />
        </Box>
      )}

      {status === 'error' && error && (
        <ErrorMessage message={error} onRetry={handleRetry} />
      )}

      {status === 'idle' && (
        <Paper withBorder p="lg" radius="md">
          <DailyForecastList />
        </Paper>
      )}
    </Box>
  );
}
