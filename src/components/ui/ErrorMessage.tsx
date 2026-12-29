import { Alert, Button, Group, Text } from '@mantine/core';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export function ErrorMessage({ message, onRetry, retryLabel = 'Retry' }: ErrorMessageProps) {
  return (
    <Alert
      role="alert"
      aria-live="assertive"
      color="red"
      title="Error"
      variant="light"
    >
      <Group justify="space-between" align="center" wrap="wrap">
        <Text size="sm">{message}</Text>
        {onRetry && (
          <Button
            variant="outline"
            color="red"
            size="sm"
            onClick={onRetry}
            aria-label={retryLabel}
            style={{ flexShrink: 0, minHeight: 44 }}
          >
            {retryLabel}
          </Button>
        )}
      </Group>
    </Alert>
  );
}
