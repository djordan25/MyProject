import { topics } from '../content';
import { rootOf } from './cards';
import { topicCleared } from './path';
import { BOSS_PASS, currentStreak, EXAM_PASS, objectionScore, topicSealed, type Progress } from './progress';

/**
 * Awards mark something the learner can now do, never time spent or cards swiped. There are few of them, each is earned
 * once, and none is random.
 */
export interface Award {
  id: string;
  title: string;
  /** Said when it is earned. */
  earned: string;
  /** Said before then. */
  task: string;
  of: number;
  /** How far the learner has got, up to `of`. */
  at: (p: Progress) => number;
}

const objectionIds = topics.flatMap((t) => t.objections.map((o) => o.id));
const solid = (p: Progress) => objectionIds.filter((id) => objectionScore(p, id) === 1).length;
const known = new Set(objectionIds);
/** Comebacks are rated under the objection's id with their place added: ".0", ".1.0". */
const comebacks = (p: Progress) => Object.keys(p.confidence).filter((id) => id.includes('.') && known.has(rootOf(id)) && objectionScore(p, id) === 1).length;

export const AWARDS: Award[] = [
  { id: 'first-answer', title: 'First answer', earned: 'You answered your first objection.', task: 'Answer one objection', of: 1, at: (p) => objectionIds.filter((id) => p.drills[id]).length },
  { id: 'full-round', title: 'Full round', earned: 'You answered every one of today’s cards.', task: 'Answer every one of today’s cards', of: 1, at: (p) => p.rounds },
  { id: 'second-look', title: 'Second look', earned: 'You missed one, came back to it and got it right.', task: 'Get something right that you missed before', of: 1, at: (p) => p.recovered },
  { id: 'held-ground', title: 'Held your ground', earned: 'Three times they pushed back, and you had a solid reply.', task: 'Rate three pushback replies Solid', of: 3, at: comebacks },
  { id: 'five-solid', title: 'Five solid', earned: 'Five objections you could answer today.', task: 'Rate five objections Solid', of: 5, at: solid },
  { id: 'lesson-cleared', title: 'Lesson cleared', earned: 'You have met every idea and objection in a lesson, and you know it.', task: 'Clear a lesson on the path', of: 1, at: (p) => topics.filter((t) => topicCleared(p, t)).length },
  { id: 'by-heart', title: 'By heart', earned: 'A passage you can say from memory.', task: 'Say a passage you’re memorizing, and get it right', of: 1, at: (p) => Object.keys(p.confidence).filter((id) => id.startsWith('verse:') && objectionScore(p, id) === 1).length },
  { id: 'first-seal', title: 'First seal', earned: 'Lesson read, quiz passed and every objection solid.', task: 'Earn a lesson’s seal', of: 1, at: (p) => topics.filter((t) => topicSealed(p, t.id, t.objections.map((o) => o.id))).length },
  { id: 'challenge', title: 'Challenge passed', earned: 'Ten mixed objections, and you stood through them.', task: 'Pass a section challenge', of: 1, at: (p) => Object.values(p.bosses).filter((b) => b >= BOSS_PASS).length },
  { id: 'real-talk', title: 'Real conversation', earned: 'You took it out of the app and into a real conversation.', task: 'Log a real conversation', of: 1, at: (p) => p.conversations.length },
  { id: 'twenty-five-solid', title: 'Twenty-five solid', earned: 'Twenty-five objections you could answer today.', task: 'Rate 25 objections Solid', of: 25, at: solid },
  { id: 'exam', title: 'Exam passed', earned: 'A whole track, tested from start to finish.', task: 'Pass a final exam', of: 1, at: (p) => Object.values(p.exams).filter((e) => e >= EXAM_PASS).length },
  { id: 'seven-days', title: 'Seven days', earned: 'Seven days of practice in a row.', task: 'Practice seven days in a row', of: 7, at: (p) => currentStreak(p) },
  { id: 'hundred-solid', title: 'One hundred solid', earned: 'One hundred objections you could answer today.', task: 'Rate 100 objections Solid', of: 100, at: solid },
];

/** Awards the learner has reached but not been given. */
export const newAwards = (p: Progress): Award[] => AWARDS.filter((a) => !p.awards?.[a.id] && a.at(p) >= a.of);

/** The award the learner is closest to earning, or the last one when they have them all. */
export function nearestAward(p: Progress): Award {
  const left = AWARDS.filter((a) => !p.awards?.[a.id]);
  const share = (a: Award) => Math.min(1, a.at(p) / a.of);
  return left.length ? left.reduce((best, a) => (share(a) > share(best) ? a : best)) : AWARDS[AWARDS.length - 1];
}
