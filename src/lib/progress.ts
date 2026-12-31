import { useSyncExternalStore } from 'react';
import { store } from './store';

export type DrillRating = 'got' | 'review';
/** How ready the learner feels to answer an objection in a real conversation. */
export type Confidence = 'again' | 'shaky' | 'solid' | 'teach';

export const CONFIDENCE: { id: Confidence; label: string }[] = [
  { id: 'again', label: 'Again' },
  { id: 'shaky', label: 'Shaky' },
  { id: 'solid', label: 'Solid' },
  { id: 'teach', label: 'Could teach it' },
];

/** Again and Shaky still need review; Solid and Could teach it count as mastered. */
export const ratingOf = (c: Confidence): DrillRating => (c === 'solid' || c === 'teach' ? 'got' : 'review');

export interface Progress {
  lessonsRead: Record<string, boolean>;
  /** Best quiz score per topic, as a fraction 0..1. */
  quizBest: Record<string, number>;
  drills: Record<string, DrillRating>;
  /** Spaced-repetition state per objection: when it is next due, and how many times in a row it was known. */
  review: Record<string, ReviewState>;
  /** The learner's own notes, per topic. */
  notes: Record<string, string>;
  /** The latest confidence rating per objection. */
  confidence: Record<string, Confidence>;
  /** Local dates (YYYY-MM-DD) on which the learner practiced, most recent last. */
  days: string[];
  /** Passages the learner is memorizing, by reference; a quotation from another book as quote:<id>. Ratings live in drills/confidence/review under verse:<ref>. */
  verses: string[];
  /** Real conversations the learner has logged, newest first. */
  conversations: Conversation[];
  /** Points earned in all. */
  xp: number;
  /** Points earned per local date (YYYY-MM-DD), for the daily goal. */
  xpDays: Record<string, number>;
  /** Streak freezes held. One is spent automatically to cover a single missed day. */
  freezes: number;
  /** Missed days that a freeze covered. */
  frozen: string[];
  /** Best score (0..1) in each section challenge, keyed trackId:sectionIndex. */
  bosses: Record<string, number>;
  /** Best score (0..1) in each track's final exam, keyed by track. */
  exams: Record<string, number>;
  /** Best score in each game, keyed by game (and topic where it has one). */
  games: Record<string, number>;
  /** The last result for each quiz question answered: 1 right, 0 missed. Missed questions come back first. */
  quizLog: Record<string, number>;
  /** When each answered quiz question is next due: missed ones at once, right ones after 1, 3, 7, 14, 30, 60, then 120 days. */
  quizDue: Record<string, ReviewState>;
  /** What the games have asked and no schedule covers (replies, argument steps, places, events): when it was last answered, and whether it was right. */
  played: Record<string, Played>;
  /** Lesson ideas met in the daily feed, keyed topicId:section. */
  ideas: Record<string, boolean>;
  /** Rounds of the daily feed finished with every card answered. */
  rounds: number;
  /** Times something missed before was then answered right. */
  recovered: number;
  /** Awards earned, with the local date of each. Missing until the first check, so that a record from before awards existed earns its own quietly. */
  awards?: Record<string, string>;
}

export interface Conversation {
  id: string;
  /** Local date, YYYY-MM-DD. */
  date: string;
  who: string;
  notes: string;
  /** Something to send, ask or pray for. */
  next: string;
  /** Objections that came up. */
  objectionIds: string[];
}

export interface ReviewState {
  due: number;
  streak: number;
}

export interface Played {
  at: number;
  right: boolean;
}

const DAY = 24 * 60 * 60 * 1000;
/** Days until the next review after 1, 2, 3… correct answers in a row. */
const INTERVALS = [1, 3, 7, 14, 30, 60, 120];

export function localDate(t: number): string {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** The start of the local day `n` days after the one this time falls on. By the calendar, because the days on which clocks change are not 24 hours long. */
export function dayStart(t: number, n = 0): number {
  const d = new Date(t);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n).getTime();
}

const daysAgo = (n: number, now: number): string => localDate(dayStart(now, -n));

/** How many days from now a review comes, by the calendar: 0 today, 1 tomorrow. */
export const daysTo = (due: number, now = Date.now()): number => Math.round((dayStart(due) - dayStart(now)) / DAY);
export const inDays = (n: number): string => (n <= 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`);

/** The wait after a rating, and the run of right answers it leaves. */
function nextStep(prev: ReviewState | undefined, rating: DrillRating | Confidence): { days: number; streak: number } {
  const level: Confidence = rating === 'got' ? 'solid' : rating === 'review' ? 'again' : rating;
  if (level === 'again') return { days: 0, streak: 0 };
  if (level === 'shaky') return { days: 1, streak: 0 };
  const prior = prev?.streak ?? 0;
  const streak = level === 'teach' ? Math.max(prior + 2, 4) : prior + 1;
  return { days: INTERVALS[Math.min(streak, INTERVALS.length) - 1], streak };
}

/**
 * When an objection comes back. Again: now. Shaky: tomorrow, run reset. Solid: the next step of 1, 3, 7, 14, 30, 60, 120 days.
 * Could teach it: skips ahead to at least 14 days. A plain 'got' / 'review' counts as Solid / Again. It is due from the
 * start of its day, so that what was practiced in the evening is there the next morning.
 */
export function nextReview(prev: ReviewState | undefined, rating: DrillRating | Confidence, now: number): ReviewState {
  const { days, streak } = nextStep(prev, rating);
  return { due: days ? dayStart(now, days) : now, streak };
}

/** Whether a review's date has come. One further off than any wait can be was set while the phone's clock was ahead, and is due too. */
const dateCome = (r: ReviewState | undefined, now: number): boolean => !r || r.due <= now || r.due > now + (INTERVALS.at(-1)! + 1) * DAY;

/**
 * An objection's review after a rating. One known already that is said well again before its date keeps that date, so that
 * going over it early does not rush it; only "Could teach it" may still move it on, to where that level starts.
 */
export function reviewAfter(p: Pick<Progress, 'drills' | 'review'>, objectionId: string, level: Confidence, now = Date.now()): ReviewState {
  const prev = p.review[objectionId];
  const early = prev && p.drills[objectionId] === 'got' && ratingOf(level) === 'got' && !dateCome(prev, now);
  if (!early) return nextReview(prev, level, now);
  const alone = nextReview(undefined, level, now);
  return alone.streak > prev.streak ? alone : prev;
}

/** How many of the last seven days (today included) the learner practiced on. */
export const daysPracticed = (p: Progress, now = Date.now()): number => Array.from({ length: 7 }, (_, n) => daysAgo(n, now)).filter((d) => p.days.includes(d)).length;

/** Points for each kind of work. Drills pay the same whatever the self-rating, so there is no reason to inflate it. */
export const XP = { lesson: 20, drill: 5, onTime: 3, quizCorrect: 2, quizPass: 15, gameCorrect: 2, bossPass: 40, bossRepeat: 10, examPass: 100, examRepeat: 20 } as const;
/** Points that complete a day's goal. */
export const DAILY_GOAL = 30;
/** Most streak freezes that can be held at once. */
export const MAX_FREEZES = 1;

export const LEVELS: { name: string; xp: number }[] = [
  { name: 'Inquirer', xp: 0 },
  { name: 'Hearer', xp: 100 },
  { name: 'Student', xp: 250 },
  { name: 'Reader', xp: 500 },
  { name: 'Respondent', xp: 900 },
  { name: 'Defender', xp: 1400 },
  { name: 'Advocate', xp: 2000 },
  { name: 'Apologist', xp: 2800 },
  { name: 'Teacher', xp: 3800 },
  { name: 'Sage', xp: 5000 },
];

/** The level a points total has reached, and how far it is toward the next. */
export function levelOf(xp: number): { index: number; name: string; floor: number; next: number | null; fraction: number } {
  let i = 0;
  while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1].xp) i++;
  const floor = LEVELS[i].xp;
  const next = LEVELS[i + 1]?.xp ?? null;
  return { index: i, name: LEVELS[i].name, floor, next, fraction: next === null ? 1 : (xp - floor) / (next - floor) };
}

/** Points earned today. */
export const xpToday = (p: Progress, now = Date.now()): number => p.xpDays[localDate(now)] ?? 0;

/**
 * Days practiced in a row, ending today or yesterday. A missed day a freeze covered keeps the run going but is not counted.
 * If yesterday was missed and a freeze is held, the run still shows, because the freeze will cover it at the next practice.
 */
export function currentStreak(p: Pick<Progress, 'days' | 'frozen' | 'freezes'>, now = Date.now()): number {
  const days = new Set(p.days);
  const frozen = new Set(p.frozen);
  const practiced = (n: number) => days.has(daysAgo(n, now));
  const covered = (n: number) => frozen.has(daysAgo(n, now));
  let n = 0;
  if (!practiced(0)) {
    n = 1;
    if (!practiced(1) && !covered(1)) {
      if (p.freezes < 1 || !practiced(2)) return 0;
      n = 2;
    }
  }
  let run = 0;
  for (; practiced(n) || covered(n); n++) if (practiced(n)) run++;
  return run;
}

/** Ten years or so: a run of days can be no longer than the days that are kept. */
const DAYS_KEPT = 4000;

/** Marks today as practiced and adds points. Spends a freeze on a single missed day, and awards one for every seventh day of a run. */
function touch(s: Progress, gain = 0, now = Date.now()): Progress {
  const today = localDate(now);
  let { days, freezes, frozen } = s;
  // Looked for in the whole list, since a traveler's date can go back a day.
  if (!days.includes(today)) {
    if (freezes > 0 && !days.includes(daysAgo(1, now)) && days.includes(daysAgo(2, now))) {
      frozen = [...frozen, daysAgo(1, now)].slice(-DAYS_KEPT);
      freezes -= 1;
    }
    days = [...days, today].slice(-DAYS_KEPT);
    const run = currentStreak({ days, frozen, freezes }, now);
    if (run > 0 && run % 7 === 0) freezes = Math.min(MAX_FREEZES, freezes + 1);
  }
  if (!gain) return { ...s, days, freezes, frozen };
  const before = levelOf(s.xp).index;
  const xp = s.xp + gain;
  const after = levelOf(xp);
  gainEvent = { xp: gain, at: now, levelUp: after.index > before ? after.name : undefined };
  return { ...s, days, freezes, frozen, xp, xpDays: { ...s.xpDays, [today]: (s.xpDays[today] ?? 0) + gain } };
}

/** The most recent award of points, for the on-screen toast. */
export interface GainEvent {
  xp: number;
  at: number;
  /** The new level's name, if this award reached one. */
  levelUp?: string;
}
let gainEvent: GainEvent | null = null;

/**
 * The quiz record after one answer. A miss is due again at once and restarts the run. A right answer moves the
 * question to its next step (1, 3, 7, 14, 30, 60, 120 days) only when it was due or new, so repeating it early does not rush it.
 */
export function answerRecorded(p: Pick<Progress, 'quizLog' | 'quizDue'>, questionId: string, right: boolean, now: number): Pick<Progress, 'quizLog' | 'quizDue'> {
  const prev = p.quizDue?.[questionId];
  const seen = p.quizLog?.[questionId] !== undefined;
  const early = right && seen && p.quizLog[questionId] === 1 && !dateCome(prev, now);
  return {
    quizLog: { ...p.quizLog, [questionId]: right ? 1 : 0 },
    quizDue: early ? p.quizDue : { ...p.quizDue, [questionId]: nextReview(prev, right ? 'solid' : 'again', now) },
  };
}

/** Whether a quiz question has been answered before and is due again (every missed one is). */
export function questionDue(p: Pick<Progress, 'quizLog' | 'quizDue'>, questionId: string, now = Date.now()): boolean {
  const last = p.quizLog?.[questionId];
  return last === 0 || (last === 1 && dateCome(p.quizDue?.[questionId], now));
}

/** Due if never practiced, or its review date has arrived: at once after "again", the next day after "shaky", as the buttons say. */
export function isDue(p: Progress, objectionId: string, now = Date.now()): boolean {
  return !p.drills[objectionId] || dateCome(p.review[objectionId], now);
}

const KEY = 'apologetics-progress-v1';
const empty: Progress = {
  lessonsRead: {}, quizBest: {}, drills: {}, review: {}, notes: {}, confidence: {}, days: [], verses: [], conversations: [],
  xp: 0, xpDays: {}, freezes: MAX_FREEZES, frozen: [], bosses: {}, exams: {}, games: {}, quizLog: {}, quizDue: {}, played: {}, ideas: {}, rounds: 0, recovered: 0,
};

const kindOf = (x: unknown): string => (Array.isArray(x) ? 'list' : x === null ? 'null' : typeof x);

const isNumber = (x: unknown): boolean => Number.isFinite(x);
const isText = (x: unknown): x is string => typeof x === 'string';
const isReview = (x: unknown): boolean => kindOf(x) === 'object' && isNumber((x as ReviewState).due) && isNumber((x as ReviewState).streak);
const isPlayed = (x: unknown): boolean => kindOf(x) === 'object' && isNumber((x as Played).at) && typeof (x as Played).right === 'boolean';
/** What each entry of a list or a table in the record must be. */
const ENTRY: Partial<Record<keyof Progress, (x: unknown) => boolean>> = {
  lessonsRead: (x) => x === true, ideas: (x) => x === true, notes: isText, awards: isText, days: isText, frozen: isText, verses: isText,
  quizBest: isNumber, xpDays: isNumber, bosses: isNumber, exams: isNumber, games: isNumber, quizLog: isNumber, review: isReview, quizDue: isReview, played: isPlayed,
  drills: (x) => x === 'got' || x === 'review', confidence: (x) => CONFIDENCE.some((c) => c.id === x), conversations: (x) => kindOf(x) === 'object',
};
/** What the learner wrote about a conversation is worth keeping even where some of it is missing. */
const mendedTalk = (c: Partial<Conversation>, i: number): Conversation => ({
  ...Object.fromEntries((['date', 'who', 'notes', 'next'] as const).map((k) => [k, isText(c[k]) ? c[k] : ''])) as Pick<Conversation, 'date' | 'who' | 'notes' | 'next'>,
  id: isText(c.id) ? c.id : `mended-${i}`,
  objectionIds: Array.isArray(c.objectionIds) ? c.objectionIds.filter(isText) : [],
});

/** A saved record without anything of the wrong kind, so that one damaged entry neither keeps a page from opening nor costs the rest. */
function mended(saved: unknown): Progress {
  const parts = kindOf(saved) === 'object' ? Object.entries(saved as object) : [];
  const sound = parts.flatMap(([k, v]): [string, unknown][] => {
    if (k in empty && (kindOf(v) !== kindOf(empty[k as keyof Progress]) || (typeof v === 'number' && !isNumber(v)))) return [];
    const ok = ENTRY[k as keyof Progress];
    if (!ok) return [[k, v]];
    if (Array.isArray(v)) return [[k, v.filter(ok)]];
    return kindOf(v) === 'object' ? [[k, Object.fromEntries(Object.entries(v as object).filter(([, x]) => ok(x)))]] : [];
  });
  const p: Progress = { ...empty, ...Object.fromEntries(sound) };
  return { ...p, conversations: p.conversations.map(mendedTalk) };
}

function load(): Progress {
  try {
    return mended(JSON.parse(store.get(KEY) ?? 'null'));
  } catch {
    return empty;
  }
}

/** A blank record, for tests and for code that builds progress by hand. */
export const emptyProgress = (): Progress => ({ ...empty });

/** The progress as it stands now, for code that must read it once without re-rendering on every change. */
export const currentProgress = (): Progress => state;

let state = load();
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((l) => l());

function set(next: Progress) {
  state = next;
  store.set(KEY, JSON.stringify(state));
  tell();
}

// What is done in another tab is taken in here, or the next change made here would undo it.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY && e.key !== null) return;
    state = load();
    tell();
  });
}

export const progress = {
  markLessonRead: (topicId: string) => {
    if (state.lessonsRead[topicId]) return;
    set(touch({ ...state, lessonsRead: { ...state.lessonsRead, [topicId]: true } }, XP.lesson));
  },
  /** Records a topic quiz. Points: a little for each correct answer, and a bonus the first time the topic reaches the pass mark. */
  recordQuiz: (topicId: string, score: number, correct = 0) => {
    const prev = state.quizBest[topicId] ?? 0;
    const bonus = prev < SEAL_QUIZ && score >= SEAL_QUIZ ? XP.quizPass : 0;
    set(touch({ ...state, quizBest: { ...state.quizBest, [topicId]: Math.max(score, prev) } }, correct * XP.quizCorrect + bonus));
  },
  /** Records how an answer went, and when it comes back. Asked `again` in the same round, it earns nothing more. */
  rateDrill: (objectionId: string, rating: DrillRating | Confidence, again = false) => {
    const level: Confidence = rating === 'got' ? 'solid' : rating === 'review' ? 'again' : rating;
    const now = Date.now();
    // A review done once it has come due earns a little more than a first attempt or an early repeat.
    const onTime = Boolean(state.drills[objectionId]) && isDue(state, objectionId, now);
    set(
      touch(
        {
          ...state,
          drills: { ...state.drills, [objectionId]: ratingOf(level) },
          confidence: { ...state.confidence, [objectionId]: level },
          review: { ...state.review, [objectionId]: reviewAfter(state, objectionId, level, now) },
          recovered: state.recovered + (state.confidence[objectionId] === 'again' && ratingOf(level) === 'got' ? 1 : 0),
        },
        again ? 0 : XP.drill + (onTime ? XP.onTime : 0),
        now,
      ),
    );
  },
  /** Records one quiz answer, so that a missed question comes back in later quizzes until it is answered right. */
  recordAnswer: (questionId: string, right: boolean, now = Date.now()) => {
    const recovered = state.recovered + (right && state.quizLog[questionId] === 0 ? 1 : 0);
    set({ ...state, ...answerRecorded(state, questionId, right, now), recovered });
  },
  /** Records what a game's card asked, and whether each part of it was right, so that the next round can ask something else. */
  recordPlayed: (results: Record<string, boolean>, at = Date.now()) =>
    set({ ...state, played: { ...state.played, ...Object.fromEntries(Object.entries(results).map(([id, right]) => [id, { at, right }])) } }),
  /** Marks one idea from a lesson as met in the feed. */
  meetIdea: (key: string) => {
    if (!state.ideas[key]) set(touch({ ...state, ideas: { ...state.ideas, [key]: true } }));
  },
  finishRound: () => set({ ...state, rounds: state.rounds + 1 }),
  /** Adds awards to the record, dated today. An empty list still marks the record as checked. */
  giveAwards: (ids: string[]) => {
    const today = localDate(Date.now());
    set({ ...state, awards: { ...state.awards, ...Object.fromEntries(ids.map((id) => [id, today])) } });
  },
  /** Adds points for practice that has no record of its own (the daily session's quiz, a mixed quiz). */
  award: (xp: number) => set(touch(state, xp)),
  /** Records a game: keeps the best score and adds the points earned. */
  recordGame: (key: string, score: number, xp: number) =>
    set(touch({ ...state, games: { ...state.games, [key]: Math.max(score, state.games[key] ?? 0) } }, xp)),
  /** Records a section challenge. The first pass pays in full; later passes pay a little. */
  recordBoss: (key: string, score: number) => {
    const prev = state.bosses[key] ?? 0;
    const xp = score >= BOSS_PASS ? (prev >= BOSS_PASS ? XP.bossRepeat : XP.bossPass) : 0;
    set(touch({ ...state, bosses: { ...state.bosses, [key]: Math.max(score, prev) } }, xp));
  },
  /** Records a track exam: points for each right answer, and a bonus for passing (in full the first time). */
  recordExam: (trackId: string, score: number, correct: number) => {
    const prev = state.exams[trackId] ?? 0;
    const bonus = score >= EXAM_PASS ? (prev >= EXAM_PASS ? XP.examRepeat : XP.examPass) : 0;
    set(touch({ ...state, exams: { ...state.exams, [trackId]: Math.max(score, prev) } }, correct * XP.quizCorrect + bonus));
  },
  /** Logs a real conversation. Tagged objections already practiced become due now, so practice follows real life. */
  addConversation: (c: Omit<Conversation, 'id'>) => {
    const now = Date.now();
    const review = { ...state.review };
    for (const id of c.objectionIds) if (state.drills[id]) review[id] = { due: now, streak: state.review[id]?.streak ?? 0 };
    set({ ...state, review, conversations: [{ ...c, id: String(now) }, ...state.conversations] });
  },
  removeConversation: (id: string) => set({ ...state, conversations: state.conversations.filter((c) => c.id !== id) }),
  /** Adds a passage to what the learner is memorizing, or removes it. Its rating is kept either way. */
  toggleVerse: (ref: string) =>
    set({ ...state, verses: state.verses.includes(ref) ? state.verses.filter((r) => r !== ref) : [...state.verses, ref] }),
  /** Puts these in the place of those, which may be the same passage cut another way. */
  swapVerses: (out: readonly string[], put: readonly string[]) => {
    const kept = state.verses.filter((r) => !out.includes(r) || put.includes(r));
    set({ ...state, verses: [...kept, ...put.filter((r) => !kept.includes(r))] });
  },
  /** Marks today as a practice day (for practice that is not a drill rating or a topic quiz). */
  recordPractice: () => set(touch(state)),
  setNote: (topicId: string, text: string) => set({ ...state, notes: { ...state.notes, [topicId]: text } }),
  reset: () => set(empty),
  /** Current progress as a JSON string, for backing up or moving to another device. */
  exportJson: () => JSON.stringify(state),
  /** Replaces progress with a backup made by exportJson. Returns false if the text is not a valid backup. */
  importJson: (text: string): boolean => {
    try {
      const data = JSON.parse(text);
      if (kindOf(data?.drills) !== 'object' || kindOf(data.lessonsRead) !== 'object') return false;
      set(mended(data));
      return true;
    } catch {
      return false;
    }
  },
};

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** Calls back after every change, for code outside React. Returns a function that stops it. */
export const onProgress = subscribe;

/** The latest award of points, or null if none has been made since the page loaded. */
export function useGainEvent(): GainEvent | null {
  return useSyncExternalStore(subscribe, () => gainEvent);
}

export function useProgress(): Progress {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
  );
}

const LEVEL_SCORE: Record<Confidence, number> = { again: 0, shaky: 0.5, solid: 1, teach: 1 };

/** 0..1 for one objection: Solid or better counts in full, Shaky as half. Ratings from before confidence levels count as Solid or Again. */
export function objectionScore(p: Progress, objectionId: string): number {
  const c = p.confidence[objectionId];
  if (c) return LEVEL_SCORE[c];
  return p.drills[objectionId] === 'got' ? 1 : 0;
}

/** Practiced, and last rated Again or Shaky. */
export const isWeak = (p: Progress, objectionId: string): boolean => Boolean(p.drills[objectionId]) && objectionScore(p, objectionId) < 1;

/** 0..1 readiness for a topic: lesson read, quiz best, and objection confidence — equally weighted. */
export function topicCompletion(p: Progress, topicId: string, objectionIds: string[]): number {
  const lesson = p.lessonsRead[topicId] ? 1 : 0;
  const quiz = p.quizBest[topicId] ?? 0;
  const drills = objectionIds.length ? objectionIds.reduce((n, id) => n + objectionScore(p, id), 0) / objectionIds.length : 0;
  return (lesson + quiz + drills) / 3;
}

/** Quiz score a topic needs, alongside the lesson and every objection at Solid or better, to earn its seal. */
export const SEAL_QUIZ = 0.8;
/** Score that passes a section challenge. */
export const BOSS_PASS = 0.8;
/** Score that passes a track's final exam. */
export const EXAM_PASS = 0.8;
/** Days a review may run late before a topic's seal fades. */
export const FADE_AFTER_DAYS = 7;

/** A sealed topic whose reviews have been left overdue: the seal is shown faded until they are done. */
export function overdueReviews(p: Progress, objectionIds: string[], now = Date.now()): string[] {
  return objectionIds.filter((id) => p.drills[id] && (p.review[id]?.due ?? 0) < now - FADE_AFTER_DAYS * DAY);
}

/** A topic's seal: lesson read, quiz best at least 80%, and every objection rated Solid or better. */
export function topicSealed(p: Progress, topicId: string, objectionIds: string[]): boolean {
  return Boolean(p.lessonsRead[topicId]) && (p.quizBest[topicId] ?? 0) >= SEAL_QUIZ && objectionIds.every((id) => objectionScore(p, id) === 1);
}
