import { describe, expect, it, vi } from 'vitest';
import { createBrowserSessionHandler } from './browser-session.js';

const ORIGIN = 'https://sona.test';
const OLD = 'synthetic.old.refresh';
const PAIR = {
  accessToken: 'synthetic.short.access',
  refreshToken: 'synthetic.rotated.refresh',
  expiresIn: 900,
};

async function invoke(handler, action, { overrides = {}, method = 'POST', input } = {}) {
  const req = {
    method,
    url: `/api/session?action=${action}`,
    headers: {
      host: 'sona.test',
      origin: ORIGIN,
      'sec-fetch-site': 'same-origin',
      'x-sona-session': '1',
      'content-type': 'application/json',
      ...overrides,
    },
    body: input,
  };
  const headers = new Map();
  const res = {
    statusCode: 0,
    setHeader(name, value) {
      headers.set(name.toLowerCase(), value);
    },
    end(body) {
      this.body = body;
    },
  };
  await handler(req, res);
  return { status: res.statusCode, headers, data: res.body && JSON.parse(res.body) };
}

function mockApi(fetchUpstream = vi.fn(async () => Response.json(PAIR))) {
  return {
    handler: createBrowserSessionHandler({
      getApiUrl: () => 'https://api.sona.test/api/v1/',
      fetchUpstream,
    }),
    fetchUpstream,
  };
}

describe('Sona same-origin session proxy', () => {
  it('returns a short-lived access token and a scoped Secure HttpOnly refresh cookie', async () => {
    const { handler, fetchUpstream } = mockApi();
    const input = { email: 'fixture@example.invalid', password: 'Synthetic!Value22', role: 'ADMIN' };
    const result = await invoke(handler, 'login', { input });
    expect(result.status).toBe(200);
    expect(result.data).toEqual({ accessToken: PAIR.accessToken, expiresIn: 900 });
    const cookie = result.headers.get('set-cookie');
    expect(cookie).toContain(`__Secure-sona-refresh=${PAIR.refreshToken}`);
    expect(cookie).toContain('Path=/api/session; HttpOnly; Secure; SameSite=Strict');
    expect(cookie).not.toContain('Domain');
    expect(result.headers.get('cache-control')).toContain('no-store');
    const [url, init] = fetchUpstream.mock.calls[0];
    expect(url.href).toBe('https://api.sona.test/api/v1/auth/login');
    expect(JSON.parse(init.body)).toEqual({ email: input.email, password: input.password });
    expect(init.redirect).toBe('error');
  });

  it('rejects cross-origin login and refresh, missing custom headers, and GET', async () => {
    const { handler, fetchUpstream } = mockApi();
    expect((await invoke(handler, 'login', { overrides: { origin: 'https://another.test' } })).status).toBe(
      403,
    );
    expect((await invoke(handler, 'refresh', { overrides: { 'x-sona-session': undefined } })).status).toBe(
      403,
    );
    expect((await invoke(handler, 'refresh', { method: 'GET' })).status).toBe(405);
    expect(fetchUpstream).not.toHaveBeenCalled();
  });

  it('restores and rotates using only the cookie, never a client-supplied token', async () => {
    const { handler, fetchUpstream } = mockApi();
    expect((await invoke(handler, 'refresh')).status).toBe(401);
    const restored = await invoke(handler, 'refresh', {
      overrides: { cookie: `__Secure-sona-refresh=${OLD}` },
      input: { refreshToken: 'attacker.supplied.value' },
    });
    expect(restored.status).toBe(200);
    expect(JSON.parse(fetchUpstream.mock.calls[0][1].body)).toEqual({ refreshToken: OLD });
    expect(restored.headers.get('set-cookie')).toContain(PAIR.refreshToken);
    expect(JSON.stringify(restored.data)).not.toContain(PAIR.refreshToken);
  });

  it('clears the browser cookie on sign-out and asks the API to revoke the matching token', async () => {
    const { handler, fetchUpstream } = mockApi(vi.fn(async () => new Response(null, { status: 204 })));
    const result = await invoke(handler, 'logout', { overrides: { cookie: `__Secure-sona-refresh=${OLD}` } });
    expect(result.status).toBe(204);
    expect(result.headers.get('set-cookie')).toBe(
      '__Secure-sona-refresh=; Max-Age=0; Path=/api/session; HttpOnly; Secure; SameSite=Strict',
    );
    expect(fetchUpstream.mock.calls[0][0].pathname).toBe('/api/v1/auth/logout');
  });

  it('clears the browser cookie even if backend revocation is temporarily unavailable', async () => {
    const { handler } = mockApi(
      vi.fn(async () => {
        throw new Error('Synthetic upstream outage');
      }),
    );
    const result = await invoke(handler, 'logout', { overrides: { cookie: `__Secure-sona-refresh=${OLD}` } });
    expect(result.status).toBe(503);
    expect(result.data.signedOut).toBe(true);
    expect(result.headers.get('set-cookie')).toContain('Max-Age=0');
  });
});
