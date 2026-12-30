import { localDate } from './progress';

/**
 * The app is one tool, and says so: in the introduction, on the About page, on the Practice page, when a final exam is
 * passed, and here, once a day's practice is done. Each of these points to something better than the app, a different one
 * each day of the week. They invite: none says what the learner has failed to do.
 */
export const BEYOND: string[] = [
  'Now open your Bible. This app is no substitute for reading it.',
  'Now try one of today’s answers with a friend, in your own words.',
  'Now pray for one person you hope to talk with.',
  'Now pick one verse from your lesson, and read the whole chapter in your own Bible.',
  'Now ask a Christian you trust how they would answer one of today’s questions.',
  'The best practice is a real conversation. Who could you ask a good question today?',
  'This app is one tool. Your Bible, prayer and real people will teach you more.',
];

/** The same one all day, and the next one tomorrow. */
export const beyondToday = (now = Date.now()): string => BEYOND[Math.round(Date.parse(localDate(now)) / 86_400_000) % BEYOND.length];
