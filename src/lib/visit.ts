let open = (path: string): void => {
  window.location.hash = path; // before the app is up
};

/** Opens a page from outside the app's own links, as a tap on a reminder does. It is a new visit: nothing left open there before comes back. */
export const visit = (path: string): void => open(path);

/** How the running app opens a page. */
export const onVisit = (how: (path: string) => void): void => {
  open = how;
};
