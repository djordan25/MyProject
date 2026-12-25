/**
 * True in the phone app (built with `npm run build:app`), false on the website. It is fixed when the app is built,
 * so the website never carries or runs any of the phone code.
 */
export const isNative = import.meta.env.MODE === 'native';

/** The phone's own features. The check is written out here so that the website's build leaves the whole bridge out. */
export const bridge = (): Promise<typeof import('../native/bridge')> =>
  import.meta.env.MODE === 'native' ? import('../native/bridge') : Promise.reject(new Error('Only in the phone app'));

/**
 * Matches the phone's bars to the app's theme, which may differ from the phone's own setting. `darkTop` says whether
 * the page is dark behind the status bar, where its text must then be light.
 */
export function setBars(theme: 'light' | 'dark', darkTop: boolean): void {
  if (isNative) void bridge().then((b) => b.setBars(theme, darkTop));
}
