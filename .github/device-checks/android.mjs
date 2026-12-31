// Tries the Android app on an emulator: saved progress, the back button, reading aloud, and a reminder that really arrives.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const ID = 'com.apologeticstrainer.app';
const APK = 'android/app/build/outputs/apk/debug/app-debug.apk';
const adb = (...args) => execFileSync('adb', args, { maxBuffer: 1 << 28 });
const shell = (cmd) => adb('shell', cmd).toString();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync('screens', { recursive: true });
/** A picture of the phone's screen. A slow machine can draw late, so one that is no different from the last is taken again. */
let last;
const shot = (name) => {
  let now = adb('exec-out', 'screencap', '-p');
  for (let i = 0; i < 10 && last?.equals(now); i++) {
    shell('sleep 1');
    now = adb('exec-out', 'screencap', '-p');
  }
  last = now;
  writeFileSync(`screens/${name}.png`, now);
};

let failed = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failed++;
};
async function until(fn, seconds) {
  for (let i = 0; i < seconds; i++) {
    try {
      const v = await fn();
      if (v) return v;
    } catch { /* not ready yet */ }
    await sleep(1000);
  }
  return null;
}

/** Where something is on the phone's own screen, as [left, top, right, bottom]. */
function bounds(what) {
  shell('uiautomator dump /sdcard/ui.xml');
  return shell('cat /sdcard/ui.xml').match(new RegExp(`${what}[^>]*bounds="\\[(\\d+),(\\d+)\\]\\[(\\d+),(\\d+)\\]"`))?.slice(1).map(Number);
}
const tap = ([x1, y1, x2, y2]) => shell(`input tap ${(x1 + x2) >> 1} ${(y1 + y2) >> 1}`);

/** Runs code inside the app's web view, through the debugging port that debug builds open. */
async function run(code) {
  const pid = shell(`pidof ${ID}`).trim();
  adb('forward', 'tcp:9222', `localabstract:webview_devtools_remote_${pid}`);
  const [page] = await (await fetch('http://127.0.0.1:9222/json')).json();
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  const reply = await new Promise((resolve) => {
    ws.onmessage = (m) => resolve(JSON.parse(m.data));
    ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression: `(async()=>{${code}})()`, awaitPromise: true, returnByValue: true } }));
  });
  ws.close();
  if (reply.result?.exceptionDetails) throw new Error(JSON.stringify(reply.result.exceptionDetails));
  return reply.result?.result?.value;
}
const open = async () => {
  shell(`am start -W -n ${ID}/.MainActivity`);
  return until(() => run('return document.querySelector("main")?.innerText'), 40);
};

// On a slow machine the phone's own home screen can stall, and the message about it would take the presses meant for the app.
shell('settings put global hide_error_dialogs 1');
shell('settings put secure show_ime_with_hard_keyboard 1'); // the emulator counts this computer's keyboard as its own, and would not show one
adb('install', '-r', APK);
const first = await open();
// That setting stops new messages. One that came up while the phone was starting has to be answered.
const inFront = await until(() => {
  if (new RegExp(`mCurrentFocus=.*${ID}`).test(shell('dumpsys window'))) return true;
  const wait = bounds('text="Wait"');
  if (wait) tap(wait);
}, 30);
check('nothing covers the app', Boolean(inFront));
check('opens by saying what it is for', /Be ready with an answer/.test(first ?? ''), first?.slice(0, 60));
check('no website cache in the app', (await run('return (await navigator.serviceWorker?.getRegistrations?.() ?? []).length')) === 0);
// The room the phone's own bars take at the top and bottom of the screen.
const INSETS = `(() => {
  const probe = document.body.appendChild(Object.assign(document.createElement('div'), { style: 'position:fixed;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)' }));
  const { paddingTop, paddingBottom } = getComputedStyle(probe);
  probe.remove();
  return [parseFloat(paddingTop), parseFloat(paddingBottom)];
})()`;
const TABS = `getComputedStyle(document.querySelector('.tabbar')).display !== 'none'`;
console.log('     web view:', await run('return navigator.userAgent'), '| insets:', JSON.stringify(await run(`return ${INSETS}`)));
// It has the whole screen, and keeps clear of the phone's own bars.
const STILL = `!document.querySelector('.welcome').getAnimations({ subtree: true }).length`;
async function whole(name, foot) {
  await until(() => run(`return ${STILL}`), 20);
  const at = await run(`
    const [top, bottom] = ${INSETS};
    const card = document.querySelector('.welcome article').getBoundingClientRect();
    const first = document.querySelector('.welcome-brand').getBoundingClientRect(), last = document.querySelector('${foot}').getBoundingClientRect();
    return { tabs: ${TABS}, top: card.top, short: innerHeight - card.bottom, above: first.top - top, below: card.bottom - last.bottom - bottom };`);
  check(name, !at.tabs && at.top === 0 && at.short <= 0 && at.above >= 0 && at.below >= 0, JSON.stringify(at));
}
await whole('the first screen has the whole screen', '.opening .fbtn');
shot('1-first-run');
await run(`[...document.querySelectorAll('button')].find(b => /Get started/.test(b.textContent)).click()`);
check('it lifts away from the question', await until(() => run(`return !document.querySelector('.opening') && /Who are you preparing to talk with/.test(document.querySelector('main').innerText)`), 10));
await whole('which has the whole screen too', '.welcome .fnote');
shot('1-question');

await run(`[...document.querySelectorAll('button')].find(b => /skeptical/i.test(b.textContent)).click()`);
check('answering it shows how the app works', await until(() => run(`return !document.querySelector('.welcome') && Boolean(document.querySelector('.intro .fcard'))`), 10));
await sleep(1500);
shot('1-how');
for (let i = 0; i < 5; i++) {
  await run(`document.querySelectorAll('.intro .fcard')[${i}].querySelector('[data-next]').click()`);
  await sleep(1500);
  if (i > 0) shot(`1-how-${i + 2}`);
}
await run(`[...document.querySelectorAll('button')].find(b => /^Start today/.test(b.textContent)).click()`);
check('and then opens the feed', await until(() => run(`return !document.querySelector('.intro') && ${TABS}`), 10));
await sleep(1500);
shot('2-home');
const press = (words) => run(`const b = [...document.querySelectorAll('button')].find(b => ${words}.test(b.textContent)); b?.click(); return Boolean(b)`);
check('answering it opens the feed', await until(() => press('/Show a strong answer/'), 10));
await until(() => press('/^Hide the answer/'), 10);
check('an answer can be hidden again', await until(() => run('return !document.querySelector(".fanswer")'), 5) && await until(() => press('/Show it again/'), 5));
await until(() => press('/^Solid$/'), 10);
check('the first answer earns its award', await until(() => run('return Boolean(document.querySelector(".award-close"))'), 10));
shot('2-award');
await press('/^Continue$/');
await sleep(500);
await run('document.querySelector(".fcard [data-next]").click()');
check('Next moves to the second card', await until(() => run('const f = document.querySelector("[role=feed]"); return Math.abs(f.scrollTop - f.children[1].offsetTop) < 2'), 10));
shot('2-second-card');

// A section of a track opens under its heading.
await run('location.hash = "#/track/foundations"');
await until(() => run('return Boolean(document.querySelector(".leg [aria-expanded=false]"))'), 10);
// A phone's pages have no top bar of the app's own: they start under the phone's.
const starts = await run(`return { bar: document.querySelector('.appbar').offsetHeight, at: document.querySelector('main').firstElementChild.getBoundingClientRect().top, inset: ${INSETS}[0] }`);
check('a page starts just under the status bar', !starts.bar && starts.at >= starts.inset && starts.at < starts.inset + 40, JSON.stringify(starts));
await sleep(1500);
shot('2-track');
await run('window.leg = document.querySelectorAll(".leg [aria-expanded=false]")[1].closest(".leg"); window.leg.querySelector("button").click()');
check('a section of the track opens', await until(() => run('return window.leg.querySelector(".fold").offsetHeight > 100'), 10));
await run('location.hash = "#/progress"');
await until(() => run('return Boolean(document.querySelector(".awards"))'), 10);
await sleep(1500);
shot('2-progress');

// A round has the whole screen, and what it asks for stays clear of the phone's own bars.
await run('location.hash = "#/play"');
check('the Practice page has its big card', await until(() => run('return Boolean(document.querySelector(".start .fbubble"))'), 10));
await sleep(1500);
shot('2-practice');
await until(() => run(`const a = document.querySelector('a[href="#/quiz"]'); a?.click(); return Boolean(a)`), 10);
check('a round has the whole screen', await until(() => run(`return Boolean(document.querySelector('.round .fcard')) && getComputedStyle(document.querySelector('.tabbar')).display === 'none'`), 10));
await run('document.querySelector(".fcard [role=group] button").click()');
await until(() => run('return Boolean(document.querySelector(".fcard [data-next]"))'), 10);
await sleep(1500);
const room = await run(`
  const [top, bottom] = ${INSETS};
  const close = document.querySelector('[aria-label=Close]').getBoundingClientRect(), next = document.querySelector('.fcard [data-next]').getBoundingClientRect();
  return { above: close.top - top, below: innerHeight - bottom - next.bottom };`);
check('its buttons are clear of the phone’s bars', room.above >= 0 && room.below >= 0, JSON.stringify(room));
shot('2-round');
await run('document.querySelector("[aria-label=Options]").click()');
await sleep(1500);
shot('2-round-options');
// Each press is sent once and given time to land: these machines can be slow, but a lost press is still a failure.
const soon = async (fn) => { for (let i = 0; i < 20; i++) { if (await fn()) return true; await sleep(500); } return false; };
shell('input keyevent 4');
check('back closes its options first', (await soon(() => run('return !document.querySelector(".sheet-close")'))) && (await run('return location.hash')) === '#/quiz');
shell('input keyevent 4');
check('back then leaves the round', await soon(async () => (await run('return location.hash')) === '#/play'), await run('return location.hash'));

// Typing an answer: the phone's keyboard must leave the box, and the button under it, in view.
await run('location.hash = "#/practice"');
const typeIt = await until(() => bounds('text="Type it"'), 20);
if (typeIt) tap(typeIt);
const keyboard = () => shell('dumpsys window').match(/type=ime m?frame=\[\d+, ?(\d+)\]\[\d+, ?\d+\][^\n]*visible=true/i)?.[1];
const keys = await until(keyboard, 30);
await sleep(1500);
const typed = await until(() => bounds('class="android.widget.EditText"'), 10);
const under = await until(() => bounds('text="Show a strong answer"'), 10);
check('the keyboard leaves the box and its button in view', Boolean(keys && typed && under) && typed[3] <= under[1] && under[3] <= Number(keys), JSON.stringify({ box: typed, button: under, keyboardFrom: keys, page: await run('return [innerHeight, Math.round(visualViewport.height), screen.height, devicePixelRatio]') }));
shot('2-typing');
if (!keys) console.log(shell('dumpsys window').split('\n').filter((l) => /type=ime/i.test(l)).slice(0, 4).join('\n'));
shell('input keyevent 4'); // puts the keyboard away

// Typing a long passage into its own blanks: the line being typed stays under the top bar and over the buttons.
await run('location.hash = "#/play"');
await sleep(500);
await run('location.hash = "#/verses/practice?ref=Philippians%202%3A5-11"');
for (const on of ['Hide some words', 'Hide more words', 'Leave only first letters']) {
  await until(() => run(`const b = [...document.querySelectorAll('.fcard button')].find((x) => x.textContent === ${JSON.stringify(on)}); b?.click(); return Boolean(b)`), 20);
  await sleep(700);
}
const typeIn = await until(() => bounds('text="Type it"'), 20);
if (typeIn) tap(typeIn);
const keysTop = await until(keyboard, 30);
const words = await until(() => run(`const w = [...document.querySelectorAll('.fwritten p > span')].map((s) => s.textContent.replace('blank, starting with ', '').toLowerCase().replace(/[^a-z]/g, '')); return document.activeElement.matches('.fwrite') && w`), 20);
const line = () => run(`
  const of = (what) => { const r = document.querySelector(what).getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom)]; };
  const [head, now, foot] = [of('.rhead'), of('.fnow'), of("[data-ed-glide='actions']")];
  return { head, now, foot, height: Math.round(visualViewport.height), missed: document.querySelectorAll('.fwritten .miss').length, typed: document.querySelector('.fwrite').value };`);
for (const [from, to] of words ? [[0, 25], [25, 50], [50, 75]] : []) {
  // A few words at a time. Android drops a key that is handled more than 10 seconds after its command was given, and a slow machine can take that long over a line.
  const few = [];
  for (let i = from; i < to; i += 3) few.push(`input text "${words.slice(i, Math.min(i + 3, to)).join('%s')}%s"`);
  shell(few.join('; '));
  const sent = `${words.slice(0, to).join(' ')} `;
  const at = await until(async () => { const l = await line(); return l.typed === sent && l.now[0] >= l.head[1] && l.now[1] <= l.foot[0] && l; }, 20) ?? await line();
  const { typed: got, ...where } = at;
  check(`every letter of ${to} words arrives, and each word is right`, got === sent && at.missed === 0, got === sent ? `${at.missed} missed` : `sent “${sent}”, got “${got}”`);
  check(`the line being typed is in view after ${to} words`, at.now[0] >= at.head[1] && at.now[1] <= at.foot[0] && at.foot[1] <= at.height + 1, JSON.stringify({ ...where, keyboardFrom: keysTop }));
  if (to === 50) shot('2-typing-passage');
}
if (!words) check('a passage can be typed into', false);
shell('input keyevent 4');

// Two quick taps on Skip. The first brings up the next card, whose own Skip is under the finger: the second must not pass that one by as well.
await run('location.hash = "#/play"');
await sleep(500);
await run('location.hash = "#/practice"; window.taps = []; addEventListener("click", (e) => window.taps.push(Math.round(e.timeStamp)), true)');
const skip = await until(() => bounds('text="Skip"'), 20);
if (skip) shell(Array(2).fill(`input tap ${(skip[0] + skip[2]) >> 1} ${(skip[1] + skip[3]) >> 1}`).join('; '));
await sleep(1500);
const { taps, card } = await run('const f = document.querySelector("[role=feed]"); return { taps: window.taps, card: [...f.children].findIndex((c) => Math.abs(c.offsetTop - f.scrollTop) < 2) }');
const apart = taps[1] - taps[0];
if (apart >= 400) console.log(`     two taps came ${apart} ms apart here, too slow for a double tap, so that was not checked`);
else check('a double tap on Skip passes one card, not two', apart > 0 && card === 1, JSON.stringify({ taps, card }));
shot('2-double-tap');

// Progress survives the web view losing its storage.
const saved = { xp: 45, days: [], lessonsRead: {}, drills: {} };
await run(`await Capacitor.Plugins.Preferences.set({key:'apologetics-progress-v1', value: ${JSON.stringify(JSON.stringify(saved))}}); localStorage.clear()`);
await sleep(1500);
shell(`am force-stop ${ID}`);
await open();
await sleep(1000);
check('brings back lost progress', /"xp":45/.test(await run('return localStorage["apologetics-progress-v1"] ?? ""')) && (await run('return localStorage["apologetics-audience"]')) === 'skeptic');

// Back button.
await run('location.hash = "#/progress"');
await sleep(800);
shell('input keyevent 4');
const onTop = () => shell('dumpsys activity activities').split('\n').filter((l) => /topResumedActivity/.test(l)).join(' ').trim();
const wentBack = await soon(async () => ['', '#/'].includes(await run('return location.hash')));
if (!wentBack) shot('back-stuck');
check('back returns to the last page', wentBack, `${await run('return location.hash')} ${shell('dumpsys window').split('\n').filter((l) => /mCurrentFocus/.test(l)).join(' ').trim()}`);
shell('input keyevent 4');
check('back from home leaves the app', await soon(() => !onTop().includes(ID)), onTop());
await open();

// Reading aloud: the call resolves once the sentence has been spoken.
const spoke = await run(`
  const say = Capacitor.Plugins.TextToSpeech;
  for (let i = 0; i < 10; i++) { try { const t = Date.now(); await say.speak({ text: 'Always be prepared to give a defense.', lang: 'en-US' }); return Date.now() - t; } catch (e) { var err = String(e.message); await new Promise(r => setTimeout(r, 1000)); } }
  return err;`);
check('reads aloud', typeof spoke === 'number' && spoke > 500, String(spoke));

// A reminder, from the switch to the tap.
shell(`pm grant ${ID} android.permission.POST_NOTIFICATIONS`);
await run('location.hash = "#/settings"');
await sleep(1000);
await run(`document.querySelector('[role=switch]').scrollIntoView({block:'center'}); document.querySelector('[role=switch]').click()`);
await sleep(2500);
shot('3-reminder-on');
const waiting = await run('return (await Capacitor.Plugins.LocalNotifications.getPending()).notifications.length');
check('leaves reminders waiting', waiting >= 19 && waiting <= 20, String(waiting));
const now = shell('date +%H:%M:%S').trim().split(':').map(Number);
const at = new Date(2026, 0, 1, now[0], now[1] + (now[2] > 40 ? 2 : 1));
const time = `${String(at.getHours()).padStart(2, '0')}:${String(at.getMinutes()).padStart(2, '0')}`;
await run(`localStorage['apologetics-reminders'] = JSON.stringify({on:true,asked:true,time:'${time}'})`);
shell('input keyevent 3'); // going home makes the app set its reminders again
console.log('     waiting for the', time, 'reminder');
const note = await until(() => /practice is ready/.test(shell('dumpsys notification --noredact')), 240);
check('the reminder arrives', Boolean(note));
shell('cmd statusbar expand-notifications');
await sleep(2000);
shot('4-reminder');
const box = bounds('text="[^"]*practice is ready');
if (box) {
  tap(box);
  await sleep(3000);
}
check('tapping it opens the app at home', Boolean(box) && ['', '#/'].includes(await run('return location.hash')));

// Dark theme, and links that leave the app.
shell('cmd uimode night yes');
await sleep(1500);
await run('location.hash = "#/about"');
await sleep(1000);
shot('5-dark');
check('follows the phone’s dark setting', (await run('return document.documentElement.dataset.theme')) === 'dark');
// The app's own light theme on a phone set to dark: the bars must follow the app.
await run('location.hash = "#/settings"');
await until(() => run(`const light = document.querySelector('[aria-label=Colors] [value=light]'); light?.click(); return Boolean(light)`), 10);
await sleep(1500);
shot('5-light-on-dark-phone');
check('the app’s own colors can be chosen', (await run('return document.documentElement.dataset.theme')) === 'light');
await run('location.hash = "#/about"');
await sleep(1000);
await run(`document.querySelector('a[href^="https://www.clearquran"]').click()`);
await sleep(3000);
check('outside links leave the app', !shell('dumpsys activity activities').split('\n').some((l) => /topResumedActivity/.test(l) && l.includes(ID)));

// The store version is shrunk, which can strip out something the app needs, so make sure it opens too.
adb('uninstall', ID);
adb('install', 'android/app/build/outputs/apk/release/app-release.apk');
shell(`am start -W -n ${ID}/.MainActivity`);
const store = await until(() => {
  shell('uiautomator dump /sdcard/ui.xml');
  return /Be ready with an answer/.test(shell('cat /sdcard/ui.xml'));
}, 30);
shot('6-store-version');
check('the store version opens', Boolean(store));

writeFileSync('screens/log.txt', adb('logcat', '-d', '-s', 'Capacitor', 'Capacitor/Console', 'AndroidRuntime', 'InputDispatcher'));
if (failed) {
  console.log(`${failed} check(s) failed`);
  process.exit(1);
}
