import { useSyncExternalStore } from 'react';
import { store } from './store';
import { getTopic, subtracksOf, topLevelTracks, topicsInTrack, type Topic, type Track } from '../content';

/** Who the learner is preparing to talk with; shapes the order of tracks, topics and daily practice. */
export type Audience = 'skeptic' | 'muslim' | 'witness' | 'saint' | 'hindu' | 'doubts' | 'all';

/** `track` is the one that is put first. Those with one are a friend of another faith, and are chosen together under that name. */
export const AUDIENCES: { id: Audience; label: string; detail: string; focus: string; track?: string }[] = [
  { id: 'skeptic', label: 'A skeptical friend', detail: 'Starts with truth, God and the Bible.', focus: 'a skeptical friend' },
  { id: 'muslim', label: 'A Muslim friend or coworker', detail: 'Starts with Islam, then the foundations.', focus: 'a Muslim friend or coworker', track: 'islam' },
  { id: 'witness', label: 'A Jehovah’s Witness', detail: 'Starts with the people at your door.', focus: 'a Jehovah’s Witness', track: 'witnesses' },
  { id: 'saint', label: 'A Latter-day Saint (Mormon)', detail: 'Starts with who they are and Joseph Smith.', focus: 'a Latter-day Saint', track: 'saints' },
  { id: 'hindu', label: 'A Hindu friend or coworker', detail: 'Starts with who they are and what they read.', focus: 'a Hindu friend or coworker', track: 'hindus' },
  { id: 'doubts', label: 'My own questions and doubts', detail: 'Starts with suffering and hard passages.', focus: 'your own questions and doubts' },
  { id: 'all', label: 'Anyone who asks', detail: 'Not sure yet? Every lesson, in order.', focus: 'anyone who asks' },
];

/** Topics to put first for someone working through their own doubts. */
export const DOUBTS_FIRST = ['problem-of-evil', 'hard-passages', 'existence-of-god', 'resurrection', 'reliability-of-scripture'];

const KEY = 'apologetics-audience';

function load(): Audience | null {
  const v = store.get(KEY);
  return AUDIENCES.some((a) => a.id === v) ? (v as Audience) : null;
}

let audience = load();
const listeners = new Set<() => void>();

export function setAudience(a: Audience): void {
  audience = a;
  store.set(KEY, a);
  listeners.forEach((l) => l());
}

if (typeof window !== 'undefined') {
  // Another tab may change it.
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY && e.key !== null) return;
    audience = load();
    listeners.forEach((l) => l());
  });
}

/** The current choice, for code outside React. */
export const getAudience = (): Audience | null => audience;

/** The learner's choice, or null before they have made one. */
export function useAudience(): Audience | null {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => audience,
  );
}

/** Top-level tracks, the one that matters most for this audience first. */
export function orderedTracks(a: Audience | null): Track[] {
  const first = AUDIENCES.find((x) => x.id === a)?.track;
  if (!first) return topLevelTracks;
  return [...topLevelTracks.filter((t) => t.id === first), ...topLevelTracks.filter((t) => t.id !== first)];
}

/** Every track in the order the path takes them: the main ones, and after them their sub-tracks. */
export const pathTracks = (a: Audience | null): Track[] => [...orderedTracks(a), ...orderedTracks(a).flatMap(subtracksOf)];

/** Every topic in the order this audience should meet them. */
export function orderedTopics(a: Audience | null): Topic[] {
  const all = orderedTracks(a).flatMap((t) => topicsInTrack(t));
  if (a !== 'doubts') return all;
  const first = DOUBTS_FIRST.map((id) => getTopic(id)).filter((t): t is Topic => Boolean(t));
  return [...first, ...all.filter((t) => !DOUBTS_FIRST.includes(t.id))];
}
