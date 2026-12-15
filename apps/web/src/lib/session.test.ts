import { afterEach, describe, expect, it, vi } from 'vitest';

afterEach(() => vi.unstubAllGlobals());

async function loadSession() {
  vi.resetModules();
  return import('./session');
}

describe('patient browser session', () => {
  it('restores on a fresh document and deduplicates pending restore calls', async () => {
    const fetchSession = vi.fn(async () => Response.json({ accessToken: 'fixture-access', expiresIn: 900 }));
    vi.stubGlobal('fetch', fetchSession);
    const session = await loadSession();
    expect(session.hasSession()).toBe(false);
    const results = await Promise.all([session.restoreBrowserSession(), session.restoreBrowserSession()]);
    expect(results.map((s) => s?.accessToken)).toEqual(['fixture-access', 'fixture-access']);
    expect(fetchSession).toHaveBeenCalledOnce();
    expect(fetchSession).toHaveBeenCalledWith(
      '/api/session?action=refresh',
      expect.objectContaining({
        credentials: 'same-origin',
        method: 'POST',
        body: '{}',
      }),
    );
    expect(session.hasSession()).toBe(true);
    expect(await session.getSessionAccessToken()).toBe('fixture-access');
  });

  it('leaves guests signed out when there is no cookie-backed session', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response(null, { status: 401 })),
    );
    const session = await loadSession();
    expect(await session.restoreBrowserSession()).toBeNull();
    expect(session.hasSession()).toBe(false);
  });

  it('clears access in memory after the cookie is cleared', async () => {
    const api = vi.fn(async (path: string) =>
      path.endsWith('logout')
        ? new Response(null, { status: 204 })
        : Response.json({ accessToken: 'fixture-access', expiresIn: 900 }),
    );
    vi.stubGlobal('fetch', api);
    const session = await loadSession();
    await session.startBrowserSession('fixture@example.invalid', 'Synthetic!Value22');
    expect(session.hasSession()).toBe(true);
    await session.endBrowserSession();
    expect(session.getSession()).toBeNull();
    expect(api.mock.calls.map(([path]) => path)).toEqual([
      '/api/session?action=login',
      '/api/session?action=logout',
    ]);
  });
});
