import { Badge, Button, Group, Select, Title } from '@mantine/core';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { setPreset, setTemperatureUnit, setWindSpeedUnit } from '@/store/unitsSlice';
import { UnitPreset, TemperatureUnit, WindSpeedUnit } from '@/types';

function UnitToggle<T extends string>({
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
    <Group gap={0} role="group" aria-label={groupLabel} wrap="nowrap">
      {options.map((opt, i) => {
        const isSelected = opt.value === value;
        const isFirst = i === 0;
        const isLast = i === options.length - 1;
        return (
          <Button
            key={opt.value}
            size="sm"
            variant={isSelected ? 'filled' : 'default'}
            color={isSelected ? 'blue.8' : undefined}
            aria-pressed={isSelected}
            aria-label={`${groupLabel}: ${opt.label}`}
            onClick={() => onChange(opt.value)}
            style={{
              borderRadius: isFirst ? '4px 0 0 4px' : isLast ? '0 4px 4px 0' : 0,
              borderRightWidth: isLast ? undefined : 0,
              fontWeight: isSelected ? 700 : 400,
              minHeight: 44,
              minWidth: 44,
            }}
          >
            {isSelected && <span aria-hidden="true">✓ </span>}
            {opt.label}
          </Button>
        );
      })}
    </Group>
  );
}

export function Header() {
  const dispatch = useAppDispatch();
  const activeLocation = useAppSelector((state) => state.location.activeLocation);
  const { preset, temperatureUnit, windSpeedUnit } = useAppSelector((state) => state.units);

  return (
    <Group px="md" py="sm" justify="space-between" wrap="wrap" gap="sm">
      <Group gap="sm" wrap="nowrap" style={{ overflow: 'hidden' }}>
        <Title order={3} style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
          Weather App
        </Title>
        {activeLocation && (
          <Badge
            variant="light"
            size="lg"
            radius="sm"
            style={{ maxWidth: '240px', overflow: 'hidden', textOverflow: 'ellipsis' }}
            title={activeLocation.displayName}
          >
            {activeLocation.displayName}
          </Badge>
        )}
      </Group>

      <Group gap="sm" wrap="wrap">
        <Select
          aria-label="Unit preset"
          value={preset}
          onChange={(value) => value && dispatch(setPreset(value as UnitPreset))}
          data={[
            { value: 'metric', label: 'Metric (°C, km/h)' },
            { value: 'imperial', label: 'Imperial (°F, mph)' },
          ]}
          size="sm"
          w={160}
          allowDeselect={false}
          comboboxProps={{ withinPortal: true }}
          styles={{ input: { minHeight: 44 } }}
        />

        <UnitToggle<TemperatureUnit>
          groupLabel="Temperature unit"
          options={[
            { value: 'celsius', label: '°C' },
            { value: 'fahrenheit', label: '°F' },
          ]}
          value={temperatureUnit}
          onChange={(v) => dispatch(setTemperatureUnit(v))}
        />

        <UnitToggle<WindSpeedUnit>
          groupLabel="Wind speed unit"
          options={[
            { value: 'kmh', label: 'km/h' },
            { value: 'mph', label: 'mph' },
          ]}
          value={windSpeedUnit}
          onChange={(v) => dispatch(setWindSpeedUnit(v))}
        />
      </Group>
    </Group>
  );
}
