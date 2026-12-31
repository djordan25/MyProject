import { describe, expect, it } from 'vitest';
import { getTopic, topics, type Topic } from '.';
import { CHARTS } from './charts';
import { GAME_ONLY, MAPS, PLACES, ROUTES, placeNamed } from './maps';
import { FACTS } from './placeFacts';
import { inUsa, layoutMap, onMap } from '../lib/mapLayout';
import { placeVisuals } from '../lib/lessonSteps';
import { mapQuestion, placesIn } from '../lib/mapGame';

const textOf = (t: Topic): string => JSON.stringify(t);

describe('lesson maps', () => {
  it('shows only places the lesson itself names', () => {
    for (const [id, names] of Object.entries(MAPS)) {
      const topic = getTopic(id);
      expect(topic, id).toBeDefined();
      expect(names.length, id).toBeGreaterThanOrEqual(3);
      const text = textOf({ ...topic!, quiz: [] });
      for (const name of names) {
        const place = placeNamed(name);
        expect(place, name).toBeDefined();
        expect([name, ...(place!.also ?? [])].some((n) => new RegExp(`${n}(?![a-z])`).test(text)), `${id}: ${name}`).toBe(true);
      }
    }
  });

  it('keeps every place inside the drawn region, and every route between places on its map', () => {
    for (const p of PLACES) {
      const [south, north, west, east] = inUsa(p) ? [28, 47, -96, -68] : [2, 60, -4, 90];
      expect(p.lat, p.name).toBeGreaterThan(south);
      expect(p.lat, p.name).toBeLessThan(north);
      expect(p.lon, p.name).toBeGreaterThan(west);
      expect(p.lon, p.name).toBeLessThan(east);
    }
    // The United States has a drawing of its own, so a lesson's places are either all there or none.
    for (const [id, names] of Object.entries(MAPS)) expect(new Set(names.map((n) => inUsa(placeNamed(n)!))).size, id).toBe(1);
    for (const [id, r] of Object.entries(ROUTES)) {
      expect(MAPS[id]).toContain(r.from);
      expect(MAPS[id]).toContain(r.to);
    }
  });

  it('says what happened only at places on the lesson’s map, in one sentence that does not give the name away', () => {
    for (const [id, facts] of Object.entries(FACTS)) {
      for (const [name, fact] of Object.entries(facts)) {
        expect(MAPS[id], id).toContain(name);
        for (const n of [name, ...(placeNamed(name)!.also ?? [])]) expect(fact, `${id}: ${name}`).not.toContain(n);
        expect(fact, name).toMatch(/^[A-Z‘“].*[.”]$/);
        expect(fact.length, fact).toBeLessThanOrEqual(110);
        expect(fact).not.toMatch(/['"]/);
      }
      expect(new Set(Object.values(facts)).size, id).toBe(Object.keys(facts).length);
    }
  });

  it('leaves the map off a lesson that names its places only in passing', () => {
    for (const id of GAME_ONLY) for (const name of MAPS[id]) expect(FACTS[id][name], `${id}: ${name}`).toBeDefined();
    for (const t of topics) expect(placeVisuals(t).map !== undefined, t.id).toBe(t.id in MAPS && !GAME_ONLY.includes(t.id));
  });

  it('frames all the places and keeps their numbered badges apart', () => {
    for (const [id, names] of Object.entries(MAPS)) {
      const v = layoutMap(names.map((n) => placeNamed(n)!));
      for (const p of v.pins) {
        expect(p.x, id).toBeGreaterThan(v.x);
        expect(p.x, id).toBeLessThan(v.x + v.w);
        expect(p.y, id).toBeGreaterThan(v.y);
        expect(p.y, id).toBeLessThan(v.y + v.h);
      }
      for (let i = 0; i < v.pins.length; i++) {
        for (let j = i + 1; j < v.pins.length; j++) {
          expect(Math.hypot(v.pins[i].bx - v.pins[j].bx, v.pins[i].by - v.pins[j].by), `${id}: ${v.pins[i].place.name}/${v.pins[j].place.name}`).toBeGreaterThan(6 * v.u);
        }
      }
    }
  });
});

describe('comparison charts', () => {
  it('rests every row on words found in the lesson it names', () => {
    for (const chart of CHARTS) {
      for (const id of chart.topics) expect(getTopic(id), `${chart.id}: ${id}`).toBeDefined();
      for (const row of chart.rows) {
        const topic = getTopic(row.topicId);
        expect(topic, row.topicId).toBeDefined();
        if ('also' in row && row.also) expect(JSON.stringify(topic).includes(row.also), `${chart.id}: ${row.label}`).toBe(true);
        const found = [...topic!.lesson.flatMap((s) => s.body), ...topic!.objections.map((o) => o.response), textOf(topic!)].some((t) => t.includes(row.quote));
        expect(found, `${chart.id}: ${row.label}`).toBe(true);
      }
      if (chart.kind === 'gap') for (const r of chart.rows) expect(r.from <= r.to && r.to <= chart.max, r.label).toBe(true);
    }
  });
});

describe('where was it?', () => {
  const every = Object.keys(MAPS).flatMap((id) => placesIn(id).map((target) => ({ id, target })));

  it('can ask for every place on a lesson map, among four distinct names', () => {
    for (const { id, target } of every) {
      for (let n = 0; n < 8; n++) {
        const q = mapQuestion(id, target);
        expect(MAPS[id]).toContain(q.target.name);
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.options[q.answer]).toBe(target.name);
      }
    }
  });

  it('never offers a place too near the marked one to be told from it', () => {
    for (const { id, target } of every) {
      for (let n = 0; n < 8; n++) {
        const q = mapQuestion(id, target);
        for (const name of q.options.filter((o) => o !== target.name)) {
          const [a, b] = [onMap(placeNamed(name)!), onMap(target)];
          expect(Math.hypot(a.x - b.x, a.y - b.y) / q.view.u, `${id}: ${name}/${target.name}`).toBeGreaterThanOrEqual(4);
        }
      }
    }
  });
});
