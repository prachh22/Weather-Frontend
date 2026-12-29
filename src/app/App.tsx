import { AppShell, Container, Stack } from '@mantine/core';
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
      <AppShell header={{ height: 60 }} footer={{ height: 40 }} padding="md">
        <Header />

        <AppShell.Main>
          <Container size="lg" id="main-content">
            <Stack gap="xl">
              <SearchRegion />
              <CurrentConditionsRegion />
              <DailyForecastRegion />
              <DaySelectorRegion />
              <HourlyForecastRegion />
            </Stack>
          </Container>
        </AppShell.Main>

        <AttributionFooter />
      </AppShell>
    </>
  );
}
