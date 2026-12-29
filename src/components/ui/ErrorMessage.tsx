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
        <button onClick={onRetry} aria-label={retryLabel} className="retry-btn">
          {retryLabel}
        </button>
      )}
    </div>
  );
}
