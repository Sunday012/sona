import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { LandingPage } from './landing';

describe('Sona onboarding entry points', () => {
  it('keeps the desktop landing and routes both Get Started buttons to onboarding', async () => {
    const root = createRootRoute();
    const routeTree = root.addChildren([
      createRoute({ getParentRoute: () => root, path: '/', component: LandingPage }),
      createRoute({ getParentRoute: () => root, path: '/onboarding' }),
      createRoute({ getParentRoute: () => root, path: '/app' }),
      createRoute({ getParentRoute: () => root, path: '/sign-in' }),
      createRoute({ getParentRoute: () => root, path: '/create-account' }),
    ]);
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ['/'] }),
    });
    await router.load();

    const markup = renderToString(<RouterProvider router={router} />);
    expect(markup).not.toContain('Someone to talk to.');
    expect(markup).toMatch(/class="sona-mobile-welcome__brand"[^>]*>.*?<h1[^>]+>Sona<\/h1>/);
    expect(markup).toContain('width="96" height="96"');
    expect(markup.indexOf('sona-mobile-welcome__brand')).toBeLessThan(
      markup.indexOf('sona-mobile-welcome__reveal'),
    );
    expect(markup).toContain('Feel better, sooner with someone who');
    const header = markup.match(/<header class="public-header">.*?<\/header>/)?.[0];
    const desktopMark = header?.match(/aria-label="Sona home"[^>]*><img src="([^"]+)"/)?.[1];
    const mobileMark = markup.match(/class="sona-mobile-welcome__art" src="([^"]+)"/)?.[1];
    expect(desktopMark).toBeTruthy();
    expect(desktopMark).toBe(mobileMark);
    expect(header).not.toContain('logo-symbol');
    expect(markup).toMatch(/<a[^>]+href="\/onboarding"[^>]*>Get Started<\/a>/);
    expect(markup).toMatch(/<a[^>]+href="\/onboarding"[^>]*>Get started<\/a>/);
    expect(markup).toMatch(/<a[^>]+href="\/sign-in"[^>]*>Sign in<\/a>/);
    expect(markup).toContain('Find your way to talk.');
    expect(markup).toContain('Support in three gentle steps.');
    expect(markup).toContain('Questions you might have.');
    expect(markup.match(/<details>/g)).toHaveLength(4);
    expect(markup).toMatch(/<a href="#faq">FAQ<\/a>/);
    for (const section of ['why-sona', 'how-it-works', 'safety', 'faq']) {
      expect(markup.match(new RegExp('id="' + section + '"', 'g'))).toHaveLength(1);
    }
    expect(markup).not.toContain('I already have a Sona ID');
  });
});
