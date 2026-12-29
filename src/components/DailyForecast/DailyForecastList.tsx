import { useAppSelector } from '@/hooks/redux';
import { DailyForecastCard } from './DailyForecastCard';

export function DailyForecastList() {
  const daily = useAppSelector((s) => s.weather.daily);

  if (daily.length === 0) {
    return (
      <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', padding: '8px 0' }}>
        Daily forecast will appear here once a location is selected.
      </div>
    );
  }

  return (
    <div role="list" aria-label="Seven-day daily forecast">
      {daily.map((item, index) => (
        <div key={item.date} role="listitem">
          <DailyForecastCard
            item={item}
            isFirst={index === 0}
            isLast={index === daily.length - 1}
          />
        </div>
      ))}
    </div>
  );
}
