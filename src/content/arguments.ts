import type { Trap } from './argumentTraps';

/**
 * Arguments for "Build the argument" that the lessons make in running text, set out here in steps: premises, then the
 * conclusion, with three near misses for each step. Nothing here says more than the lesson it points to.
 */
export interface GameArgument {
  topicId: string;
  heading: string;
  steps: string[];
  /** One list of near misses per step, in the order of the steps. */
  traps: Trap[][];
}

export const MORE_ARGUMENTS: GameArgument[] = [];
