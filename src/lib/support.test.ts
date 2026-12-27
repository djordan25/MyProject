import { describe, expect, it } from 'vitest';
import { ASK_AFTER_DAYS, ASK_EVERY_DAYS, ICONS, loadSupport, mayAsk, PLANS, saveSupport, TIP_IDS, type SupportState } from './support';

const DAY = 24 * 60 * 60 * 1000;
const NOW = new Date(2027, 0, 15).getTime();
const fresh: SupportState = { supporter: false, icon: 'IconDefault', asked: 0, never: false };

describe('the invitation to support the app', () => {
  it('waits until the app has been used for a while', () => {
    expect(mayAsk(fresh, 0, NOW)).toBe(false);
    expect(mayAsk(fresh, ASK_AFTER_DAYS - 1, NOW)).toBe(false);
    expect(mayAsk(fresh, ASK_AFTER_DAYS, NOW)).toBe(true);
  });

  it('is rare once shown', () => {
    const shown = { ...fresh, asked: NOW };
    expect(mayAsk(shown, 50, NOW + DAY)).toBe(false);
    expect(mayAsk(shown, 50, NOW + (ASK_EVERY_DAYS - 1) * DAY)).toBe(false);
    expect(mayAsk(shown, 50, NOW + ASK_EVERY_DAYS * DAY)).toBe(true);
  });

  it('never comes back once declined for good, and never shows to a Supporter', () => {
    expect(mayAsk({ ...fresh, never: true }, 500, NOW)).toBe(false);
    expect(mayAsk({ ...fresh, supporter: true }, 500, NOW)).toBe(false);
  });
});

describe('what is saved', () => {
  it('keeps a change and gives it back', () => {
    saveSupport({ never: true, icon: 'IconGold' });
    expect(loadSupport()).toMatchObject({ never: true, icon: 'IconGold', supporter: false });
    saveSupport(fresh);
  });
});

describe('the products', () => {
  it('have names both stores accept, with none used twice', () => {
    const ids = [...TIP_IDS, ...PLANS.map((p) => p.ios), ...PLANS.map((p) => p.id)];
    for (const id of ids) expect(id).toMatch(/^[a-z][a-z0-9_]*$/);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('start from the app’s own icon', () => {
    expect(ICONS[0].id).toBe('IconDefault');
    expect(new Set(ICONS.map((i) => i.id)).size).toBe(ICONS.length);
  });
});
