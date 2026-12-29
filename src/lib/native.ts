/**
 * True in the phone app (built with `npm run build:app`), false on the website. It is fixed when the app is built,
 * so the website never carries or runs any of the phone code.
 */
export const isNative = import.meta.env.MODE === 'native';

/** The store the app came from. The website, which both stores link to, names the two. The stores do not let an app name the other. */
const iphone = isNative && /iPhone|iPad|Macintosh/.test(navigator.userAgent);
export const STORE = !isNative ? 'the App Store or Google Play' : iphone ? 'the App Store' : 'Google Play';
export const STORE_OWNER = !isNative ? 'Apple or Google' : iphone ? 'Apple' : 'Google';
/** Where the phone's own backups go. */
export const PHONE_BACKUP = !isNative ? 'iCloud or your Google account' : iphone ? 'iCloud' : 'your Google account';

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
