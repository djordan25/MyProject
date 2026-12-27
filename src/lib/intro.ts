import { currentProgress } from './progress';
import { store } from './store';

const KEY = 'apologetics-intro';

/** Whether to show how the app works before the first cards: once, and never to someone who has practiced already. */
export const introDue = (): boolean => store.get(KEY) === null && currentProgress().days.length === 0;
export const introSeen = (): void => store.set(KEY, 'seen');
