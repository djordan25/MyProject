import { getTopic, type Topic, type Track } from '../content';
import { examStatus } from './exam';
import { nextStep, topicCleared, type PathStep } from './path';
import { DOUBTS_FIRST, orderedTracks, type Audience } from './profile';
import type { Progress } from './progress';

/** Where the learner has got to: a lesson, a section challenge or a track's final exam. */
export type NextUp =
  | { kind: 'topic'; topic: Topic; track?: Track }
  | { kind: 'boss'; step: Extract<PathStep, { kind: 'boss' }>; track: Track }
  | { kind: 'exam'; track: Track };

/**
 * The next thing on the learner's path, or null when every track is finished. Someone working through their own doubts
 * meets the hardest questions first; everyone else takes the first track with something left to do.
 */
export function nextUp(p: Progress, audience: Audience | null): NextUp | null {
  if (audience === 'doubts') {
    const topic = DOUBTS_FIRST.map((id) => getTopic(id)).find((t) => t && !topicCleared(p, t));
    if (topic) return { kind: 'topic', topic };
  }
  for (const track of orderedTracks(audience)) {
    const step = nextStep(p, track);
    if (step?.kind === 'topic') return { kind: 'topic', topic: step.topic, track };
    if (step) return { kind: 'boss', step, track };
    if (examStatus(p, track).state === 'open') return { kind: 'exam', track };
  }
  return null;
}
