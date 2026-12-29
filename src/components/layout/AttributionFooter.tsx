import { Anchor, AppShell, Group, Text } from '@mantine/core';

export function AttributionFooter() {
  return (
    <AppShell.Footer>
      <Group h="100%" px="md" justify="center">
        <Text size="xs" c="dimmed">
          Weather data by{' '}
          <Anchor
            href="https://open-meteo.com"
            target="_blank"
            rel="noopener noreferrer"
            size="xs"
          >
            Open-Meteo
          </Anchor>
          . Data is sourced from Open-Meteo; this app does not measure weather directly.
        </Text>
      </Group>
    </AppShell.Footer>
  );
}
