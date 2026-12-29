import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { setTemperatureUnit, setWindSpeedUnit } from '@/store/unitsSlice';
import type { TemperatureUnit, WindSpeedUnit } from '@/types';

function PillToggle<T extends string>({
  groupLabel,
  options,
  value,
  onChange,
}: {
  groupLabel: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div
      role="group"
      aria-label={groupLabel}
      style={{
        display: 'flex',
        background: 'rgba(0,0,0,0.22)',
        borderRadius: '999px',
        padding: '2px',
      }}
    >
      {options.map((opt) => {
        const isOn = opt.value === value;
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            aria-pressed={isOn}
            aria-label={`${groupLabel}: ${opt.label}`}
            style={{
              padding: '4px 11px',
              border: 'none',
              background: isOn ? 'white' : 'none',
              color: isOn ? '#111' : 'rgba(255,255,255,0.7)',
              cursor: 'pointer',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: 600,
              fontFamily: 'inherit',
              transition: 'all 0.2s',
              letterSpacing: '0.2px',
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function Header() {
  const dispatch = useAppDispatch();
  const { temperatureUnit, windSpeedUnit } = useAppSelector((s) => s.units);

  return (
    <header
      className="glass"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 20px',
        flexWrap: 'wrap',
        gap: '8px',
      }}
    >
      <div style={{ fontSize: '17px', fontWeight: 800, letterSpacing: '-0.5px' }}>
        Weather Now
      </div>

      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
        <PillToggle<TemperatureUnit>
          groupLabel="Temperature unit"
          options={[
            { value: 'celsius', label: '°C' },
            { value: 'fahrenheit', label: '°F' },
          ]}
          value={temperatureUnit}
          onChange={(v) => dispatch(setTemperatureUnit(v))}
        />
        <PillToggle<WindSpeedUnit>
          groupLabel="Wind speed unit"
          options={[
            { value: 'kmh', label: 'km/h' },
            { value: 'mph', label: 'mph' },
          ]}
          value={windSpeedUnit}
          onChange={(v) => dispatch(setWindSpeedUnit(v))}
        />
      </div>
    </header>
  );
}
