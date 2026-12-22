import type { Audience } from './profile';
import { currentStreak, localDate, type Progress } from './progress';
import { buildSession, reviewsIn } from './session';
import { store } from './store';

/** Daily practice reminders in the phone app. The phone shows them itself, so they need no server and no connection. */
export interface ReminderSettings {
  on: boolean;
  /** Local time, HH:MM. */
  time: string;
  /** Whether the learner has been offered reminders, so that they are not offered twice. */
  asked: boolean;
}

export interface Reminder {
  at: Date;
  title: string;
  body: string;
  /** The page a tap opens. */
  path: string;
}

const KEY = 'apologetics-reminders';
const DEFAULTS: ReminderSettings = { on: false, time: '19:00', asked: false };
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

export function loadReminders(): ReminderSettings {
  try {
    const s = { ...DEFAULTS, ...JSON.parse(store.get(KEY) ?? '{}') } as ReminderSettings;
    return { on: s.on === true, asked: s.asked === true, time: TIME.test(s.time) ? s.time : DEFAULTS.time };
  } catch {
    return DEFAULTS;
  }
}

export const saveReminders = (s: ReminderSettings): void => store.set(KEY, JSON.stringify(s));

/** Every day for two weeks, then once a week for six more: someone who has stopped should not be nagged daily. */
const DAILY = 14;
const WEEKLY = 6;
export const MAX_REMINDERS = DAILY + WEEKLY;

/**
 * The reminders to leave waiting on the phone, worked out as if the learner did not open the app again. They are
 * replaced each time the learner practices. Today's is left out once they have practiced today. The wording never names
 * a lesson or a religion, because other people can see a lock screen.
 */
export function planReminders(p: Progress, audience: Audience | null, time: string, now = Date.now()): Reminder[] {
  const [h, m] = time.split(':').map(Number);
  const today = new Date(now);
  const days = [...Array.from({ length: DAILY }, (_, i) => i), ...Array.from({ length: WEEKLY }, (_, i) => DAILY + 7 * (i + 1) - 1)];
  return days.flatMap((d): Reminder[] => {
    const at = new Date(today.getFullYear(), today.getMonth(), today.getDate() + d, h, m);
    if (at.getTime() <= now || p.days.includes(localDate(at.getTime()))) return [];
    if (d >= DAILY) return [{ at, title: 'Pick up where you left off', body: 'Your place is saved. A few minutes is enough.', path: '/' }];
    const session = buildSession(p, audience, at.getTime());
    const reviews = reviewsIn(session);
    const streak = currentStreak(p, at.getTime());
    const keep = streak >= 2 ? ` It keeps your ${streak}-day streak going.` : '';
    return [
      reviews
        ? { at, title: `${reviews} review${reviews === 1 ? '' : 's'} ready`, body: `About ${session.minutes} minute${session.minutes === 1 ? '' : 's'} keeps your answers fresh.${keep}`, path: '/today' }
        : { at, title: 'Time for today’s practice', body: `A few minutes keeps you moving.${keep}`, path: '/' },
    ];
  });
}
