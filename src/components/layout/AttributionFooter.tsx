export function AttributionFooter() {
  return (
    <footer
      style={{ textAlign: 'center', padding: '12px', fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}
    >
      Weather data by{' '}
      <a
        href="https://open-meteo.com/"
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'underline' }}
      >
        Open-Meteo
      </a>
      {' '}— open-source weather API. This app displays data sourced from Open-Meteo.
    </footer>
  );
}
