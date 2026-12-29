import { describe, expect, it, vi } from 'vitest';
import { getTrack, tracks } from '../content';
import { clearAttempts, drawExam, examLength, examLessons, examNote, examStatus, loadAttempt, saveAttempt } from './exam';
import { bossNote, trackPath, type BossStep } from './path';
import { emptyProgress, progress, XP, type Progress } from './progress';

const section = (id: string) => id.replace(/:[^:]*$/, '');

describe('track exams', () => {
  it('covers every lesson of every track evenly, with about a third from memory and no repeats', () => {
    for (const track of tracks) {
      const lessons = examLessons(track);
      for (let k = 0; k < 5; k++) {
        const exam = drawExam(lessons);
        expect(exam, track.id).toHaveLength(examLength(lessons.length));
        expect(new Set(exam.map((x) => x.id)).size, track.id).toBe(exam.length);
        const per = lessons.map((t) => exam.filter((x) => x.topicId === t.id).length);
        expect(Math.min(...per), track.id).toBeGreaterThan(0);
        expect(Math.max(...per) - Math.min(...per), track.id).toBeLessThanOrEqual(1);
        const recall = exam.filter((x) => x.id.startsWith('recall:'));
        expect(recall.length, track.id).toBeGreaterThanOrEqual(3);
        expect(recall.length, track.id).toBeLessThanOrEqual(Math.round(exam.length / 3));
        // Two recall items on one section could give each other away.
        expect(new Set(recall.map((x) => section(x.id))).size, track.id).toBe(recall.length);
      }
    }
  });

  it('keeps the right answer when it draws a quiz question', () => {
    const lessons = examLessons(getTrack('foundations')!);
    const bank = new Map(lessons.flatMap((t) => t.quiz).map((q) => [q.id, q]));
    for (const x of drawExam(lessons)) {
      const q = bank.get(x.id);
      if (q && x.kind === 'choice') expect(x.options[x.answer]).toBe(q.options[q.answer]);
    }
  });

  it('opens when the whole path is cleared, and stays open once taken', () => {
    const track = getTrack('islam-sunni')!;
    const empty = emptyProgress();
    expect(examStatus(empty, track).state).toBe('locked');
    const quizBest = Object.fromEntries(examLessons(track).map((t) => [t.id, 1]));
    expect(examStatus({ ...empty, quizBest }, track)).toMatchObject({ state: 'locked', left: 1 });
    const bosses = Object.fromEntries(trackPath(empty, track).flat().flatMap((s) => (s.kind === 'boss' ? [[s.key, 1]] : [])));
    const done: Progress = { ...empty, quizBest, bosses };
    expect(examStatus(done, track).state).toBe('open');
    expect(examStatus({ ...empty, exams: { [track.id]: 0 } }, track).state).toBe('open');
    expect(examStatus({ ...done, exams: { [track.id]: 0.8 } }, track).state).toBe('cleared');
  });

  it('forgets every exam under way when progress is reset, and nothing else', () => {
    // As in a browser, what is saved shows as the store's own properties and its methods do not.
    const saved: Record<string, string> = Object.create({
      getItem: (k: string) => saved[k] ?? null, setItem: (k: string, v: string) => void (saved[k] = v), removeItem: (k: string) => void delete saved[k],
    });
    vi.stubGlobal('localStorage', saved);
    saved['apologetics-voice'] = 'f';
    for (const id of ['foundations', 'islam']) saveAttempt(id, { items: drawExam(examLessons(getTrack(id)!)), answers: [] });
    expect(loadAttempt('islam')?.answers).toEqual([]);
    clearAttempts();
    expect(Object.keys(saved)).toEqual(['apologetics-voice']);
    vi.unstubAllGlobals();
  });

  it('pays the pass bonus in full once, and keeps the best score', () => {
    const now = () => JSON.parse(progress.exportJson()) as Progress;
    progress.reset();
    progress.recordExam('t', 0.5, 15);
    expect(now().xp).toBe(15 * XP.quizCorrect);
    progress.recordExam('t', 0.9, 27);
    progress.recordExam('t', 0.8, 24);
    expect(now().xp).toBe(66 * XP.quizCorrect + XP.examPass + XP.examRepeat);
    expect(now().exams.t).toBe(0.9);
    progress.reset();
  });

  it('says what stands before it, what it holds and how it went, and so does a section challenge', () => {
    const foundations = getTrack('foundations')!;
    const steps = trackPath(emptyProgress(), foundations, null).flat();
    expect(examNote(emptyProgress(), foundations)).toBe(`${steps.length} steps to go`);
    const boss = (score: number) => bossNote(trackPath({ ...emptyProgress(), bosses: { 'foundations:0': score } }, foundations, null)[0].at(-1) as BossStep);
    expect([boss(0), boss(0.5), boss(0.9)]).toEqual(['Mixed objections from this section', 'Mixed objections from this section · best 50%', 'Passed · best 90%']);
    const p: Progress = {
      ...emptyProgress(),
      quizBest: Object.fromEntries(steps.flatMap((s) => (s.kind === 'topic' ? [[s.topic.id, 1]] : []))),
      bosses: Object.fromEntries(steps.flatMap((s) => (s.kind === 'boss' ? [[s.key, 1]] : []))),
    };
    expect(examNote({ ...p, bosses: { ...p.bosses, 'foundations:0': 0 } }, foundations)).toBe('1 step to go');
    expect(examNote(p, foundations)).toBe('30 questions, drawn from every lesson');
    expect(examNote({ ...p, exams: { foundations: 0.5 } }, foundations)).toBe('30 questions, drawn from every lesson · best 50%');
    expect(examNote({ ...p, exams: { foundations: 0.88 } }, foundations)).toBe('Passed · best 88%');
  });
});
