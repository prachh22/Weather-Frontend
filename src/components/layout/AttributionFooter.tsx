import { Anchor, Group, Text } from '@mantine/core';

export function AttributionFooter() {
  return (
    <Group px="md" py="sm" justify="center">
      <Text size="xs" c="dimmed">
        Weather data by{' '}
        <Anchor
          href="https://open-meteo.com"
          target="_blank"
          rel="noopener noreferrer"
          size="xs"
          c="blue.9"
          style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, padding: '0 4px' }}
        >
          Open-Meteo
        </Anchor>
        . Data is sourced from Open-Meteo; this app does not measure weather directly.
      </Text>
    </Group>
  );
}
