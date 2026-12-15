const COOKIE = '__Secure-sona-refresh';
const COOKIE_ATTRIBUTES = 'Path=/api/session; HttpOnly; Secure; SameSite=Strict';
const REFRESH_MAX_AGE = 30 * 24 * 60 * 60;
const TOKEN = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;
const ACTIONS = new Set(['login', 'refresh', 'logout']);

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Cache-Control', 'no-store, private');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (body === undefined) return res.end();
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  return res.end(JSON.stringify(body));
}

function refreshCookie(headers) {
  const candidates = String(headers.cookie ?? '')
    .split(';')
    .map((entry) => entry.trim())
    .filter((entry) => entry.startsWith(`${COOKIE}=`));
  const value = candidates.length === 1 ? candidates[0].slice(COOKIE.length + 1) : '';
  return value.length <= 3500 && TOKEN.test(value) ? value : null;
}

function ownOrigin(headers, localDev) {
  if (typeof headers.host !== 'string' || typeof headers.origin !== 'string') return false;
  try {
    const site = new URL(`${localDev ? 'http' : 'https'}://${headers.host}`);
    return (
      site.pathname === '/' &&
      !site.username &&
      !site.password &&
      !site.search &&
      !site.hash &&
      headers.origin === site.origin &&
      (!headers['sec-fetch-site'] || headers['sec-fetch-site'] === 'same-origin')
    );
  } catch {
    return false;
  }
}

async function loginBody(req) {
  let body = req.body;
  if (body === undefined) {
    let total = 0;
    const chunks = [];
    for await (const chunk of req) {
      const bytes = Buffer.from(chunk);
      total += bytes.length;
      if (total > 8192) throw new Error('Body too large');
      chunks.push(bytes);
    }
    body = Buffer.concat(chunks).toString('utf8');
  }
  if (typeof body === 'string') body = JSON.parse(body);
  if (
    typeof body?.email !== 'string' ||
    body.email.length > 254 ||
    typeof body?.password !== 'string' ||
    body.password.length > 1024 ||
    !body.email.trim() ||
    !body.password
  ) {
    throw new Error('Invalid credentials input');
  }
  return { email: body.email, password: body.password };
}

function upstreamUrl(configured, localDev, action) {
  const url = new URL(configured);
  const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if (
    (url.protocol !== 'https:' && !(localDev && loopback && url.protocol === 'http:')) ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  ) {
    throw new Error('Invalid API configuration');
  }
  url.pathname = `${url.pathname.replace(/\/+$/, '')}/auth/${action}`;
  return url;
}

function safeMessage(action, upstream, body) {
  if (upstream.status === 429) return 'Too many attempts. Try again shortly.';
  if (action === 'login' && upstream.status === 403 && body?.message === 'Email verification is required') {
    return 'Email verification is required';
  }
  if (action === 'login' && (upstream.status === 401 || upstream.status === 403)) {
    return 'We couldn’t sign you in with those details.';
  }
  return 'Your session is unavailable. Please try again.';
}

export function createBrowserSessionHandler({ getApiUrl, localDev = false, fetchUpstream = fetch }) {
  return async (req, res) => {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return send(res, 405, { message: 'Method not allowed' });
    }
    if (
      !ownOrigin(req.headers, localDev) ||
      req.headers['x-sona-session'] !== '1' ||
      !/^application\/json(?:\s*;|$)/i.test(String(req.headers['content-type'] ?? ''))
    ) {
      return send(res, 403, { message: 'This request is not allowed' });
    }

    const action = new URL(req.url ?? '/', 'http://session.invalid').searchParams.get('action');
    if (!ACTIONS.has(action)) return send(res, 404, { message: 'Unknown session action' });
    const token = refreshCookie(req.headers);
    if (action === 'logout') res.setHeader('Set-Cookie', `${COOKIE}=; Max-Age=0; ${COOKIE_ATTRIBUTES}`);
    if (!token && action !== 'login') return send(res, action === 'logout' ? 204 : 401);
    let payload;
    try {
      payload = action === 'login' ? await loginBody(req) : { refreshToken: token };
    } catch {
      return send(res, 400, { message: 'Enter your email and password' });
    }

    try {
      const upstream = await fetchUpstream(upstreamUrl(getApiUrl(), localDev, action), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        redirect: 'error',
        cache: 'no-store',
        signal: AbortSignal.timeout(20_000),
      });
      if (action === 'logout' && upstream.ok) return send(res, 204);
      const body = await upstream.json().catch(() => null);
      if (!upstream.ok) {
        if (action === 'logout')
          return send(res, 503, {
            signedOut: true,
            message: 'This browser was signed out, but session revocation could not be confirmed.',
          });
        const code = [400, 401, 403, 429].includes(upstream.status) ? upstream.status : 503;
        return send(res, code, { message: safeMessage(action, upstream, body) });
      }
      if (
        typeof body?.accessToken !== 'string' ||
        body.accessToken.length > 4096 ||
        !TOKEN.test(body.accessToken) ||
        typeof body?.refreshToken !== 'string' ||
        body.refreshToken.length > 3500 ||
        !TOKEN.test(body.refreshToken) ||
        typeof body?.expiresIn !== 'number' ||
        !Number.isFinite(body.expiresIn) ||
        body.expiresIn <= 0
      ) {
        return send(res, 503, { message: 'Sign-in is temporarily unavailable.' });
      }
      res.setHeader(
        'Set-Cookie',
        `${COOKIE}=${body.refreshToken}; Max-Age=${REFRESH_MAX_AGE}; ${COOKIE_ATTRIBUTES}`,
      );
      return send(res, 200, { accessToken: body.accessToken, expiresIn: Math.min(body.expiresIn, 900) });
    } catch {
      return send(res, 503, {
        ...(action === 'logout' ? { signedOut: true } : {}),
        message:
          action === 'logout'
            ? 'This browser was signed out, but session revocation could not be confirmed.'
            : 'Sign-in is temporarily unavailable.',
      });
    }
  };
}
