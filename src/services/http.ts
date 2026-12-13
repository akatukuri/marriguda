const apiBaseUrl =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? '';

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const method = init?.method?.toUpperCase() ?? 'GET';
  const headers = new Headers(init?.headers);
  headers.set('Accept', 'application/json');

  if (!['GET', 'HEAD', 'OPTIONS'].includes(method) && path !== '/security/csrf-token') {
    const { token } = await apiRequest<{ token: string }>('/security/csrf-token');
    headers.set('X-CSRF-Token', token);
  }

  const response = await fetch(`${apiBaseUrl}/api/v1${path}`, {
    ...init,
    method,
    credentials: 'include',
    headers,
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}
