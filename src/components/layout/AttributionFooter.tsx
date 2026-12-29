export function AttributionFooter() {
  return (
    <footer
      style={{ textAlign: 'center', padding: '12px', fontSize: '11px', color: 'rgba(255,255,255,0.85)' }}
    >
      Weather data by{' '}
      <a
        href="https://open-meteo.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="attribution-link"
      >
        Open-Meteo
      </a>
      {' '}— open-source weather API. This app displays data sourced from Open-Meteo.
    </footer>
  );
}
