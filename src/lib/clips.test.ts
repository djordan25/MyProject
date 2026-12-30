import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

/** An audio element that finishes each recording at once, and speech that does the same. */
class FakeAudio {
  static played: string[] = [];
  static now: FakeAudio;
  onended: (() => void) | null = null;
  onerror: (() => void) | null = null;
  onpause: (() => void) | null = null;
  paused = false;
  timer?: ReturnType<typeof setTimeout>;
  playbackRate = 1;
  defaultPlaybackRate = 1;
  constructor(public src = '') {
    FakeAudio.now = this;
  }
  pause() {}
  load() {}
  removeAttribute() {
    this.src = '';
  }
  play() {
    if (this.src.startsWith('blob:')) {
      FakeAudio.played.push(this.src);
      this.paused = false;
      // At its end a browser says that it is paused, and then that it is over.
      this.timer = setTimeout(() => {
        this.paused = true;
        this.onpause?.();
        this.onended?.();
      }, 5);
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

  it('stops when something outside the app pauses it, such as a call', async () => {
    vi.useFakeTimers();
    vi.stubGlobal('fetch', async () => found());
    const { speak } = await import('./speech');
    const cut = vi.fn();
    speak([{ text: 'One.' }, { text: 'Two.' }], { onCut: cut });
    await vi.advanceTimersByTimeAsync(2);
    FakeAudio.now.play = () => Promise.resolve();
    clearTimeout(FakeAudio.now.timer);
    FakeAudio.now.paused = true;
    FakeAudio.now.onpause?.();
    await vi.advanceTimersByTimeAsync(400);
    expect(cut).toHaveBeenCalledTimes(1);
    expect(FakeAudio.played).toHaveLength(1);
    vi.useRealTimers();
  });

  it('leaves nothing for the lock screen to start again, and can be stopped from there', async () => {
    const keys: Record<string, (() => void) | null> = {};
    vi.stubGlobal('navigator', { mediaSession: { setActionHandler: (what: string, go: (() => void) | null) => (keys[what] = go) } });
    vi.stubGlobal('fetch', async () => found());
    await read(['One.', 'Two.']);
    expect(FakeAudio.played).toHaveLength(2);
    expect(FakeAudio.now.src).toBe('');
    expect(keys).toEqual({ pause: null, stop: null });

    const { speak } = await import('./speech');
    const over = vi.fn();
    void speak([{ text: 'One.', pauseAfter: 200 }, { text: 'Two.', pauseAfter: 0 }], { onCut: over });
    await vi.waitFor(() => expect(FakeAudio.played).toHaveLength(3));
    keys.pause!();
    expect(over).toHaveBeenCalledOnce();
    expect(FakeAudio.now.src).toBe('');
    await new Promise((r) => setTimeout(r, 250));
    expect(FakeAudio.played).toHaveLength(3);
  });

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

  it('does not wait again at every line for downloads that stop halfway', async () => {
    const ask = vi.fn(async () => Object.assign(found(), { arrayBuffer: async () => { throw new DOMException('Too slow', 'TimeoutError'); } }));
    vi.stubGlobal('fetch', ask);
    await read(['One.', 'Two.', 'Three.']);
    expect(said).toEqual(['One.', 'Two.', 'Three.']);
    expect(ask).toHaveBeenCalledTimes(1);
  });
});
