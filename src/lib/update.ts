let waiting = false;
const holding = new Set<string>();

/** Called when a new version of the website has been fetched and the next page load will show it. */
export const updateReady = (): void => {
  waiting = true;
};

/** Whether the page still runs an older version, whose files are no longer there to load. */
export const isOutdated = (): boolean => waiting;

/** Puts the new version off for as long as something is held only in memory, such as a note that is not saved yet. */
export const holdUpdate = (what: string, on: boolean): void => {
  if (on) holding.add(what);
  else holding.delete(what);
};

/** Pages where nothing is lost by loading them again. A lesson is not one: it may have been opened from a round, which goes on when the learner goes back. */
const RESTING = ['/', '/path', '/play', '/progress'];

/** Loads the new version, if there is one. Called as the learner moves between pages, so that it never cuts a round short. */
export const takeUpdate = (path: string): void => {
  if (waiting && !holding.size && RESTING.includes(path)) window.location.reload();
};
