import { useId, useRef, useState } from 'react';
import { Loader } from '@mantine/core';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { clearSearch, searchLocations } from '@/store/searchSlice';
import { setActiveLocation } from '@/store/locationSlice';
import type { Location } from '@/types';

const DEBOUNCE_MS = 350;

function LocationIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
      <circle cx="12" cy="12" r="8" strokeDasharray="3 2" opacity="0.5" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
    </svg>
  );
}

function ClearIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function SearchRegion() {
  const dispatch = useAppDispatch();
  const { results, status, error, lastQuery } = useAppSelector((s) => s.search);

  const [inputValue, setInputValue] = useState('');
  const [dropOpen, setDropOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const uid = useId();
  const listboxId = `${uid}-listbox`;
  const optionIdPrefix = `${uid}-opt`;

  const isLoading = status === 'loading';
  const hasResults = results.length > 0;
  const showNoResults = status === 'idle' && !hasResults && !!lastQuery && !!inputValue.trim();
  const isError = status === 'error' && !!error;
  const showDropdown = dropOpen && (hasResults || showNoResults || isLoading || isError);

  const activeDescendantId = highlightedIndex >= 0 && hasResults
    ? `${optionIdPrefix}-${highlightedIndex}`
    : undefined;

  function scheduleSearch(value: string) {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      const q = value.trim();
      if (!q) {
        dispatch(clearSearch());
      } else {
        void dispatch(searchLocations(q));
      }
    }, DEBOUNCE_MS);
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.currentTarget.value;
    setInputValue(v);
    setDropOpen(true);
    setHighlightedIndex(-1);
    scheduleSearch(v);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Escape') {
      setDropOpen(false);
      setHighlightedIndex(-1);
      inputRef.current?.blur();
      return;
    }
    if (!showDropdown || !hasResults) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) => Math.min(prev + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && highlightedIndex >= 0) {
      e.preventDefault();
      const loc = results[highlightedIndex];
      if (loc) handleSelect(loc);
    }
  }

  function handleSelect(loc: Location) {
    dispatch(setActiveLocation(loc));
    dispatch(clearSearch());
    setInputValue('');
    setDropOpen(false);
    setHighlightedIndex(-1);
  }

  function handleRetry() {
    if (lastQuery) void dispatch(searchLocations(lastQuery));
  }

  function handleClear() {
    setInputValue('');
    dispatch(clearSearch());
    setDropOpen(false);
    setHighlightedIndex(-1);
    inputRef.current?.focus();
  }

  function handleGeolocate() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc: Location = {
          id: -1,
          name: 'My Location',
          displayName: 'My Location',
          region: '',
          country: '',
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          timezone: 'auto',
        };
        dispatch(setActiveLocation(loc));
        setInputValue('My Location');
        setDropOpen(false);
        setHighlightedIndex(-1);
      },
      () => {
        // Permission denied — ignore silently per NFR-07
      },
    );
  }

  function handleBlur(_e: React.FocusEvent) {
    setTimeout(() => {
      if (status === 'error') return; // keep error dropdown visible
      if (wrapRef.current && !wrapRef.current.contains(document.activeElement)) {
        setDropOpen(false);
        setHighlightedIndex(-1);
      }
    }, 150);
  }

  return (
    <section
      aria-label="Location search"
      style={{ position: 'relative' }}
      ref={wrapRef}
      onBlur={handleBlur}
    >
      {/* Search bar */}
      <div className="glass search-bar" role="search">
        <span style={{ color: 'rgba(255,255,255,0.7)', flexShrink: 0 }}>
          <SearchIcon />
        </span>

        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => { if (inputValue.trim() || isError) setDropOpen(true); }}
          placeholder="Search for a city…"
          aria-label="Search for a location"
          aria-autocomplete="list"
          aria-expanded={showDropdown}
          aria-controls={listboxId}
          aria-activedescendant={activeDescendantId}
          role="combobox"
          autoComplete="off"
          className="search-input"
        />

        {inputValue && (
          <button
            onClick={handleClear}
            aria-label="Clear search"
            className="icon-btn"
          >
            <ClearIcon />
          </button>
        )}

        <button
          onClick={handleGeolocate}
          aria-label="Use my location"
          title="Use my location"
          className="icon-btn"
        >
          <LocationIcon />
        </button>
      </div>

      {/* Dropdown */}
      {showDropdown && (
        <div
          id={listboxId}
          className="glass-dropdown"
          role="listbox"
          aria-label="Location suggestions"
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            right: 0,
            zIndex: 200,
            overflow: 'hidden',
          }}
        >
          {isLoading && (
            <div style={{ padding: '20px', textAlign: 'center', color: 'rgba(255,255,255,0.92)', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <Loader size="xs" color="white" />
              Searching locations…
            </div>
          )}

          {!isLoading && isError && (
            <div style={{ padding: '20px', textAlign: 'center' }}>
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>⚠️</div>
              <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.92)', marginBottom: '12px' }}>{error}</div>
              <button onClick={handleRetry} className="retry-btn">
                Retry
              </button>
            </div>
          )}

          {!isLoading && showNoResults && (
            <div style={{ padding: '20px', textAlign: 'center', color: 'rgba(255,255,255,0.92)', fontSize: '14px' }}>
              <div style={{ fontSize: '28px', marginBottom: '6px' }}>🔍</div>
              <div>No locations found for "<strong>{lastQuery}</strong>"</div>
              <div style={{ fontSize: '12px', marginTop: '4px', opacity: 0.7 }}>Try a different city name</div>
            </div>
          )}

          {!isLoading && hasResults && results.map((loc, idx) => (
            <div
              key={loc.id}
              id={`${optionIdPrefix}-${idx}`}
              role="option"
              aria-selected={idx === highlightedIndex}
              aria-label={loc.displayName}
              tabIndex={0}
              onClick={() => handleSelect(loc)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleSelect(loc); } }}
              onMouseEnter={() => setHighlightedIndex(idx)}
              onMouseLeave={() => setHighlightedIndex(-1)}
              className={`search-result-item${idx === highlightedIndex ? ' search-result-item--active' : ''}`}
            >
              <span style={{ fontSize: '18px' }} aria-hidden="true">📍</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: '14px' }}>{loc.name}</div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.92)' }}>
                  {[loc.region, loc.country].filter(Boolean).join(', ')}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
