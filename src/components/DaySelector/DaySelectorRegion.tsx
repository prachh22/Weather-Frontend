import { useRef, KeyboardEvent } from 'react';
import { Box, Text, Title, UnstyledButton } from '@mantine/core';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { setSelectedDayIndex } from '@/store/weatherSlice';

function formatDayLabel(dateStr: string): { short: string; long: string; display: string } {
  const d = new Date(`${dateStr}T12:00:00`);
  const short = d.toLocaleDateString('en-US', { weekday: 'short' });
  const long = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const display = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  return { short, long, display };
}

export function DaySelectorRegion() {
  const dispatch = useAppDispatch();
  const daily = useAppSelector((state) => state.weather.daily);
  const selectedDayIndex = useAppSelector((state) => state.weather.selectedDayIndex);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  if (daily.length === 0) return null;

  function select(index: number) {
    dispatch(setSelectedDayIndex(index));
  }

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next = (index + 1) % daily.length;
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      next = (index - 1 + daily.length) % daily.length;
    } else if (e.key === 'Home') {
      e.preventDefault();
      next = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      next = daily.length - 1;
    } else {
      return;
    }
    select(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <Box component="section" aria-label="Select forecast day">
      <Title order={2} size="h4" mb="sm">
        Select Day
      </Title>
      <Box
        role="tablist"
        aria-label="Forecast days"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 8,
        }}
      >
        {daily.map((item, index) => {
          const { short, long, display } = formatDayLabel(item.date);
          const isSelected = index === selectedDayIndex;
          return (
            <UnstyledButton
              key={item.date}
              ref={(el) => { tabRefs.current[index] = el; }}
              role="tab"
              aria-selected={isSelected}
              aria-controls="hourly-forecast-panel"
              aria-label={long}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => select(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              styles={{
                root: {
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 2,
                  minWidth: 60,
                  minHeight: 56,
                  padding: '8px 12px',
                  borderRadius: 8,
                  border: isSelected
                    ? '2px solid var(--mantine-color-blue-6)'
                    : '2px solid var(--mantine-color-default-border)',
                  background: isSelected
                    ? 'var(--mantine-color-blue-0)'
                    : 'transparent',
                  cursor: 'pointer',
                  transition: 'background 120ms ease, border-color 120ms ease',
                  '&:hover': {
                    background: isSelected
                      ? 'var(--mantine-color-blue-1)'
                      : 'var(--mantine-color-gray-0)',
                  },
                  '&:focus-visible': {
                    outline: '3px solid var(--mantine-color-blue-5)',
                    outlineOffset: 2,
                  },
                },
              }}
            >
              <Text
                size="xs"
                fw={isSelected ? 700 : 500}
                c={isSelected ? 'blue' : undefined}
                style={isSelected ? { textDecoration: 'underline' } : undefined}
              >
                {short}
              </Text>
              <Text size="xs" c="dimmed">
                {display}
              </Text>
            </UnstyledButton>
          );
        })}
      </Box>
    </Box>
  );
}
