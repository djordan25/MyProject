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
import { NativePurchases, PURCHASE_TYPE, type Product, type Transaction } from '@capgo/native-purchases';
import type { Buzz } from '../lib/haptics';
import { hasPageBefore } from '../lib/history';
import { loadReminders, MAX_REMINDERS, planReminders } from '../lib/reminders';
import { currentProgress, onProgress } from '../lib/progress';
import { getAudience } from '../lib/profile';
import { ANDROID_PLAN_PRODUCT, loadSupport, PLANS, saveSupport, TIP_IDS, type IconId, type PlanId } from '../lib/support';
import { visit } from '../lib/visit';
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
    kind === 'tap' || kind === 'card' ? Haptics.impact({ style: ImpactStyle.Light })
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

/* ---------- Supporting the app ---------- */

/**
 * Tips and the Supporter plan are bought through the phone's own store (StoreKit, Google Play Billing). The store takes
 * the payment and tells the app only what was bought: the app learns nothing about the buyer and sends nothing anywhere.
 */
const android = Capacitor.getPlatform() === 'android';
const isIos = Capacitor.getPlatform() === 'ios';
/** Apple asks that an app with a renewing plan link to its terms; this is Apple's own standard agreement. */
export const termsUrl = isIos ? 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/' : null;

export interface Offer {
  id: string;
  /** As the store words it, in the buyer's own currency. */
  price: string;
}
export interface Offers {
  tips: Offer[];
  plans: (Offer & { id: PlanId })[];
  /** What the store said if it would not answer. Null when it did, even if it had nothing to offer. */
  problem: string | null;
}

const planProducts = android ? [ANDROID_PLAN_PRODUCT] : PLANS.map((p) => p.ios);
/** Which plan a product from the store is. On Android the store names a base plan by the plan's own id. */
const planOf = (p: Product): PlanId | undefined => PLANS.find((x) => (android ? x.id : x.ios) === p.identifier)?.id;

/**
 * What can be bought, with the store's prices. The lists are empty if the store cannot be reached, and also if it answers
 * but sells none of them: Apple does that until the Paid Apps agreement, bank and tax details are all active.
 */
export async function loadOffers(): Promise<Offers> {
  let problem: string | null = null;
  const ask = (productIdentifiers: string[], productType: PURCHASE_TYPE) =>
    NativePurchases.getProducts({ productIdentifiers, productType }).then((r) => r.products, (e: unknown) => {
      problem = (e as { message?: string } | undefined)?.message || 'No reason given';
      return [] as Product[];
    });
  const [tips, plans] = await Promise.all([ask(TIP_IDS, PURCHASE_TYPE.INAPP), ask(planProducts, PURCHASE_TYPE.SUBS)]);
  const byPrice = (a: Product, b: Product) => a.price - b.price;
  return {
    tips: tips.filter((p) => TIP_IDS.includes(p.identifier)).sort(byPrice).map((p) => ({ id: p.identifier, price: p.priceString })),
    plans: plans.sort(byPrice).flatMap((p) => {
      const id = planOf(p);
      return id ? [{ id, price: p.priceString }] : [];
    }),
    problem,
  };
}

export type Bought = 'done' | 'pending' | 'canceled' | 'failed';

/** Android reports a payment still waiting (cash at a shop, a parent's approval) as a purchase that is not yet made. */
const paid = (t: Transaction) => !android || t.purchaseState === 'PURCHASED' || t.purchaseState === '1';

async function buy(options: Parameters<typeof NativePurchases.purchaseProduct>[0]): Promise<Bought> {
  try {
    return paid(await NativePurchases.purchaseProduct(options)) ? 'done' : 'pending';
  } catch (e) {
    // A payment that waits for a parent or a bank also comes back as an error, though it may yet be taken.
    const said = `${(e as { code?: unknown })?.code ?? ''} ${(e as { message?: unknown })?.message ?? ''}`;
    return /cancel/i.test(said) ? 'canceled' : /pending/i.test(said) ? 'pending' : 'failed';
  }
}

/** A tip is used up as it is given, so that the same amount can be given again. */
export const buyTip = (id: string): Promise<Bought> => buy({ productIdentifier: id, productType: PURCHASE_TYPE.INAPP, isConsumable: true, quantity: 1 });

export async function buyPlan(id: PlanId): Promise<Bought> {
  const result = await buy(
    android
      ? { productIdentifier: ANDROID_PLAN_PRODUCT, planIdentifier: id, productType: PURCHASE_TYPE.SUBS }
      : { productIdentifier: PLANS.find((p) => p.id === id)!.ios, productType: PURCHASE_TYPE.SUBS },
  );
  if (result === 'done') saveSupport({ supporter: true });
  return result;
}

/**
 * Asks the store whether a Supporter plan is running, and keeps the answer. If the store cannot be reached the last
 * answer stands. A plan that has ended takes its icon with it.
 */
export async function checkSupporter(): Promise<boolean> {
  try {
    const { purchases } = await NativePurchases.getPurchases({ productType: PURCHASE_TYPE.SUBS, onlyCurrentEntitlements: true });
    // The store lists only plans in force, one whose renewal it is still trying to charge among them, though that is past its date.
    const supporter = purchases.some((t) => planProducts.includes(t.productIdentifier) && paid(t));
    if (supporter !== loadSupport().supporter) saveSupport({ supporter });
    if (!supporter && loadSupport().icon !== 'IconDefault') await setIcon('IconDefault');
  } catch {
    /* offline, or no store on this phone */
  }
  return loadSupport().supporter;
}

/** For someone who has reinstalled the app or changed phones. 'failed' if the store did not answer, or the learner closed its sign-in. */
export async function restorePurchases(): Promise<'back' | 'none' | 'failed'> {
  const answered = await NativePurchases.restorePurchases().then(() => true, () => false);
  return (await checkSupporter()) ? 'back' : answered ? 'none' : 'failed';
}

/** Android keeps a tip that was paid for later (see `paid`) until it is used up, and will not sell the same one again before then. */
async function useUpTips(): Promise<void> {
  if (!android) return;
  const { purchases } = await NativePurchases.getPurchases({ productType: PURCHASE_TYPE.INAPP });
  for (const t of purchases) if (TIP_IDS.includes(t.productIdentifier) && paid(t) && t.purchaseToken) await NativePurchases.consumePurchase({ purchaseToken: t.purchaseToken });
}

/** Opens the phone's own page for changing or canceling a plan. */
export const manageSubscription = (): Promise<void> => NativePurchases.manageSubscriptions().catch(quiet);

/** HomeIconPlugin, in each phone project. */
const HomeIcon = registerPlugin<{ set(o: { name: IconId }): Promise<void> }>('HomeIcon');

/** Changes the app's icon on the home screen. False if the phone would not. */
export async function setIcon(name: IconId): Promise<boolean> {
  try {
    await HomeIcon.set({ name });
    saveSupport({ icon: name });
    return true;
  } catch {
    return false;
  }
}

/* ---------- Start-up ---------- */

function onBack(): void {
  // Whatever lies on top closes first.
  const popup = ['.award-close', '.passage-close', '.sheet-close'].map((c) => document.querySelector<HTMLButtonElement>(c)).find(Boolean);
  if (popup) popup.click();
  else if (['', '#/', '#'].includes(location.hash)) void Phone.minimizeApp();
  else if (hasPageBefore()) history.back();
  else visit('/'); // opened from a reminder, so there is nothing to go back to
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
    void checkSupporter(); // a plan may have been started, or ended, in the phone's settings
  };
  void Phone.addListener('resume', arrive);
  // A payment that was waiting has gone through. On Android this also tells the store that it arrived: else it is paid back.
  void NativePurchases.addListener('transactionUpdated', () => {
    void useUpTips().catch(quiet);
    void checkSupporter();
  }).catch(quiet);
  void Phone.addListener('backButton', onBack);
  void LocalNotifications.addListener('localNotificationActionPerformed', ({ notification }) => {
    const path: unknown = notification.extra?.path;
    if (typeof path === 'string' && path.startsWith('/')) visit(path);
  });
  arrive();
  void useUpTips().catch(quiet);
  requestAnimationFrame(() => requestAnimationFrame(() => void SplashScreen.hide().catch(quiet)));
}
