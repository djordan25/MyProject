import { useSyncExternalStore } from 'react';
import { store } from './store';

/**
 * Supporting the app, which is free: a one-time tip, or a Supporter plan that renews. Phone app only, because both are
 * bought through the phone's own store. Nothing in the app is locked; a Supporter may choose another home-screen icon.
 *
 * The names below must match the products made in App Store Connect and in the Google Play Console (see the README).
 */
export const TIP_IDS = ['tip_1', 'tip_2', 'tip_3', 'tip_4'];

export type PlanId = 'monthly' | 'yearly';
/** On iPhone each plan is a product of its own. On Android both are base plans of the one subscription. */
export const PLANS: { id: PlanId; ios: string; every: string }[] = [
  { id: 'monthly', ios: 'supporter_monthly', every: 'a month' },
  { id: 'yearly', ios: 'supporter_yearly', every: 'a year' },
];
export const ANDROID_PLAN_PRODUCT = 'supporter';

/** Home-screen icons. The ids are the names of the icon sets in both phone projects; the first is the app's own. */
export const ICONS = [
  { id: 'IconDefault', name: 'Seal', bg: '#c74c3d', mark: '#ffffff' },
  { id: 'IconPaper', name: 'Paper', bg: '#f8fafd', mark: '#c74c3d' },
  { id: 'IconNight', name: 'Night', bg: '#0e1216', mark: '#e0624f' },
  { id: 'IconGold', name: 'Gold', bg: '#0e1216', mark: '#d9b24c' },
] as const;
export type IconId = (typeof ICONS)[number]['id'];

export interface SupportState {
  /** Whether a Supporter plan was running when the store was last asked. Kept so the page is right at once, and offline. */
  supporter: boolean;
  icon: IconId;
  /** When the invitation at the end of a round was last shown; 0 if never. */
  asked: number;
  /** The learner asked not to be invited again. */
  never: boolean;
}

const KEY = 'apologetics-support';
const DEFAULTS: SupportState = { supporter: false, icon: 'IconDefault', asked: 0, never: false };

function read(): SupportState {
  try {
    const s = { ...DEFAULTS, ...JSON.parse(store.get(KEY) ?? '{}') } as SupportState;
    return {
      supporter: s.supporter === true,
      icon: ICONS.some((i) => i.id === s.icon) ? s.icon : DEFAULTS.icon,
      asked: Number.isFinite(s.asked) && s.asked > 0 ? s.asked : 0,
      never: s.never === true,
    };
  } catch {
    return DEFAULTS;
  }
}

let state = read();
const watchers = new Set<() => void>();

export const loadSupport = (): SupportState => state;

export function saveSupport(change: Partial<SupportState>): void {
  state = { ...state, ...change };
  store.set(KEY, JSON.stringify(state));
  watchers.forEach((w) => w());
}

const watch = (w: () => void) => {
  watchers.add(w);
  return () => void watchers.delete(w);
};
export const useSupport = (): SupportState => useSyncExternalStore(watch, loadSupport);

const DAY = 24 * 60 * 60 * 1000;
/** Nobody is invited before they have practiced on this many days: the app should have been of use first. */
export const ASK_AFTER_DAYS = 10;
/** And then no more than once in this many days. */
export const ASK_EVERY_DAYS = 90;

/** Whether the end of a round may carry the invitation. Never for a Supporter, and never again once declined for good. */
export const mayAsk = (s: SupportState, daysPracticed: number, now = Date.now()): boolean =>
  !s.supporter && !s.never && daysPracticed >= ASK_AFTER_DAYS && (s.asked === 0 || now - s.asked >= ASK_EVERY_DAYS * DAY);
