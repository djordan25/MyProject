import { isNative } from './native';

/**
 * Whether this browser clears a website's saved data once the site has gone 7 days without a tap: Safari, and every browser
 * on an iPhone or iPad, but not a site opened from the home screen. See https://webkit.org/tracking-prevention/
 */
export const clearsAfterAWeek = (agent: string, fromHomeScreen: boolean): boolean => !fromHomeScreen && /Safari\//.test(agent) && !/Chrome\/|Chromium\/|Android/.test(agent);

export const forgetful = !isNative && typeof window !== 'undefined' && clearsAfterAWeek(navigator.userAgent, !!window.matchMedia?.('(display-mode: standalone)').matches);
