import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { setPreset, setTemperatureUnit, setWindSpeedUnit } from '@/store/unitsSlice';
import type { TemperatureUnit, UnitPreset, WindSpeedUnit } from '@/types';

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
    <div role="group" aria-label={groupLabel} className="pill-group">
      {options.map((opt) => {
        const isOn = opt.value === value;
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            aria-pressed={isOn}
            aria-label={`${groupLabel}: ${opt.label}${isOn ? ', selected' : ''}`}
            className={`pill-btn${isOn ? ' pill-btn--on' : ''}`}
          >
            {isOn && <span aria-hidden="true" className="pill-check">✓</span>}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

function PresetToggle({
  options,
  value,
  onChange,
}: {
  options: { value: UnitPreset; label: string }[];
  value: UnitPreset | null;
  onChange: (v: UnitPreset) => void;
}) {
  return (
    <div role="group" aria-label="Unit preset" className="pill-group">
      {options.map((opt) => {
        const isOn = opt.value === value;
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            aria-pressed={isOn}
            aria-label={`Unit preset: ${opt.label}${isOn ? ', selected' : ''}`}
            className={`pill-btn${isOn ? ' pill-btn--on' : ''}`}
          >
            {isOn && <span aria-hidden="true" className="pill-check">✓</span>}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function Header() {
  const dispatch = useAppDispatch();
  const { temperatureUnit, windSpeedUnit, preset } = useAppSelector((s) => s.units);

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
        <PresetToggle
          options={[
            { value: 'metric', label: 'Metric' },
            { value: 'imperial', label: 'Imperial' },
          ]}
          value={preset}
          onChange={(v) => dispatch(setPreset(v))}
        />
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
