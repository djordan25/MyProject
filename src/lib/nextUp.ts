import { getTopic, trackForTopic, type Topic, type Track } from '../content';
import { examStatus } from './exam';
import { nextStep, stepLink, topicCleared, type BossStep } from './path';
import { DOUBTS_FIRST, orderedTracks, type Audience } from './profile';
import type { Progress } from './progress';

/** Where the learner has got to: a lesson, a section challenge or a track's final exam. */
export type NextUp =
  | { kind: 'topic'; topic: Topic; track: Track }
  | { kind: 'boss'; step: BossStep; track: Track }
  | { kind: 'exam'; track: Track };

/** The next thing to do in one track, or null when it is finished. Someone working through their own doubts meets the hardest questions first. */
export function nextIn(track: Track, p: Progress, audience: Audience | null): NextUp | null {
  const hard = audience === 'doubts' ? DOUBTS_FIRST.filter((id) => trackForTopic(id) === track).map((id) => getTopic(id)!).find((t) => !topicCleared(p, t)) : undefined;
  if (hard) return { kind: 'topic', topic: hard, track };
  const step = nextStep(p, track);
  if (step?.kind === 'topic') return { kind: 'topic', topic: step.topic, track };
  if (step) return { kind: 'boss', step, track };
  return examStatus(p, track).state === 'open' ? { kind: 'exam', track } : null;
}

/** The next thing on the learner's path, in the first track with something left to do, or null when every track is finished. */
export function nextUp(p: Progress, audience: Audience | null): NextUp | null {
  for (const track of orderedTracks(audience)) {
    const next = nextIn(track, p, audience);
    if (next) return next;
  }
  return null;
}

export const nextLink = (n: NextUp): string => (n.kind === 'topic' ? `/topic/${n.topic.id}` : n.kind === 'boss' ? stepLink(n.step) : `/exam/${n.track.id}`);
