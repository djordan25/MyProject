import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const copy = vi.hoisted(() => new Map<string, string>());
vi.mock('@capacitor/preferences', () => ({
  Preferences: {
    get: async ({ key }: { key: string }) => ({ value: copy.get(key) ?? null }),
    set: async ({ key, value }: { key: string; value: string }) => void copy.set(key, value),
    remove: async ({ key }: { key: string }) => void copy.delete(key),
    keys: async () => ({ keys: [...copy.keys()] }),
  },
}));

const KEY = 'apologetics-progress-v1';
let here: Record<string, string>;
let full: boolean;

/** Opens the app, as at a fresh start. */
async function open() {
  vi.resetModules();
  const { flush, mirrorStore, restoreStore } = await import('./storage');
  const { store } = await import('../lib/store');
  await restoreStore();
  mirrorStore();
  return { flush, store };
}

describe('the second copy of the progress', () => {
  beforeEach(() => {
    copy.clear();
    here = {};
    full = false;
    const calls = {
      getItem: (k: string) => here[k] ?? null,
      setItem: (k: string, v: string) => {
        if (full) throw new Error('No room');
        here[k] = v;
      },
      removeItem: (k: string) => void delete here[k],
    };
    // Object.keys(localStorage) lists what is saved.
    vi.stubGlobal('localStorage', new Proxy(calls, { ownKeys: () => Object.keys(here), getOwnPropertyDescriptor: () => ({ enumerable: true, configurable: true }) }));
  });
  afterEach(() => vi.unstubAllGlobals());

  it('brings back what the phone has cleared', async () => {
    const { flush, store } = await open();
    store.set(KEY, 'ten answers');
    await flush();
    here = {};
    expect((await open()).store.get(KEY)).toBe('ten answers');
  });

  it('wins when it is the later one, and not when it is the older one', async () => {
    let app = await open();
    app.store.set(KEY, 'ten answers');
    await app.flush();
    full = true;
    app.store.set(KEY, 'eleven answers');
    full = false;
    app.store.set('apologetics-theme', 'dark'); // there is room for this, and it must not make the older record look new
    await app.flush();
    expect(here[KEY]).toBe('ten answers');
    app = await open();
    expect(app.store.get(KEY)).toBe('eleven answers');

    app.store.set(KEY, 'twelve answers'); // closed before the copy was written
    expect(copy.get(KEY)).toBe('eleven answers');
    expect((await open()).store.get(KEY)).toBe('twelve answers');
  });

  it('trusts the web view on a phone that has no count yet', async () => {
    here = { [KEY]: 'new' };
    copy.set(KEY, 'old');
    expect((await open()).store.get(KEY)).toBe('new');
  });
});
