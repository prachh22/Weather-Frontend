import { Group, Paper, Stack, Text } from '@mantine/core';
import { useAppSelector } from '@/hooks/redux';
import { DailyForecast } from '@/types';
import { getWeatherMapping } from '@/utils/wmoMapping';

interface Props {
  item: DailyForecast;
}

function todayDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

function formatDate(dateStr: string): { weekday: string; date: string } {
  const d = new Date(`${dateStr}T12:00:00`);
  return {
    weekday: d.toLocaleDateString('en-US', { weekday: 'short' }),
    date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  };
}

export function DailyForecastCard({ item }: Props) {
  const temperatureUnit = useAppSelector((state) => state.units.temperatureUnit);
  const isToday = item.date === todayDateString();
  const { weekday, date } = formatDate(item.date);
  const { icon, altText } = getWeatherMapping(item.weatherCode, true);

  const unitLabel = temperatureUnit === 'celsius' ? '°C' : '°F';
  const tempMax = item.tempMax != null ? `${Math.round(item.tempMax)}${unitLabel}` : null;
  const tempMin = item.tempMin != null ? `${Math.round(item.tempMin)}${unitLabel}` : null;

  return (
    <Paper
      withBorder
      p="sm"
      radius="md"
      style={{
        minWidth: 90,
        flex: '1 1 90px',
        ...(isToday ? { borderColor: 'var(--mantine-color-blue-5)', borderWidth: 2 } : {}),
      }}
      aria-current={isToday ? 'date' : undefined}
    >
      <Stack align="center" gap={4}>
        <Text
          size="xs"
          fw={700}
          c={isToday ? 'blue.9' : 'dimmed'}
          aria-label={isToday ? `Today, ${date}` : `${weekday}, ${date}`}
        >
          {isToday ? 'Today' : weekday}
        </Text>
        <Text size="xs" c="dimmed">
          {date}
        </Text>
        <span role="img" aria-label={altText} style={{ fontSize: '1.75rem', lineHeight: 1 }}>
          {icon}
        </span>
        <Text size="xs" ta="center" lineClamp={1} title={item.weatherLabel}>
          {item.weatherLabel}
        </Text>
        <Group gap={4} justify="center">
          <Text size="sm" fw={700} c={tempMax == null ? 'dimmed' : undefined}>
            {tempMax ?? (
              <span aria-label="maximum temperature: data unavailable">—</span>
            )}
          </Text>
          <Text size="sm" c="dimmed">
            {tempMin ?? (
              <span aria-label="minimum temperature: data unavailable">—</span>
            )}
          </Text>
        </Group>
      </Stack>
    </Paper>
  );
}
