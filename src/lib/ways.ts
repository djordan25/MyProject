import { OTHER_WAYS } from '../content/ways';
import { setting } from './setting';

/** The ways an answer can be said. */
export type Way = 'full' | 'short' | 'ask';
export const WAYS: { id: Way; label: string }[] = [{ id: 'full', label: 'Full' }, { id: 'short', label: 'Short' }, { id: 'ask', label: 'As a question' }];

/** The one chosen last, which the next answer opens in. */
export const way = setting<Way>('apologetics-way', WAYS.map((w) => w.id), 'full');

export const hasWays = (id: string): boolean => id in OTHER_WAYS;
/** An objection's answer said that way, or in full where it has no other. */
export const saidIn = (w: Way, id: string, full: string): string => (w === 'full' ? full : OTHER_WAYS[id]?.[w] ?? full);
