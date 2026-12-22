import { beforeEach, describe, expect, it, vi } from 'vitest';
import { topics } from '../content';
import { emptyProgress, localDate, type Progress } from './progress';
import { loadReminders, MAX_REMINDERS, planReminders, saveReminders } from './reminders';

const at = (y: number, m: number, d: number, h: number, min = 0) => new Date(y, m - 1, d, h, min).getTime();
const NOW = at(2026, 3, 2, 12);
const plan = (p: Partial<Progress> = {}, time = '19:00', now = NOW) => planReminders({ ...emptyProgress(), ...p }, null, time, now);

describe('practice reminders', () => {
  it('come daily for two weeks at the chosen time, then weekly', () => {
    const r = plan({}, '07:30', at(2026, 3, 2, 6));
    expect(r).toHaveLength(MAX_REMINDERS);
    expect(r.every((x) => x.at.getHours() === 7 && x.at.getMinutes() === 30)).toBe(true);
    const days = r.map((x) => Math.round((x.at.getTime() - r[0].at.getTime()) / 86400000));
    expect(days.slice(0, 14)).toEqual([...Array(14).keys()]);
    expect(days.slice(14)).toEqual([20, 27, 34, 41, 48, 55]);
  });

  it('keep to the same clock time when the clocks change', () => {
    vi.stubEnv('TZ', 'America/New_York');
    const now = at(2026, 3, 2, 6); // US clocks go forward on March 8, 2026
    expect(new Date(at(2026, 3, 12, 0)).getTimezoneOffset()).not.toBe(new Date(now).getTimezoneOffset());
    expect(plan({}, '19:00', now).every((x) => x.at.getHours() === 19)).toBe(true);
    vi.unstubAllEnvs();
  });

  it('skip today when the time has passed or the learner has already practiced', () => {
    expect(localDate(plan({}, '11:59')[0].at.getTime())).toBe('2026-03-03');
    expect(localDate(plan({}, '12:01')[0].at.getTime())).toBe('2026-03-02');
    expect(localDate(plan({ days: ['2026-03-02'] })[0].at.getTime())).toBe('2026-03-03');
  });

  it('mention a streak only while it is still alive', () => {
    const r = plan({ days: ['2026-02-28', '2026-03-01', '2026-03-02'], freezes: 0 });
    expect(r[0].body).toContain('3-day streak');
    expect(r[1].body).not.toContain('streak');
  });

  it('say how many reviews will be ready by then, and open today’s practice', () => {
    const o = topics[0].objections[0].id;
    const p = { drills: { [o]: 'got' as const }, review: { [o]: { due: at(2026, 3, 4, 9), streak: 1 } } };
    const r = plan(p);
    expect(r[0]).toMatchObject({ title: 'Time for today’s practice', path: '/' });
    expect(r[2]).toMatchObject({ title: '1 review ready', path: '/today' });
  });

  it('never name a lesson or a religion, since others may see a lock screen', () => {
    const drills = Object.fromEntries(topics.flatMap((t) => t.objections.map((o) => [o.id, 'review' as const])));
    for (const r of [...plan(), ...plan({ drills, days: ['2026-03-01', '2026-03-02'] })]) {
      const text = `${r.title} ${r.body}`;
      expect(text).not.toMatch(/islam|muslim|quran|christ|jesus|god|bible/i);
      for (const t of topics) expect(text).not.toContain(t.title);
    }
  });
});

describe('reminder settings', () => {
  const saved = new Map<string, string>();
  beforeEach(() => {
    saved.clear();
    vi.stubGlobal('localStorage', { getItem: (k: string) => saved.get(k) ?? null, setItem: (k: string, v: string) => saved.set(k, v), removeItem: (k: string) => saved.delete(k) });
  });

  it('are off until turned on, and are remembered', () => {
    expect(loadReminders()).toEqual({ on: false, time: '19:00', asked: false });
    saveReminders({ on: true, time: '06:45', asked: true });
    expect(loadReminders()).toEqual({ on: true, time: '06:45', asked: true });
  });

  it('survive a damaged record', () => {
    saved.set('apologetics-reminders', '{"on":true,"time":"99:99"}');
    expect(loadReminders()).toEqual({ on: true, time: '19:00', asked: false });
    saved.set('apologetics-reminders', 'nonsense');
    expect(loadReminders().on).toBe(false);
  });
});
