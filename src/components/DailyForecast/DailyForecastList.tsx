import { Flex, Text } from '@mantine/core';
import { useAppSelector } from '@/hooks/redux';
import { DailyForecastCard } from './DailyForecastCard';

export function DailyForecastList() {
  const daily = useAppSelector((state) => state.weather.daily);

  if (daily.length === 0) {
    return (
      <Text c="dimmed" size="sm">
        Daily forecast will appear here once a location is selected.
      </Text>
    );
  }

  return (
    <Flex
      gap="xs"
      wrap="nowrap"
      style={{ overflowX: 'auto', paddingBottom: 4 }}
      role="list"
      aria-label="Seven-day daily forecast"
    >
      {daily.map((item) => (
        <div key={item.date} role="listitem">
          <DailyForecastCard item={item} />
        </div>
      ))}
    </Flex>
  );
}
