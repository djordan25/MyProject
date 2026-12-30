import { Capacitor } from '@capacitor/core';
import { SplashScreen } from '@capacitor/splash-screen';

const SHIELD =
  '<svg viewBox="0 0 512 512"><path d="M256 92 L380 140 V250 C380 330 326 392 256 420 C186 392 132 330 132 250 V140 Z" fill="none" stroke="currentColor" stroke-width="24" stroke-linejoin="round"/><path d="M256 170 V360 M196 230 H316" stroke="currentColor" stroke-width="24"/></svg>';

/**
 * The phone's launch screen can only fade. So the app lays the same picture over its first page, the phone's own goes, and
 * this one's shield is pressed and the page opens out from the middle of it. The very first visit has an opening of its
 * own, which starts from that picture already (see .opening).
 */
export function leaveLaunchScreen(): void {
  // Not before there is a page to show: a slow phone would be left looking at nothing.
  if (!document.querySelector('.app')) return void requestAnimationFrame(leaveLaunchScreen);
  const cover = document.querySelector('.opening') ? null : document.createElement('div');
  if (cover) {
    cover.className = `launch ${Capacitor.getPlatform()}`;
    cover.setAttribute('aria-hidden', 'true');
    cover.innerHTML = SHIELD;
    document.body.append(cover);
  }
  requestAnimationFrame(() =>
    requestAnimationFrame(async () => {
      await SplashScreen.hide().catch(() => undefined);
      if (!cover) return;
      cover.classList.add('leaving');
      await Promise.allSettled(cover.getAnimations({ subtree: true }).map((a) => a.finished));
      cover.remove();
    }),
  );
}
