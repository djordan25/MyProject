import { MAPS, PLACES, placeNamed, type Place } from '../content/maps';
import { layoutMap, onMap, type MapView } from './mapLayout';
import { shuffle } from './shuffle';

/** One question of "Where was it?": a lesson's map with one place marked, to be named from four. */
export interface MapQuestion {
  topicId: string;
  view: MapView;
  /** The marked place. */
  target: Place;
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

/**
 * Marks one place on a lesson's map and offers four names. The wrong names are other places on the same map where
 * they are far enough from the marked one to be told apart, so the choice is between places the lesson itself names.
 */
export function mapQuestion(topicId: string, target: Place, count = 4): MapQuestion {
  const places = placesIn(topicId);
  const view = layoutMap(places);
  const wrong: string[] = [];
  for (const p of [...shuffle(places), ...shuffle(PLACES)]) {
    if (wrong.length === count - 1) break;
    if (p.name !== target.name && !wrong.includes(p.name) && apart(p, target, view)) wrong.push(p.name);
  }
  const options = shuffle([target.name, ...wrong]);
  return { topicId, view, target, options, answer: options.indexOf(target.name) };
}
