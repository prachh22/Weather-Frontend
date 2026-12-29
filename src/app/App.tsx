import { Box, Container, Stack } from '@mantine/core';
import { AttributionFooter } from '@/components/layout/AttributionFooter';
import { CurrentConditionsRegion } from '@/components/layout/CurrentConditionsRegion';
import { DailyForecastRegion } from '@/components/layout/DailyForecastRegion';
import { DaySelectorRegion } from '@/components/DaySelector/DaySelectorRegion';
import { Header } from '@/components/layout/Header';
import { HourlyForecastRegion } from '@/components/layout/HourlyForecastRegion';
import { SearchRegion } from '@/components/layout/SearchRegion';

export function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Box
        style={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
        }}
      >
        <Box
          component="header"
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 100,
            backgroundColor: 'var(--mantine-color-body)',
            borderBottom: '1px solid var(--mantine-color-default-border)',
          }}
        >
          <Header />
        </Box>

        <Box
          component="main"
          id="main-content"
          style={{ flex: 1, padding: 'var(--mantine-spacing-md)' }}
        >
          <Container size="lg">
            <Stack gap="xl">
              <SearchRegion />
              <CurrentConditionsRegion />
              <DailyForecastRegion />
              <DaySelectorRegion />
              <HourlyForecastRegion />
            </Stack>
          </Container>
        </Box>

        <Box
          component="footer"
          style={{
            borderTop: '1px solid var(--mantine-color-default-border)',
          }}
        >
          <AttributionFooter />
        </Box>
      </Box>
    </>
  );
}
