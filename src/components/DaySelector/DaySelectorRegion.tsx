import { useRef, KeyboardEvent } from 'react';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { setSelectedDayIndex } from '@/store/weatherSlice';
import classes from './DaySelector.module.css';

function formatDayLabel(dateStr: string): { short: string; long: string } {
  const d = new Date(`${dateStr}T12:00:00`);
  const today = new Date().toISOString().slice(0, 10);
  const isToday = dateStr === today;
  return {
    short: isToday ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' }),
    long: d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
  };
}

export function DaySelectorRegion() {
  const dispatch = useAppDispatch();
  const daily = useAppSelector((s) => s.weather.daily);
  const selectedDayIndex = useAppSelector((s) => s.weather.selectedDayIndex);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  if (daily.length === 0) return null;

  function select(index: number) {
    dispatch(setSelectedDayIndex(index));
  }

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (e.key === 'ArrowRight') { e.preventDefault(); next = (index + 1) % daily.length; }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); next = (index - 1 + daily.length) % daily.length; }
    else if (e.key === 'Home') { e.preventDefault(); next = 0; }
    else if (e.key === 'End') { e.preventDefault(); next = daily.length - 1; }
    else return;
    select(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div
      className={classes.strip}
      role="tablist"
      aria-label="Select forecast day"
    >
      {daily.map((item, index) => {
        const { short, long } = formatDayLabel(item.date);
        const isSelected = index === selectedDayIndex;
        return (
          <button
            key={item.date}
            ref={(el) => { tabRefs.current[index] = el; }}
            role="tab"
            aria-selected={isSelected}
            aria-controls="hourly-forecast-panel"
            aria-label={long}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => select(index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`${classes.button}${isSelected ? ` ${classes.selected}` : ''}`}
          >
            {short}
          </button>
        );
      })}
    </div>
  );
}
