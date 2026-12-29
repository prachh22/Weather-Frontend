import { useRef, useState } from 'react';
import { Box, Combobox, Loader, Stack, Text, TextInput, Title, useCombobox } from '@mantine/core';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { clearSearch, searchLocations } from '@/store/searchSlice';
import { setActiveLocation } from '@/store/locationSlice';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import type { Location } from '@/types';

const DEBOUNCE_MS = 300;

export function SearchRegion() {
  const dispatch = useAppDispatch();
  const { results, status, error, lastQuery } = useAppSelector((state) => state.search);

  const [inputValue, setInputValue] = useState('');
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const combobox = useCombobox({
    onDropdownClose: () => combobox.resetSelectedOption(),
  });

  function scheduleSearch(value: string) {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      const trimmed = value.trim();
      if (!trimmed) {
        dispatch(clearSearch());
      } else {
        dispatch(searchLocations(trimmed));
      }
    }, DEBOUNCE_MS);
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.currentTarget.value;
    setInputValue(value);
    scheduleSearch(value);
    combobox.openDropdown();
    combobox.updateSelectedOptionIndex();
  }

  function handleSelect(loc: Location) {
    dispatch(setActiveLocation(loc));
    dispatch(clearSearch());
    setInputValue('');
    combobox.closeDropdown();
  }

  function handleRetry() {
    if (lastQuery) {
      dispatch(searchLocations(lastQuery));
    }
  }

  const isLoading = status === 'loading';
  const hasResults = results.length > 0;
  const showNoResults =
    status === 'idle' && !hasResults && !!lastQuery && !!inputValue.trim();
  const dropdownOpen = hasResults || showNoResults || isLoading;
  const showIdleHint = status === 'idle' && !lastQuery && !inputValue;

  return (
    <Box component="section" aria-label="Location search">
      <Title order={2} visually-hidden>
        Search for a location
      </Title>

      <Stack gap="sm">
        <Combobox
          store={combobox}
          onOptionSubmit={(val) => {
            const loc = results.find((r) => String(r.id) === val);
            if (loc) handleSelect(loc);
          }}
        >
          <Combobox.Target>
            <TextInput
              placeholder="Search for a city or place…"
              aria-label="Location search"
              aria-autocomplete="list"
              value={inputValue}
              onChange={handleInputChange}
              onFocus={() => {
                if (dropdownOpen) combobox.openDropdown();
              }}
              onBlur={() => combobox.closeDropdown()}
              rightSection={
                isLoading ? <Loader size="xs" aria-label="Searching…" /> : null
              }
              styles={{ input: { minHeight: 44 } }}
            />
          </Combobox.Target>

          {dropdownOpen && (
            <Combobox.Dropdown>
              <Combobox.Options>
                {isLoading && (
                  <Combobox.Empty>
                    <Box ta="center" py="xs">
                      <Loader size="sm" aria-label="Searching for locations…" />
                    </Box>
                  </Combobox.Empty>
                )}

                {showNoResults && (
                  <Combobox.Empty>
                    No locations found. Try a different search term.
                  </Combobox.Empty>
                )}

                {hasResults &&
                  results.map((loc) => (
                    <Combobox.Option
                      key={loc.id}
                      value={String(loc.id)}
                      aria-label={loc.displayName}
                      style={{ minHeight: 44, display: 'flex', alignItems: 'center' }}
                    >
                      <Stack gap={2}>
                        <Text size="sm" fw={500}>
                          {loc.name}
                        </Text>
                        <Text size="xs" c="dimmed">
                          {[loc.region, loc.country].filter(Boolean).join(', ')}
                        </Text>
                      </Stack>
                    </Combobox.Option>
                  ))}
              </Combobox.Options>
            </Combobox.Dropdown>
          )}
        </Combobox>

        {status === 'error' && error && (
          <ErrorMessage message={error} onRetry={handleRetry} retryLabel="Retry location search" />
        )}

        {showIdleHint && (
          <Text c="dimmed" size="sm" ta="center" py="xl">
            Search for a location to view weather data
          </Text>
        )}
      </Stack>
    </Box>
  );
}
