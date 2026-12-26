import { describe, expect, it } from 'vitest';
import { ICONS } from './iconRegistry';
import { iconFor } from './icons';
import { tracks, topics } from '../content';

const sources = import.meta.glob<string>(['../**/*.tsx'], { query: '?raw', import: 'default', eager: true });
const everything = import.meta.glob<string>(['../**/*.{ts,tsx}', '!./iconRegistry.ts'], { query: '?raw', import: 'default', eager: true });

describe('icon registry', () => {
  it('has every icon a topic or track maps to', () => {
    for (const t of [...topics, ...tracks]) expect(ICONS[iconFor(t.icon)], `${t.id} → ${iconFor(t.icon)}`).toBeDefined();
  });

  it('has every icon named in the pages and components', () => {
    expect(Object.keys(sources).length).toBeGreaterThan(40);
    for (const [file, text] of Object.entries(sources)) {
      for (const [, one, expr, prop] of text.matchAll(/<EdIcon\s[^>]*?name=(?:"([^"]+)"|\{([^}]*)\})|\bicon: '([^']+)'/g)) {
        const names = one ?? prop ? [one ?? prop] : [...expr.matchAll(/'([A-Z][A-Za-z0-9]+)'/g)].map((m) => m[1]);
        for (const n of names) expect(ICONS[n], `${file}: ${n}`).toBeDefined();
      }
    }
  });

  it('has none that nothing uses', () => {
    const code = Object.values(everything).join('\n');
    for (const name of Object.keys(ICONS)) expect(code, name).toMatch(new RegExp(`['"]${name}['"]`));
  });
});
