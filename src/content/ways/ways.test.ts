import { describe, expect, it } from 'vitest';
import { topics } from '..';
import { OTHER_WAYS } from '.';
import { branches } from './branches';
import { foundations } from './foundations';
import { hindu } from './hindu';
import { islam } from './islam';
import { saints } from './saints';
import { witnesses } from './witnesses';

/** Every objection and its first comeback, with the full answer. */
const full = new Map(topics.flatMap((t) => t.objections.flatMap((o) => [
  [o.id, o.response] as const,
  ...(o.followUps ?? []).slice(0, 1).map((f) => [`${o.id}.0`, f.answer] as const),
])));

describe('the other ways of saying an answer', () => {
  it('are there for every objection and its first comeback, and for nothing else', () => {
    expect(Object.keys(OTHER_WAYS)).toEqual([...full.keys()]);
    expect([foundations, islam, branches, witnesses, saints, hindu].flatMap((x) => Object.keys(x)).length).toBe(full.size);
  });

  it('are short, and one of them asks something', () => {
    const bad = Object.entries(OTHER_WAYS).filter(([id, { short, ask }]) =>
      short.length > 190 || ask.length > 190 || short.length >= full.get(id)!.length || !ask.includes('?') || short === ask || /['"—]/.test(short + ask));
    expect(bad).toEqual([]);
  });

  it('are each said once', () => {
    const all = Object.values(OTHER_WAYS).flatMap((w) => [w.short, w.ask]);
    expect(all.filter((x, i) => all.indexOf(x) !== i)).toEqual([]);
  });
});
