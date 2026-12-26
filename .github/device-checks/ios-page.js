// Runs inside a test copy of the iPhone app; see ios.sh. Never part of the real app.
(async () => {
  const { Preferences, LocalNotifications, TextToSpeech } = Capacitor.Plugins;
  const log = (s) => console.log(`CHECK ${s}`);
  const check = (name, ok, detail = '') => log(`${ok ? 'ok' : 'FAIL'} ${name}${detail === '' ? '' : ` (${detail})`}`);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // Pictures are asked for through the log and can take a while, so the screen is held still for each one.
  const shot = async (name, hold = 9000) => { await sleep(1500); log(`shot ${name}`); await sleep(hold); };
  const until = async (fn, seconds) => {
    for (let i = 0; i < seconds * 4; i++) {
      const v = await fn();
      if (v) return v;
      await sleep(250);
    }
    return null;
  };
  const text = () => document.querySelector('main')?.innerText ?? '';
  const button = (re) => [...document.querySelectorAll('button')].find((b) => re.test(b.textContent));
  const within = (p, seconds) => Promise.race([p, sleep(seconds * 1000).then(() => 'no answer')]);

  try {
    // Second half, after the page has been loaded again with its storage emptied.
    if ((await Preferences.get({ key: 'check-half' })).value) {
      await Preferences.remove({ key: 'check-half' });
      await until(() => text(), 60);
      check('brings back lost progress', localStorage['apologetics-audience'] === 'skeptic' && /"xp":45/.test(localStorage['apologetics-progress-v1'] ?? ''));
      check('brings back the reminder setting', /"on":true/.test(localStorage['apologetics-reminders'] ?? ''));
      log('done');
      return;
    }

    check('opens to the first question', await until(() => /Be ready with an answer/.test(text()), 60));
    await shot('1-first-run');
    button(/skeptical/i).click();
    check('answering it opens the feed', await until(() => /What would you say/.test(text()), 10));
    await shot('2-home', 15000);
    await shot('2-home-later', 15000);

    location.hash = '#/progress';
    const toggle = await until(() => document.querySelector('[role=switch]'), 10);
    toggle.click();
    check('the reminder turns on', await until(() => toggle.getAttribute('aria-checked') === 'true', 30));
    const waiting = async () => (await LocalNotifications.getPending()).notifications.length;
    check('leaves reminders waiting', await until(async () => (await waiting()) >= 19, 20), await waiting());
    toggle.scrollIntoView({ block: 'center' });
    await shot('3-reminder-on');

    const arrived = new Promise((resolve) => LocalNotifications.addListener('localNotificationReceived', (n) => resolve(n.title)));
    const at = new Date(Date.now() + 75000);
    const time = `${String(at.getHours()).padStart(2, '0')}:${String(at.getMinutes()).padStart(2, '0')}`;
    const input = document.querySelector('input[type=time]');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, time);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    log(`waiting for the ${time} reminder`);
    const title = await within(arrived, 150);
    log('shot 4-reminder');
    check('the reminder arrives', /practice|review/i.test(title), title);
    await sleep(8000);

    // Only now, because the app does not remind anyone who has already practiced that day.
    location.hash = '#/';
    await until(() => button(/Show a strong answer/), 10);
    button(/Show a strong answer/).click();
    (await until(() => button(/^Solid$/), 10)).click();
    const award = await until(() => document.querySelector('.award-close'), 10);
    check('the first answer earns its award', award);
    await shot('4-award');
    award?.click();
    document.querySelectorAll('.fcard')[0].querySelector('[data-next]').click();
    const feed = document.querySelector('[role=feed]');
    check('Next moves to the second card', await until(() => Math.abs(feed.scrollTop - feed.children[1].offsetTop) < 2, 10), `${feed.scrollTop} of ${feed.children[1].offsetTop}`);
    await shot('4-second-card', 15000);

    const from = Date.now();
    const spoke = await within(TextToSpeech.speak({ text: 'Always be prepared to give a defense.', lang: 'en-US', category: 'playback' }).then(() => 'spoke', (e) => String(e.message)), 60);
    check('reads aloud', spoke === 'spoke' && Date.now() - from > 500, `${spoke}, ${Date.now() - from} ms`);

    location.hash = '#/progress'; // the feed has no footer, where the theme button is
    await until(() => document.querySelector('.theme-toggle')?.offsetParent, 10);
    document.querySelector('.theme-toggle').click(); // auto to light
    await sleep(500);
    document.querySelector('.theme-toggle').click(); // light to dark
    location.hash = '#/about';
    await until(() => /What this is/.test(text()), 10);
    await sleep(500);
    check('switches to the dark theme', document.documentElement.dataset.theme === 'dark');
    await shot('5-dark');

    await sleep(1000);
    await Preferences.set({ key: 'apologetics-progress-v1', value: JSON.stringify({ xp: 45, lessonsRead: {}, drills: {}, days: [] }) });
    await Preferences.set({ key: 'check-half', value: '2' });
    localStorage.clear();
    location.reload();
  } catch (e) {
    check('no errors', false, String(e?.stack ?? e).replace(/\s+/g, ' '));
    log('done');
  }
})();
