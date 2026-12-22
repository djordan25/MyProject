/**
 * True in the phone app (built with `npm run build:app`), false on the website. It is fixed when the app is built,
 * so the website never carries or runs any of the phone code.
 */
export const isNative = import.meta.env.MODE === 'native';

/** The phone's own features. Loaded only in the phone app. */
export const bridge = () => import('../native/bridge');

/** Matches the phone's status bar text to the app's theme, which may differ from the phone's own setting. */
export function setBars(theme: 'light' | 'dark'): void {
  if (isNative) void bridge().then((b) => b.setBars(theme));
}
