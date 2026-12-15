import { useSyncExternalStore } from 'react';

interface MemorySession {
  accessToken: string;
  expiresAt: number;
}

let currentSession: MemorySession | null = null;
const listeners = new Set<() => void>();

export function setSession(session: MemorySession | null) {
  currentSession = session;
  listeners.forEach((listener) => listener());
}

export function getSession() {
  return currentSession;
}

export function hasSession() {
  return !!currentSession && currentSession.expiresAt > Date.now();
}

const SESSION_LOCK = 'sona-patient-browser-session';
let queuedSessionWork: Promise<unknown> = Promise.resolve();
let restoring: Promise<MemorySession | null> | null = null;

function withSessionLock<T>(work: () => Promise<T>): Promise<T> {
  const serialized = queuedSessionWork.then(async () => {
    if (typeof navigator !== 'undefined' && navigator.locks)
      return await navigator.locks.request(SESSION_LOCK, work);
    return work();
  });
  queuedSessionWork = serialized.catch(() => undefined);
  return serialized;
}

async function requestSession(action: 'login' | 'refresh' | 'logout', input: object = {}) {
  const response = await fetch(`/api/session?action=${action}`, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', 'X-Sona-Session': '1' },
    cache: 'no-store',
    body: JSON.stringify(input),
  });
  return { response, body: await response.json().catch(() => null) };
}

function memorySession(body: { accessToken?: unknown; expiresIn?: unknown } | null): MemorySession | null {
  if (
    typeof body?.accessToken !== 'string' ||
    !body.accessToken ||
    typeof body.expiresIn !== 'number' ||
    !Number.isFinite(body.expiresIn) ||
    body.expiresIn <= 0
  )
    return null;
  return { accessToken: body.accessToken, expiresAt: Date.now() + Math.min(body.expiresIn, 900) * 1000 };
}

export function startBrowserSession(email: string, password: string) {
  return withSessionLock(async () => {
    const { response, body } = await requestSession('login', { email, password });
    const session = response.ok ? memorySession(body) : null;
    if (!session) throw new Error(body?.message ?? 'We could not sign you in.');
    setSession(session);
    return session;
  });
}

export function restoreBrowserSession(): Promise<MemorySession | null> {
  if (currentSession && currentSession.expiresAt > Date.now() + 30_000) {
    return Promise.resolve(currentSession);
  }
  if (restoring) return restoring;
  restoring = withSessionLock(async () => {
    if (currentSession && currentSession.expiresAt > Date.now() + 30_000) return currentSession;
    try {
      const { response, body } = await requestSession('refresh');
      const session = response.ok ? memorySession(body) : null;
      if (session) setSession(session);
      else if (response.status === 401 || response.status === 403) setSession(null);
      return hasSession() ? currentSession : null;
    } catch {
      return hasSession() ? currentSession : null;
    }
  }).finally(() => {
    restoring = null;
  });
  return restoring;
}

export async function getSessionAccessToken() {
  return currentSession ? (await restoreBrowserSession())?.accessToken : undefined;
}

export function endBrowserSession() {
  return withSessionLock(async () => {
    const { response, body } = await requestSession('logout');
    if (!response.ok && body?.signedOut !== true) throw new Error('Unable to sign out.');
    setSession(null);
  });
}

export function useSession() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSession,
    () => null,
  );
}

let pendingVerification: { email: string; token?: string } | null = null;

export function setPendingVerification(value: { email: string; token?: string } | null) {
  pendingVerification = value;
}

export function getPendingVerification() {
  return pendingVerification;
}
