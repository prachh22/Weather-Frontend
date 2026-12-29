export function EmptyState() {
  return (
    <div
      className="glass"
      style={{ padding: '48px 24px', textAlign: 'center' }}
      aria-label="Welcome — search for a location to begin"
    >
      <div style={{ fontSize: '56px', marginBottom: '16px', lineHeight: 1 }} aria-hidden="true">
        🌤️
      </div>
      <div style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>
        Weather Now
      </div>
      <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.92)' }}>
        Search for a city above to see current conditions and forecast
      </div>
    </div>
  );
}
