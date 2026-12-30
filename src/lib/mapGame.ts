import { trackForTopic } from '../content';
import { MAPS, PLACES, placeNamed, type Place } from '../content/maps';
import { FACTS } from '../content/placeFacts';
import { inUsa, layoutMap, onMap, type MapView } from './mapLayout';
import { shuffle } from './shuffle';

/** One question of "Where was it?": a place to be named from four, either marked on a lesson's map or told by what happened there. */
export interface MapQuestion {
  topicId: string;
  view: MapView;
  /** The place to be named. */
  target: Place;
  /** What the lesson says of it, where that is the question. Otherwise the place is marked. */
  clue?: string;
  /** What the lesson says of it, for once it is answered. */
  fact?: string;
  options: string[];
  /** Index into options. */
  answer: number;
}

/** Two places closer than this many map units cannot be told apart at the scale drawn. */
const TOO_CLOSE = 4;

const apart = (a: Place, b: Place, view: MapView): boolean => {
  const [p, q] = [onMap(a), onMap(b)];
  return Math.hypot(p.x - q.x, p.y - q.y) >= TOO_CLOSE * view.u;
};

/** The places on a lesson's map, if it has one. */
export const placesIn = (topicId: string): Place[] => (MAPS[topicId] ?? []).map(placeNamed).filter((p): p is Place => !!p);

/** What a lesson says happened at a place on its map. */
export const factOf = (topicId: string, place: Pick<Place, 'name'>): string | undefined => FACTS[topicId]?.[place.name];

/**
 * Asks for one place on a lesson's map, marked there or `told` by what the lesson says of it, and offers four names. The
 * wrong names are other places on the same map, so the choice is between places the lesson itself names, and where there
 * are too few of those, places from the same path. For a marked place they are far enough from it to be told apart.
 */
export function mapQuestion(topicId: string, target: Place, told = false, count = 4): MapQuestion {
  const places = placesIn(topicId);
  const view = layoutMap(places);
  const path = trackForTopic(topicId);
  const nearby = Object.keys(MAPS).filter((id) => trackForTopic(id) === path).flatMap(placesIn);
  const wrong: string[] = [];
  for (const p of [...shuffle(places), ...[...shuffle(nearby), ...shuffle(PLACES)].filter((x) => inUsa(x) === view.usa)]) {
    if (wrong.length === count - 1) break;
    if (p.name !== target.name && !wrong.includes(p.name) && (told || apart(p, target, view))) wrong.push(p.name);
  }
  const options = shuffle([target.name, ...wrong]);
  const fact = factOf(topicId, target);
  return { topicId, view, target, options, answer: options.indexOf(target.name), fact, ...(told && { clue: fact }) };
}
