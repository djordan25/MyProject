/** Whether the app has a page of its own to go back to: React Router numbers the ones it opens, from the first at 0. */
export const hasPageBefore = (): boolean => window.history.state?.idx > 0;
