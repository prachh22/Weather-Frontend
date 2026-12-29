interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export function ErrorMessage({ message, onRetry, retryLabel = 'Retry' }: ErrorMessageProps) {
  return (
    <div style={{ padding: '24px', textAlign: 'center' }}>
      <div style={{ fontSize: '30px', marginBottom: '10px' }} aria-hidden="true">⚠️</div>
      <div
        role="alert"
        aria-live="assertive"
        style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)', marginBottom: '14px' }}
      >
        {message}
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          aria-label={retryLabel}
          style={{
            padding: '9px 22px',
            border: '1.5px solid rgba(255,255,255,0.4)',
            background: 'none',
            color: 'white',
            borderRadius: '999px',
            cursor: 'pointer',
            fontSize: '13px',
            fontFamily: 'inherit',
            transition: 'background 0.2s',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'none'; }}
        >
          {retryLabel}
        </button>
      )}
    </div>
  );
}
