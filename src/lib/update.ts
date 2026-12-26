let waiting = false;

/** Called when a new version of the website has been fetched and the next page load will show it. */
export const updateReady = (): void => {
  waiting = true;
};

/** Loads the new version, if there is one. Called as the learner moves between pages, so that it never cuts a round short. */
export const takeUpdate = (): void => {
  if (waiting) window.location.reload();
};
