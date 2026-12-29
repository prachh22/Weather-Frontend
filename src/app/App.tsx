import { WeatherBackground } from '@/components/layout/WeatherBackground';
import { AttributionFooter } from '@/components/layout/AttributionFooter';
import { CurrentConditionsRegion } from '@/components/layout/CurrentConditionsRegion';
import { DailyForecastRegion } from '@/components/layout/DailyForecastRegion';
import { EmptyState } from '@/components/layout/EmptyState';
import { Header } from '@/components/layout/Header';
import { HourlyForecastRegion } from '@/components/layout/HourlyForecastRegion';
import { SearchRegion } from '@/components/layout/SearchRegion';
import { useAppSelector } from '@/hooks/redux';

export function App() {
  const activeLocation = useAppSelector((s) => s.location.activeLocation);
  const weatherStatus = useAppSelector((s) => s.weather.status);
  const hasData = useAppSelector(
    (s) => s.weather.current !== null || s.weather.daily.length > 0,
  );

  const showEmptyState = !activeLocation && weatherStatus === 'idle' && !hasData;

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Fixed animated background */}
      <WeatherBackground />

      {/* Scrollable content layer */}
      <div
        id="main-content"
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '16px 16px 48px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}
      >
        <Header />
        <SearchRegion />

        {showEmptyState && <EmptyState />}

        {!showEmptyState && (
          <>
            <CurrentConditionsRegion />
            <HourlyForecastRegion />
            <DailyForecastRegion />
          </>
        )}

        <AttributionFooter />
      </div>
    </>
  );
}
