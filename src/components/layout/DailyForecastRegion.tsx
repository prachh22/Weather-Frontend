import { Loader } from '@mantine/core';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { fetchForecast } from '@/store/weatherSlice';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { DailyForecastList } from '@/components/DailyForecast/DailyForecastList';

export function DailyForecastRegion() {
  const dispatch = useAppDispatch();
  const activeLocation = useAppSelector((s) => s.location.activeLocation);
  const { status, error, lastFetchParams } = useAppSelector((s) => s.weather);

  if (!activeLocation && status === 'idle') return null;

  function handleRetry() {
    if (lastFetchParams) dispatch(fetchForecast(lastFetchParams));
  }

  return (
    <section
      className="glass"
      aria-label="Seven-day daily forecast"
      aria-live="polite"
      style={{ padding: '18px 20px' }}
    >
      <div className="sec-title">7-Day Forecast</div>

      {status === 'loading' && (
        <div style={{ textAlign: 'center', padding: '12px 0' }}>
          <Loader size="sm" color="white" aria-label="Loading forecast…" />
        </div>
      )}

      {status === 'error' && error && (
        <ErrorMessage message={error} onRetry={handleRetry} retryLabel="Retry forecast" />
      )}

      {status === 'idle' && <DailyForecastList />}
    </section>
  );
}
