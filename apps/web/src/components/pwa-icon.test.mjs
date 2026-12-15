import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const publicAsset = (path) => new URL(`../../public${path}`, import.meta.url);
const manifest = JSON.parse(readFileSync(publicAsset('/manifest.webmanifest'), 'utf8'));
const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');

function pngSize(path) {
  const bytes = readFileSync(publicAsset(path));
  expect(bytes.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
  return `${bytes.readUInt32BE(16)}x${bytes.readUInt32BE(20)}`;
}

describe('installed Sona icons', () => {
  it('exposes the full-color launcher icons with separate maskable artwork', () => {
    expect(manifest.icons.map(({ sizes, purpose }) => [sizes, purpose])).toEqual([
      ['192x192', 'any'],
      ['512x512', 'any'],
      ['512x512', 'maskable'],
    ]);
    for (const { src, sizes, type } of manifest.icons) {
      expect(src).toMatch(/sona-app-(color|maskable)/);
      expect(type).toBe('image/png');
      expect(pngSize(src)).toBe(sizes);
    }
  });

  it('uses the color touch icon and keeps the flat browser favicon', () => {
    expect(html).toContain('rel="apple-touch-icon" href="/icons/sona-app-touch.png"');
    expect(pngSize('/icons/sona-app-touch.png')).toBe('180x180');
    expect(html).toContain('rel="icon" href="/icons/sona.svg"');
    expect(html).toContain('rel="icon" href="/favicon.ico"');
  });
});
