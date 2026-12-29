/// <reference types="vite/client" />

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://localhost:8000';

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly userMessage: string
  ) {
    super(userMessage);
    this.name = 'ApiError';
  }
}

function userMessageForStatus(status: number): string {
  if (status === 503) return 'Could not reach the weather service. Please check your connection and try again.';
  if (status === 504) return 'The weather service did not respond in time. Please try again.';
  if (status === 502) return 'The weather service is currently unavailable. Please try again later.';
  if (status === 400) return 'Invalid request. Please check your input.';
  return 'An unexpected error occurred. Please try again.';
}

export async function apiFetch<T>(path: string, params?: Record<string, string | number>, signal?: AbortSignal): Promise<T> {
  const url = new URL(`${API_BASE}${path}`);
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      url.searchParams.set(key, String(value));
    }
  }

  let response: Response;
  try {
    response = await fetch(url.toString(), { signal });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') throw err;
    throw new ApiError(0, 'Could not reach the weather service. Please check your connection and try again.');
  }

  if (!response.ok) {
    let serverDetail: string | undefined;
    try {
      const body = await response.json();
      if (typeof body?.detail === 'string') {
        serverDetail = body.detail;
      }
    } catch {
      // ignore parse errors
    }
    throw new ApiError(response.status, serverDetail ?? userMessageForStatus(response.status));
  }

  return response.json() as Promise<T>;
}
