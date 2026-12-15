import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { CreateAccountPage, SignInPage } from '../pages/auth';
import { AuthLayout } from './layout';

function Placeholder() {
  return (
    <AuthLayout eyebrow="Account security" title="Protect your account" description="Use your email.">
      <button>Continue</button>
    </AuthLayout>
  );
}

async function renderRoute(path: string) {
  const root = createRootRoute();
  const routes = [
    createRoute({ getParentRoute: () => root, path: '/' }),
    createRoute({ getParentRoute: () => root, path: '/onboarding' }),
    createRoute({ getParentRoute: () => root, path: '/create-account', component: CreateAccountPage }),
    createRoute({ getParentRoute: () => root, path: '/sign-in', component: SignInPage }),
    createRoute({ getParentRoute: () => root, path: '/verify-email', component: Placeholder }),
    createRoute({ getParentRoute: () => root, path: '/reset-password', component: Placeholder }),
  ];
  const router = createRouter({
    routeTree: root.addChildren(routes),
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  await router.load();
  return renderToString(
    <QueryClientProvider client={new QueryClient()}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}

describe('Sona account layout', () => {
  it('renders signup in the new shell without dropping the required fields or onboarding return link', async () => {
    const html = await renderRoute('/create-account');
    expect(html).toContain('class="sona-account"');
    expect(html).toContain('<h1 id="sona-account-title">Create your <em>private account</em></h1>');
    const back = html.match(/<a[^>]*class="sona-account__back"[^>]*>/)?.[0];
    expect(back).toContain('href="/onboarding"');
    expect(back).toContain('aria-label="Back to onboarding"');
    for (const field of ['fullName', 'email', 'dateOfBirth', 'countryCode', 'password', 'terms']) {
      expect(html).toContain(`name="${field}"`);
    }
    expect(html).toContain('Create my account');
  });

  it('keeps email and password inputs on sign-in', async () => {
    const html = await renderRoute('/sign-in');
    expect(html).toContain('class="sona-account"');
    expect(html).toContain('autoComplete="current-password"');
    expect(html).toContain('name="email"');
    expect(html).toContain('Back to Sona home');
  });

  it.each([
    ['/verify-email', '/create-account', 'Back to create account'],
    ['/reset-password', '/sign-in', 'Back to sign in'],
  ])('shows the matching back destination on %s', async (path, to, label) => {
    const html = await renderRoute(path);
    expect(html).toContain('class="sona-account"');
    const back = html.match(/<a[^>]*class="sona-account__back"[^>]*>/)?.[0];
    expect(back).toContain(`href="${to}"`);
    expect(back).toContain(`aria-label="${label}"`);
  });
});
