/** What the phone app does that a website cannot. Reached only through lib/native, so the website never loads it. */
import { App as Phone } from '@capacitor/app';
import { Capacitor, registerPlugin, SystemBars, SystemBarsStyle, SystemBarType } from '@capacitor/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Share } from '@capacitor/share';
import { SplashScreen } from '@capacitor/splash-screen';
import { KeepAwake } from '@capacitor-community/keep-awake';
import { TextToSpeech } from '@capacitor-community/text-to-speech';
import type { Buzz } from '../lib/haptics';
import { hasPageBefore } from '../lib/history';
import { loadReminders, MAX_REMINDERS, planReminders } from '../lib/reminders';
import { currentProgress, onProgress } from '../lib/progress';
import { getAudience } from '../lib/profile';
import { flush } from './storage';

const quiet = () => undefined;

/* ---------- Screen, sound and touch ---------- */

/** Android only (BarColorPlugin.java). */
const BarColor = registerPlugin<{ set(o: { color: string }): Promise<void> }>('BarColor');

export async function setBars(theme: 'light' | 'dark', darkTop: boolean): Promise<void> {
  const dark = theme === 'dark';
  await SystemBars.setStyle({ style: dark ? SystemBarsStyle.Dark : SystemBarsStyle.Light, bar: SystemBarType.NavigationBar }).catch(quiet);
  await SystemBars.setStyle({ style: darkTop ? SystemBarsStyle.Dark : SystemBarsStyle.Light, bar: SystemBarType.StatusBar }).catch(quiet);
  if (Capacitor.getPlatform() === 'android') await BarColor.set({ color: dark ? '#0e1216' : '#ffffff' }).catch(quiet);
}

export function haptic(kind: Buzz): void {
  const act =
    kind === 'tap' ? Haptics.impact({ style: ImpactStyle.Light })
      : Haptics.notification({ type: kind === 'success' ? NotificationType.Success : NotificationType.Warning });
  act.catch(quiet);
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** The best English voice, by its place in the phone's list. Android's own default is already its best, so only iPhones are asked. */
let voice: Promise<number | undefined> | undefined;
const pickVoice = () =>
  (voice ??= (async () => {
    const { voices } = await TextToSpeech.getSupportedVoices();
    const score = (v: { name: string; lang: string }) =>
      v.lang !== 'en-US' ? 0 : /premium/i.test(v.name) ? 2 : /enhanced/i.test(v.name) ? 1 : 0;
    const best = voices.reduce((b, v, i) => (score(v) > score(voices[b]) ? i : b), 0);
    return voices.length && score(voices[best]) ? best : undefined;
  })().catch(quiet));

let turn = 0;

/** Says one sentence and resolves when it has been said. */
export async function say(text: string, rate: number): Promise<void> {
  const mine = ++turn;
  const chosen = Capacitor.getPlatform() === 'ios' ? await pickVoice() : undefined;
  // Android's voice takes a moment to start the first time, and refuses until it has.
  for (let attempt = 0; attempt < 5 && mine === turn; attempt++) {
    try {
      return await TextToSpeech.speak({ text, lang: 'en-US', rate, category: 'playback', ...(chosen === undefined ? {} : { voice: chosen }) });
    } catch {
      await wait(400);
    }
  }
}

export function hush(): void {
  turn++;
  void TextToSpeech.stop().catch(quiet);
}

/** Keeps the screen on while listening hands-free: a locked phone would stop the reading. */
export function keepAwake(on: boolean): void {
  void (on ? KeepAwake.keepAwake() : KeepAwake.allowSleep()).catch(quiet);
}

/* ---------- Sharing ---------- */

const toBase64 = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(',')[1]);
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });

/** Opens the share sheet with a file, from which it can also be saved. False if the learner closed it. */
export async function shareFile(name: string, blob: Blob, title: string): Promise<boolean> {
  const { uri } = await Filesystem.writeFile({ path: name, data: await toBase64(blob), directory: Directory.Cache });
  try {
    await Share.share({ title, files: [uri] });
    return true;
  } catch {
    return false;
  }
}

/* ---------- Practice reminders ---------- */

const CHANNEL = 'practice';
let queue: Promise<unknown> = Promise.resolve();

/** Replaces the reminders waiting on this phone with ones that match the learner's progress and settings now. */
export function syncReminders(): Promise<unknown> {
  queue = queue.then(async () => {
    const { on, time } = loadReminders();
    await LocalNotifications.cancel({ notifications: Array.from({ length: MAX_REMINDERS }, (_, i) => ({ id: i + 1 })) });
    if (!on || !(await remindersAllowed())) return;
    if (Capacitor.getPlatform() === 'android') await LocalNotifications.createChannel({ id: CHANNEL, name: 'Practice reminders', importance: 3 });
    await LocalNotifications.schedule({
      notifications: planReminders(currentProgress(), getAudience(), time).map((r, i) => ({
        id: i + 1,
        title: r.title,
        body: r.body,
        channelId: CHANNEL,
        extra: { path: r.path },
        // To the minute does not matter here, and asking for that would send Android users to a settings screen.
        isExactNotification: false,
        schedule: { at: r.at, allowWhileIdle: true },
      })),
    });
  }).catch(quiet);
  return queue;
}

export const remindersAllowed = async (): Promise<boolean> => (await LocalNotifications.checkPermissions()).display === 'granted';

/** Asks the phone's permission. Once refused, phones do not ask again: it can then only be changed in their settings. */
export const askToRemind = async (): Promise<boolean> => (await LocalNotifications.requestPermissions()).display === 'granted';

/* ---------- Start-up ---------- */

function onBack(): void {
  // Whatever lies on top closes first.
  const popup = ['.award-close', '.passage-close', '.sheet-close'].map((c) => document.querySelector<HTMLButtonElement>(c)).find(Boolean);
  if (popup) popup.click();
  else if (['', '#/', '#'].includes(location.hash)) void Phone.minimizeApp();
  else if (hasPageBefore()) history.back();
  else location.hash = '#/'; // opened from a reminder, so there is nothing to go back to
}

/** Connects the running app to the phone. */
export function connect(): void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  onProgress(() => {
    clearTimeout(timer);
    timer = setTimeout(() => void syncReminders(), 3000);
  });
  void Phone.addListener('pause', () => {
    clearTimeout(timer);
    void flush();
    void syncReminders();
  });
  const arrive = () => {
    void LocalNotifications.removeAllDeliveredNotifications().catch(quiet);
    void syncReminders();
  };
  void Phone.addListener('resume', arrive);
  void Phone.addListener('backButton', onBack);
  void LocalNotifications.addListener('localNotificationActionPerformed', ({ notification }) => {
    const path: unknown = notification.extra?.path;
    if (typeof path === 'string' && path.startsWith('/')) location.hash = path;
  });
  arrive();
  requestAnimationFrame(() => requestAnimationFrame(() => void SplashScreen.hide().catch(quiet)));
}
