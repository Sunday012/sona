import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { DashboardPage } from './dashboard';

async function renderDashboard(onboardingCompletedAt: string | null, firstName: string | null = null) {
  const root = createRootRoute();
  const router = createRouter({
    routeTree: root.addChildren([
      createRoute({ getParentRoute: () => root, path: '/', component: DashboardPage }),
      createRoute({ getParentRoute: () => root, path: '/app' }),
      createRoute({ getParentRoute: () => root, path: '/app/support' }),
      createRoute({ getParentRoute: () => root, path: '/onboarding' }),
    ]),
    history: createMemoryHistory({ initialEntries: ['/'] }),
  });
  const client = new QueryClient();
  client.setQueryData(['me'], {
    alias: 'synthetic-patient',
    patient: { displayName: 'Test', onboardingCompletedAt, firstName },
  });
  client.setQueryData(['sessions'], []);
  await router.load();
  return renderToString(
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}

describe('patient dashboard', () => {
  it('keeps unfinished onboarding reachable without leaving the dashboard automatically', async () => {
    const html = await renderDashboard(null);
    expect(html).toContain('app-frame sona-patient-frame sona-dashboard');
    expect(html).toContain(', there.');
    expect(html).not.toContain('synthetic-patient');
    expect(html).not.toContain('logo-symbol');
    expect(html).toContain('aria-label="Open menu" aria-haspopup="dialog" aria-expanded="false"');
    expect(html).toContain('No active sessions');
    expect(html).toContain('Finish setting up Sona');
    expect(html).toMatch(/<a[^>]+href="\/onboarding"[^>]*>Continue setup/);
  });

  it('does not show the onboarding prompt once setup is complete', async () => {
    const html = await renderDashboard('2026-12-15T12:00:00Z', 'Ada');
    expect(html).toContain('No active sessions');
    expect(html).not.toContain('Continue setup');
    expect(html).toContain(', Ada.');
    expect(html).not.toContain('synthetic-patient');
  });
});
