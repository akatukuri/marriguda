import { afterEach, describe, expect, it, vi } from 'vitest';
import { apiRequest } from './http';

function jsonResponse(body: unknown, ok = true): Response {
  return { ok, status: ok ? 200 : 503, json: async () => body } as Response;
}

afterEach(() => vi.unstubAllGlobals());

describe('apiRequest', () => {
  it('sends same-origin public reads with credentials', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ data: [] }));
    vi.stubGlobal('fetch', fetchMock);
    const result = await apiRequest<{ data: unknown[] }>('/public/attractions');
    expect(result.data).toEqual([]);
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/v1/public/attractions',
      expect.objectContaining({ method: 'GET', credentials: 'include' }),
    );
  });

  it('obtains a CSRF token before sending state-changing requests', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(jsonResponse({ token: 'csrf-token' }))
      .mockResolvedValueOnce(jsonResponse({ message: 'Message received.' }));
    vi.stubGlobal('fetch', fetchMock);
    await apiRequest('/public/contact-messages', { method: 'POST', body: '{}' });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    const requestOptions = fetchMock.mock.calls[1]?.[1] as RequestInit;
    expect(new Headers(requestOptions.headers).get('X-CSRF-Token')).toBe('csrf-token');
  });

  it('rejects unsuccessful HTTP responses', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse({}, false)));
    await expect(apiRequest('/public/attractions')).rejects.toThrow(
      'Request failed with status 503',
    );
  });
});
