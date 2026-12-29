import { useEffect, useRef } from 'react';
import { Loader } from '@mantine/core';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { clearWeather, fetchForecast } from '@/store/weatherSlice';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { getWeatherMapping } from '@/utils/wmoMapping';

function fmt(value: number | null, decimals = 0): string {
  return value !== null ? value.toFixed(decimals) : '—';
}

function DetailCard({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div
      className="glass"
      style={{ padding: '14px 10px', textAlign: 'center', borderRadius: '16px' }}
    >
      <span style={{ fontSize: '20px', display: 'block', marginBottom: '5px' }} aria-hidden="true">
        {icon}
      </span>
      <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '3px' }}>
        {label}
      </div>
      <div style={{ fontSize: '16px', fontWeight: 700 }}>{value}</div>
    </div>
  );
}

export function CurrentConditionsRegion() {
  const dispatch = useAppDispatch();
  const activeLocation = useAppSelector((s) => s.location.activeLocation);
  const { status, error, current, lastFetchParams, isStale, cachedAt } = useAppSelector(
    (s) => s.weather,
  );
  const { temperatureUnit, windSpeedUnit } = useAppSelector((s) => s.units);

  const prevIdRef = useRef<number | null>(null);

  useEffect(() => {
    const currentId = activeLocation?.id ?? null;
    const locationChanged = currentId !== prevIdRef.current;
    prevIdRef.current = currentId;

    if (!activeLocation) {
      if (locationChanged) dispatch(clearWeather());
      return;
    }
    if (locationChanged) dispatch(clearWeather());
    dispatch(
      fetchForecast({
        latitude: activeLocation.latitude,
        longitude: activeLocation.longitude,
        timezone: activeLocation.timezone,
        temperatureUnit,
        windSpeedUnit,
      }),
    );
  }, [activeLocation, dispatch, temperatureUnit, windSpeedUnit]);

  if (!activeLocation && status === 'idle') return null;

  function handleRetry() {
    if (lastFetchParams) dispatch(fetchForecast(lastFetchParams));
  }

  const tempLabel = temperatureUnit === 'celsius' ? '°C' : '°F';
  const windLabel = windSpeedUnit === 'kmh' ? 'km/h' : 'mph';
  const wmo = current ? getWeatherMapping(current.weatherCode, current.isDay) : null;

  const nowStr = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      {/* Hero glass card */}
      <section
        className="glass"
        aria-label="Current weather conditions"
        aria-live="polite"
        style={{
          textAlign: 'center',
          padding: '28px 20px 24px',
          transition: 'opacity 0.35s ease',
        }}
      >
        {status === 'loading' && (
          <div style={{ padding: '24px 0' }}>
            <Loader size="md" color="white" aria-label="Loading current conditions…" />
          </div>
        )}

        {status === 'error' && error && (
          <ErrorMessage message={error} onRetry={handleRetry} />
        )}

        {status === 'idle' && isStale && cachedAt != null && (
          <div style={{
            background: 'rgba(255,200,0,0.15)',
            border: '1px solid rgba(255,200,0,0.3)',
            borderRadius: '10px',
            padding: '10px 16px',
            marginBottom: '16px',
            fontSize: '13px',
            color: 'rgba(255,255,220,0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            flexWrap: 'wrap',
          }}
            role="status"
            aria-live="polite"
          >
            <span>
              Showing cached data from{' '}
              {new Date(cachedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              — may be out of date.
            </span>
            {lastFetchParams && (
              <button
                onClick={handleRetry}
                style={{
                  border: '1px solid rgba(255,220,0,0.4)',
                  background: 'none',
                  color: 'white',
                  borderRadius: '999px',
                  padding: '4px 14px',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontFamily: 'inherit',
                  flexShrink: 0,
                }}
              >
                Retry
              </button>
            )}
          </div>
        )}

        {status === 'idle' && current && wmo && (
          <>
            <div style={{ fontSize: '17px', fontWeight: 700, marginBottom: '2px' }}>
              {activeLocation?.displayName ?? activeLocation?.name}
            </div>
            <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', marginBottom: '22px' }}>
              {nowStr}
            </div>

            <span
              className="wx-icon-float"
              role="img"
              aria-label={wmo.altText}
              style={{
                fontSize: '76px',
                display: 'block',
                animation: 'float 4.5s ease-in-out infinite',
                lineHeight: 1,
                marginBottom: '4px',
              }}
            >
              {wmo.icon}
            </span>

            <div style={{ fontSize: '92px', fontWeight: 900, letterSpacing: '-5px', lineHeight: 1, marginBottom: '6px' }}>
              {fmt(current.temperature)}{tempLabel}
            </div>

            <div style={{ fontSize: '20px', fontWeight: 500, marginBottom: '6px', color: 'rgba(255,255,255,0.92)' }}>
              {wmo.label}
            </div>

            <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)' }}>
              Feels like {fmt(current.apparentTemperature)}{tempLabel}
            </div>
          </>
        )}
      </section>

      {/* Details mini-cards */}
      {status === 'idle' && current && (
        <div
          className="detail-grid-3"
          aria-label="Weather details"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '10px',
          }}
        >
          <DetailCard
            icon="💧"
            label="Humidity"
            value={current.humidity != null ? `${fmt(current.humidity)}%` : '—'}
          />
          <DetailCard
            icon="💨"
            label="Wind"
            value={current.windSpeed != null ? `${fmt(current.windSpeed, 1)} ${windLabel}` : '—'}
          />
          <DetailCard
            icon="🌧"
            label="Precipitation"
            value={current.precipitation != null ? `${fmt(current.precipitation, 1)} mm` : '—'}
          />
        </div>
      )}
    </>
  );
}
