import { topics, topicsInTrack, type Topic, type Track } from '../content';
import { topicCompletion, topicSealed, type Progress } from './progress';

export function trackCompletion(p: Progress, track: Track): number {
  const ts = topicsInTrack(track);
  if (!ts.length) return 0;
  return ts.reduce((sum, t) => sum + topicCompletion(p, t.id, t.objections.map((o) => o.id)), 0) / ts.length;
}

/** The lessons that have earned their seal. */
export const sealedIn = (p: Progress, lessons: Topic[] = topics): Topic[] => lessons.filter((t) => topicSealed(p, t.id, t.objections.map((o) => o.id)));

/** How many of a track's topics (sub-tracks included) have earned their seal. */
export function trackSeals(p: Progress, track: Track): { sealed: number; total: number } {
  const ts = topicsInTrack(track);
  return { sealed: sealedIn(p, ts).length, total: ts.length };
}
