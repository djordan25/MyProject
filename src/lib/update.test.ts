import { afterEach, describe, expect, it, vi } from 'vitest';
import { clearsAfterAWeek } from './browser';

describe('a new version of the website', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('is loaded where nothing is lost by it, and not over a round or something unsaved', async () => {
    const reload = vi.fn();
    vi.stubGlobal('window', { location: { reload } });
    const { holdUpdate, isOutdated, takeUpdate, updateReady } = await import('./update');
    takeUpdate('/path');
    expect(isOutdated()).toBe(false);
    updateReady();
    // Opened from a round, which goes on when the learner goes back.
    takeUpdate('/topic/resurrection');
    takeUpdate('/practice');
    // It would lose what was typed.
    takeUpdate('/search');
    holdUpdate('conversation', true);
    takeUpdate('/progress');
    expect(reload).not.toHaveBeenCalled();
    holdUpdate('conversation', false);
    takeUpdate('/progress');
    expect(reload).toHaveBeenCalledTimes(1);
  });
});

describe('browsers that clear what a website has saved', () => {
  it('are Safari and those on an iPhone, unless the site is on the home screen', () => {
    const iPhone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) ';
    expect(clearsAfterAWeek(`${iPhone}Version/26.0 Mobile/15E148 Safari/604.1`, false)).toBe(true);
    expect(clearsAfterAWeek(`${iPhone}CriOS/140.0 Mobile/15E148 Safari/604.1`, false)).toBe(true);
    expect(clearsAfterAWeek(`${iPhone}Version/26.0 Mobile/15E148 Safari/604.1`, true)).toBe(false);
    expect(clearsAfterAWeek('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36', false)).toBe(false);
    expect(clearsAfterAWeek('Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0', false)).toBe(false);
  });
});
