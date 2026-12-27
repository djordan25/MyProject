import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

/** An audio element that finishes each recording at once, and speech that does the same. */
class FakeAudio {
  static played: string[] = [];
  onended: (() => void) | null = null;
  onerror: (() => void) | null = null;
  playbackRate = 1;
  defaultPlaybackRate = 1;
  constructor(public src = '') {}
  pause() {}
  play() {
    if (this.src.startsWith('blob:')) {
      FakeAudio.played.push(this.src);
      setTimeout(() => this.onended?.(), 5);
    }
    return Promise.resolve();
  }
}
const said: string[] = [];
const found = (body = 'sound') => new Response(body, { headers: { 'content-type': 'audio/mpeg' } });

async function read(texts: string[]) {
  const { speak } = await import('./speech');
  await new Promise<void>((resolve) => void speak(texts.map((text) => ({ text, pauseAfter: 0 })), { onEnd: resolve }));
}

describe('reading aloud from recordings', () => {
  beforeEach(() => {
    vi.resetModules();
    const saved = new Map<string, string>();
    vi.stubGlobal('localStorage', { getItem: (k: string) => saved.get(k) ?? null, setItem: (k: string, v: string) => saved.set(k, v), removeItem: (k: string) => saved.delete(k) });
    vi.stubGlobal('window', globalThis);
    FakeAudio.played = [];
    said.length = 0;
    let n = 0;
    vi.stubGlobal('Audio', FakeAudio);
    vi.stubGlobal('indexedDB', { open: () => { throw new Error('None here'); } });
    vi.stubGlobal('SpeechSynthesisUtterance', class { onend?: () => void; constructor(public text: string) {} });
    vi.stubGlobal('speechSynthesis', { getVoices: () => [], cancel: () => {}, addEventListener: () => {}, speak: (u: { text: string; onend?: () => void }) => { said.push(u.text); setTimeout(() => u.onend?.(), 1); } });
    vi.stubGlobal('URL', Object.assign(URL, { createObjectURL: () => `blob:${++n}`, revokeObjectURL: () => {} }));
  });
  afterEach(() => vi.unstubAllGlobals());

  it('plays each one in the chosen voice, asking for it once', async () => {
    const ask = vi.fn(async (_: string) => found());
    vi.stubGlobal('fetch', ask);
    const { READERS, setReader } = await import('./clips');
    await read(['One.', 'Two.', 'One.']);
    expect(FakeAudio.played).toHaveLength(3);
    expect(ask.mock.calls.map(([url]) => url).every((url) => /^voice\/philippa\/\w+\.mp3$/.test(url))).toBe(true);
    expect(ask).toHaveBeenCalledTimes(2);
    for (const r of READERS) {
      setReader(r.id);
      await read(['Three.']);
      expect(ask.mock.lastCall?.[0]).toMatch(new RegExp(`^voice/${r.id}/`));
    }
    expect(said).toEqual([]);
  });

  it('uses the device’s voice for those that are missing, and for a page sent in place of one', async () => {
    const answers = [new Response('', { status: 404 }), new Response('<html>', { headers: { 'content-type': 'text/html' } }), found()];
    vi.stubGlobal('fetch', async () => answers.shift());
    await read(['One.', 'Two.', 'Three.']);
    expect(said).toEqual(['One.', 'Two.']);
    expect(FakeAudio.played).toHaveLength(1);
  });

  it('asks again for one the server was too busy to send', async () => {
    const answers = [new Response('', { status: 503 }), found()];
    vi.stubGlobal('fetch', async () => answers.shift());
    await read(['One.']);
    await read(['One.']);
    expect(said).toEqual(['One.']);
    expect(FakeAudio.played).toHaveLength(1);
  });

  it('does not keep trying without a connection', async () => {
    const ask = vi.fn(async () => { throw new TypeError('Failed to fetch'); });
    vi.stubGlobal('fetch', ask);
    await read(['One.', 'Two.', 'Three.']);
    expect(said).toEqual(['One.', 'Two.', 'Three.']);
    expect(ask).toHaveBeenCalledTimes(1);
  });
});
