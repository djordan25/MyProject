import { branches } from './branches';
import { foundations } from './foundations';
import { hindu } from './hindu';
import { islam } from './islam';
import { saints } from './saints';
import { witnesses } from './witnesses';

/** The same answer said in other ways. Nothing is claimed here that the full answer does not say, so it needs no sources of its own. */
export interface OtherWays {
  /** A sentence or two in everyday words, easy to remember. */
  short: string;
  /** A question to ask back, which leads to the same point. */
  ask: string;
}

/** By the id of the objection, or of its first comeback: `tr-rel-1`, `tr-rel-1.0`. The comebacks after those are only met in a long conversation. */
export const OTHER_WAYS: Record<string, OtherWays> = { ...foundations, ...islam, ...branches, ...witnesses, ...saints, ...hindu };
