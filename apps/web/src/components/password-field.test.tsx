import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { PasswordField } from './password-field';

describe('password visibility control', () => {
  it.each([
    ['Password', 'current-password'],
    ['New password', 'new-password'],
  ])('starts hidden for %s and does not add a submit button', (label, autoComplete) => {
    const html = renderToStaticMarkup(
      <PasswordField label={label} name="password" autoComplete={autoComplete} required minLength={12} />,
    );
    const input = html.match(/<input[^>]+>/)?.[0];
    const id = input?.match(/id="([^"]+)"/)?.[1];
    const control = html.match(/<button[^>]+>/)?.[0];

    expect(input).toContain('type="password"');
    expect(input).toContain('name="password"');
    expect(input).toContain(`autoComplete="${autoComplete}"`);
    expect(input).toContain('minLength="12"');
    expect(id).toBeTruthy();
    expect(html).toContain(`for="${id}">${label}</label>`);
    expect(control).toContain('type="button"');
    expect(control).toContain('aria-label="Show password"');
    expect(control).toContain(`aria-controls="${id}"`);
  });
});
