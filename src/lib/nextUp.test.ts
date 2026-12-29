import { describe, expect, it } from 'vitest';
import { getTrack, subtracksOf, topLevelTracks, tracks, type Track } from '../content';
import { nextIn, nextLink, nextUp } from './nextUp';
import { stepLink, trackPath } from './path';
import { AUDIENCES, pathTracks } from './profile';
import { emptyProgress, type Progress } from './progress';

const foundations = getTrack('foundations')!;
const islam = getTrack('islam')!;

/** Progress with the first `n` steps of a track cleared, and its exam passed if asked. */
function through(track: Track, n = Infinity, exam?: number): Progress {
  const steps = trackPath(emptyProgress(), track, null).flat().slice(0, n);
  return {
    ...emptyProgress(),
    quizBest: Object.fromEntries(steps.flatMap((s) => (s.kind === 'topic' ? [[s.topic.id, 1]] : []))),
    bosses: Object.fromEntries(steps.flatMap((s) => (s.kind === 'boss' ? [[s.key, 1]] : []))),
    exams: exam === undefined ? {} : { [track.id]: exam },
  };
}
const linkIn = (track: Track, p: Progress, audience: Parameters<typeof nextIn>[2] = 'skeptic') => {
  const next = nextIn(track, p, audience);
  return next && nextLink(next);
};

describe('the next step', () => {
  it('starts each learner where it matters most to them', () => {
    const p = emptyProgress();
    expect(nextUp(p, 'skeptic')?.track).toBe(foundations);
    expect(nextUp(p, 'muslim')?.track).toBe(islam);
    expect(nextLink(nextUp(p, 'doubts')!)).toBe('/topic/problem-of-evil');
  });

  it('goes through every lesson and challenge of a track to its exam, then on to the next track', () => {
    for (const track of tracks) {
      const steps = trackPath(emptyProgress(), track, null).flat();
      for (let n = 0; n < steps.length; n++) expect(linkIn(track, through(track, n)), track.id).toBe(stepLink(steps[n]));
      expect(linkIn(track, through(track)), track.id).toBe(`/exam/${track.id}`);
      expect(linkIn(track, through(track, Infinity, 0.5)), track.id).toBe(`/exam/${track.id}`);
      expect(linkIn(track, through(track, Infinity, 0.9)), track.id).toBeNull();
    }
    expect(nextUp(through(foundations, Infinity, 0.9), 'skeptic')?.track).toBe(islam);
  });

  it('goes on to the sub-tracks before it says that every step is cleared', () => {
    const done = (ts: Track[]): Progress => ts.map((t) => through(t, Infinity, 0.9)).reduce((a, b) => ({ ...a, quizBest: { ...a.quizBest, ...b.quizBest }, bosses: { ...a.bosses, ...b.bosses }, exams: { ...a.exams, ...b.exams } }));
    expect(nextUp(done(topLevelTracks), 'skeptic')?.track).toBe(subtracksOf(islam)[0]);
    expect(nextUp(done(tracks), 'skeptic')).toBeNull();
    for (const { id } of AUDIENCES) expect([...pathTracks(id)].sort((a, b) => a.id.localeCompare(b.id))).toEqual([...tracks].sort((a, b) => a.id.localeCompare(b.id)));
  });

  it('puts the hardest questions first for someone with doubts, each on the track it belongs to', () => {
    expect(linkIn(foundations, emptyProgress(), 'doubts')).toBe('/topic/problem-of-evil');
    expect(linkIn(foundations, { ...emptyProgress(), quizBest: { 'problem-of-evil': 1 } }, 'doubts')).toBe('/topic/hard-passages');
    expect(linkIn(islam, emptyProgress(), 'doubts')).toBe(linkIn(islam, emptyProgress(), 'skeptic'));
  });

  it('never points to something locked', () => {
    for (const { id: audience } of AUDIENCES)
      for (const track of tracks)
        for (let n = 0; n < trackPath(emptyProgress(), track, null).flat().length; n += 3) {
          const p = through(track, n);
          const next = linkIn(track, p, audience);
          expect(trackPath(p, track, audience).flat().find((s) => stepLink(s) === next)?.state, `${audience} ${track.id} ${n}`).toBe('open');
        }
  });
});
