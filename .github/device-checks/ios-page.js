// Runs inside a test copy of the iPhone app; see ios.sh. Never part of the real app.
(async () => {
  const { Preferences, LocalNotifications, SplashScreen, TextToSpeech } = Capacitor.Plugins;
  const log = (s) => console.log(`CHECK ${s}`);
  const check = (name, ok, detail = '') => log(`${ok ? 'ok' : 'FAIL'} ${name}${detail === '' ? '' : ` (${detail})`}`);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // Pictures are asked for through the log and can take a while, so the screen is held still for each one. A slow machine
  // can also be late to draw the screen in the first place.
  const drawn = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const shot = async (name, hold = 9000) => { await within(drawn(), 60); await sleep(1500); log(`shot ${name}`); await sleep(hold); };
  const until = async (fn, seconds) => {
    for (let i = 0; i < seconds * 4; i++) {
      const v = await fn();
      if (v) return v;
      await sleep(250);
    }
    return null;
  };
  const text = () => document.querySelector('main')?.innerText ?? '';
  /** The room the phone's own bars take at the top and bottom of the screen. */
  const insets = () => {
    const probe = document.body.appendChild(Object.assign(document.createElement('div'), { style: 'position:fixed;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)' }));
    const { paddingTop, paddingBottom } = getComputedStyle(probe);
    probe.remove();
    return [parseFloat(paddingTop), parseFloat(paddingBottom)];
  };
  const button = (re) => [...document.querySelectorAll('button')].find((b) => re.test(b.textContent));
  const within = (p, seconds) => Promise.race([p, sleep(seconds * 1000).then(() => 'no answer')]);

  // The app's own copy of the launch screen is there for a moment only, so it is caught as it comes.
  let launch;
  new MutationObserver(() => { launch ??= document.querySelector('.launch:not(.leaving)')?.cloneNode(true); }).observe(document.documentElement, { childList: true, subtree: true });

  try {
    // Second half, after the page has been loaded again with its storage emptied.
    if ((await Preferences.get({ key: 'check-half' })).value) {
      await Preferences.remove({ key: 'check-half' });
      await until(() => text(), 60);
      check('brings back lost progress', localStorage['apologetics-audience'] === 'skeptic' && /"xp":45/.test(localStorage['apologetics-progress-v1'] ?? ''));
      check('brings back the reminder setting', /"on":true/.test(localStorage['apologetics-reminders'] ?? ''));
      check('the launch screen moves away', launch && await until(() => !document.querySelector('.launch'), 20));
      // The two must look the same, or the shield jumps as one takes over from the other.
      await within(SplashScreen.show({ autoHide: false, fadeInDuration: 0 }), 10);
      await shot('6-launch-phone');
      await within(SplashScreen.hide({ fadeOutDuration: 0 }), 10);
      document.body.append(launch);
      await shot('6-launch-app');
      launch.remove();
      log('done');
      return;
    }

    check('opens by saying what it is for', await until(() => /Be ready with an answer/.test(text()), 60));
    // It has the whole screen, and keeps clear of the phone's own bars. It is given a moment to come in first: a slow
    // machine can ask while the screen is still being put together, and then measures a screen nobody sees.
    const tabs = () => getComputedStyle(document.querySelector('.tabbar')).display !== 'none';
    // A slow simulator says how much room they take only after the page has been drawn.
    await until(() => insets()[0] > 0, 20);
    const [top, bottom] = insets();
    const first = (last) => {
      const card = document.querySelector('.welcome article').getBoundingClientRect();
      const sign = document.querySelector('.welcome-brand').getBoundingClientRect(), foot = document.querySelector(last).getBoundingClientRect();
      const room = [sign.top - top, card.bottom - foot.bottom - bottom];
      const still = !document.querySelector('.welcome').getAnimations({ subtree: true }).length;
      return {
        whole: still && !tabs() && card.top === 0 && card.bottom >= innerHeight && room.every((r) => r >= 0),
        seen: `${room[0]} above, ${room[1]} below, insets ${top} ${bottom}, card ${card.top} to ${card.bottom} of ${innerHeight}, tabs ${tabs()}, still ${still}`,
      };
    };
    await until(() => first('.opening .fbtn').whole, 20);
    check('the first screen has the whole screen', first('.opening .fbtn').whole, first('.opening .fbtn').seen);
    await shot('1-first-run', 20000); // the first picture is the slowest to be taken
    button(/Get started/).click();
    check('and lifts away from the question', await until(() => !document.querySelector('.opening') && /Who are you preparing to talk with/.test(text()), 10));
    await until(() => first('.welcome .fnote').whole, 10);
    check('which has the whole screen too', first('.welcome .fnote').whole, first('.welcome .fnote').seen);
    await shot('1-question');
    button(/skeptical/i).click();
    check('answering it shows how the app works', await until(() => !document.querySelector('.welcome') && document.querySelector('.intro .fcard'), 10));
    await shot('1-how');
    for (let i = 0; i < 5; i++) {
      document.querySelectorAll('.intro .fcard')[i].querySelector('[data-next]').click();
      await sleep(1200);
      if (i > 0) await shot(`1-how-${i + 2}`);
    }
    button(/^Start today/).click();
    check('and then opens the feed', await until(() => !document.querySelector('.intro') && button(/Show a strong answer/) && tabs(), 10));
    await shot('2-home', 15000);
    await shot('2-home-later', 15000);

    location.hash = '#/settings';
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
    (await until(() => button(/^Hide the answer/), 10)).click();
    check('an answer can be hidden again', await until(() => button(/Show it again/) && !document.querySelector('.fanswer'), 5));
    button(/Show it again/)?.click();
    (await until(() => button(/^Solid$/), 10)).click();
    const award = await until(() => document.querySelector('.award-close'), 10);
    check('the first answer earns its award', award);
    await shot('4-award');
    award?.click();
    document.querySelectorAll('.fcard')[0].querySelector('[data-next]').click();
    const feed = document.querySelector('[role=feed]');
    check('Next moves to the second card', await until(() => Math.abs(feed.scrollTop - feed.children[1].offsetTop) < 2, 10), `${feed.scrollTop} of ${feed.children[1].offsetTop}`);
    await shot('4-second-card', 15000);

    // A section of a track opens under its heading, smoothly.
    location.hash = '#/track/foundations';
    const heading = await until(() => document.querySelectorAll('.leg [aria-expanded=false]')[1], 10);
    // A phone's pages have no top bar of the app's own: they start under the phone's.
    const starts = document.querySelector('main').firstElementChild.getBoundingClientRect().top;
    check('a page starts just under the status bar', !document.querySelector('.appbar').offsetHeight && starts >= top && starts < top + 40, `${starts} with an inset of ${top}`);
    await shot('4-track');
    const fold = heading.closest('.leg').querySelector('.fold');
    let moved = false;
    fold.addEventListener('transitionrun', (e) => { moved ||= e.propertyName === 'grid-template-rows'; });
    heading.click();
    check('a section of the track opens', await until(() => moved && !fold.getAnimations().length && fold.offsetHeight > 100, 10), `${fold.offsetHeight} high, moved ${moved}`);
    location.hash = '#/progress';
    await until(() => document.querySelector('.awards'), 10);
    await shot('4-progress');

    // The big card on the Practice page grows into a round, which opens with the objection on that card.
    location.hash = '#/play';
    const start = await until(() => document.querySelector('.start:has(.fbubble) a'), 10);
    await shot('4-practice');
    const onCard = document.querySelector('.start .fbubble').textContent;
    const spot = start.getBoundingClientRect();
    let grew = false;
    const { animate } = Element.prototype;
    Element.prototype.animate = function (...how) {
      grew ||= this.matches('.round');
      return animate.apply(this, how);
    };
    // As a finger's tap arrives. A plain click() counts as the keyboard's, and nothing grows for that.
    start.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1, clientX: spot.left + spot.width / 2, clientY: spot.top + spot.height / 2 }));
    const round = await until(() => document.querySelector('.round'), 10);
    const covers = () => [40, innerHeight - 40].every((y) => document.elementFromPoint(innerWidth / 2, y)?.closest('.round'));
    const grown = await until(() => grew && !round.getAnimations().length && covers(), 12);
    Element.prototype.animate = animate;
    check('the big card grows into its round', grown, `grew ${grew}, ${round.getAnimations().length} still moving, covers the screen ${covers()}`);
    check('which opens with its objection', round.querySelector('.fbubble').textContent === onCard, onCard);
    await shot('4-practice-round');
    document.querySelector('[aria-label=Close]').click();
    await until(() => location.hash === '#/play', 10);

    // A round has the whole screen, and what it asks for stays clear of the phone's own bars.
    (await until(() => document.querySelector('a[href="#/quiz"]'), 10)).click();
    check('a round has the whole screen', await until(() => document.querySelector('.round .fcard') && getComputedStyle(document.querySelector('.tabbar')).display === 'none', 10));
    document.querySelector('.fcard [role=group] button').click();
    const next = await until(() => document.querySelector('.fcard [data-next]'), 10);
    await sleep(1500);
    const above = document.querySelector('[aria-label=Close]').getBoundingClientRect().top - top;
    const below = innerHeight - bottom - next.getBoundingClientRect().bottom;
    check('its buttons are clear of the phone’s bars', above >= 0 && below >= 0, `${above} above, ${below} below, insets ${top} ${bottom}`);
    await shot('4-round', 12000);
    document.querySelector('[aria-label=Options]').click();
    await shot('4-round-options', 12000);
    document.querySelector('.sheet-close').click();
    document.querySelector('[aria-label=Close]').click();
    check('closing it goes back', await until(() => location.hash === '#/play', 10), location.hash);

    // Typing an answer: the phone's keyboard must leave the box, and the button under it, in view. The card moves into the
    // space that is left, which takes a phone a moment and a slow simulator seconds. So it is followed until it has stood
    // still for one, and each step is written down.
    const tall = visualViewport.height;
    location.hash = '#/practice';
    (await until(() => button(/^Type it$/), 10)).click();
    const pressed = Date.now();
    const steps = [];
    const note = (what) => steps.at(-1)?.endsWith(what) || steps.push(`${Date.now() - pressed} ms: ${what}`);
    for (const event of ['resize', 'scroll']) visualViewport.addEventListener(event, () => note(event));
    const box = await until(() => document.querySelector('.fcard textarea'), 10);
    const keys = await until(() => visualViewport.height < tall - 100, 10);
    let last = '';
    let still = 0;
    const fits = await until(() => {
      const [boxAt, buttonAt] = [box, button(/strong answer$/)].map((e) => e.getBoundingClientRect()).map((r) => [Math.round(r.top), Math.round(r.bottom)]);
      const { offsetTop, pageTop, height, scale } = visualViewport;
      // Where the part that is seen starts, by the same measure as the box and the button. offsetTop should say so too, but
      // when the phone has moved the page itself to show the box, it can go on telling where that was before the move.
      const from = pageTop + document.documentElement.getBoundingClientRect().top;
      const [seenFrom, seenTo] = [from, from + height].map(Math.round);
      const now = `box ${boxAt.join('–')}, button ${buttonAt.join('–')}, seen ${seenFrom}–${seenTo} (offset ${Math.round(offsetTop)}, page ${Math.round(pageTop)}), scrolled ${Math.round(document.querySelector('[role=feed]').scrollTop)}, zoom ${scale}`;
      still = now === last ? still + 1 : 0;
      if (!still) note(now);
      last = now;
      return still >= 4 && boxAt[0] >= seenFrom && boxAt[1] <= buttonAt[0] && buttonAt[1] <= seenTo && scale === 1;
    }, keys ? 12 : 2);
    const where = `was ${Math.round(tall)}; ${steps.join('; ')}`;
    if (keys) check('the keyboard leaves the box and its button in view', fits, where);
    else log(`no keyboard came up, so typing was not checked (${where})`);
    await shot('4-typing', 20000);
    box.blur();
    const whole = () => Math.abs(document.querySelector('.app').getBoundingClientRect().bottom - innerHeight) < 1 && visualViewport.offsetTop === 0;
    check('the card has the whole screen again', await until(whole, 10), `${Math.round(document.querySelector('.app').getBoundingClientRect().bottom)} of ${innerHeight}`);
    document.querySelector('[aria-label=Close]').click();
    await until(() => location.hash === '#/play', 10);

    // Typing a long passage into its own blanks: the line being typed stays under the top of the screen and over the
    // buttons, and those stay over the keyboard, however far it has got.
    location.hash = '#/verses/practice?ref=Philippians%202%3A5-11';
    for (const on of [/^Hide some words/, /^Hide more words/, /^Leave only/, /^Type it$/]) {
      (await until(() => button(on), 10)).click();
      await sleep(700);
    }
    const typing = await until(() => document.activeElement?.matches('.fwrite'), 10);
    const up = await until(() => visualViewport.height < tall - 100, 10);
    const words = [...document.querySelectorAll('.fwritten p > span')].map((s) => s.textContent.replace('blank, starting with ', '').toLowerCase().replace(/[^a-z]/g, ''));
    const line = () => {
      const of = (what) => { const r = document.querySelector(what).getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom)]; };
      const seenTo = Math.round(visualViewport.pageTop + document.documentElement.getBoundingClientRect().top + visualViewport.height);
      const [head, now, foot] = [of('.rhead'), of('.fnow'), of("[data-ed-glide='actions']")];
      return { fits: head[0] >= 0 && now[0] >= head[1] && now[1] <= foot[0] && foot[1] <= seenTo + 1, seen: `bar to ${head[1]}, line ${now.join('–')}, buttons ${foot.join('–')}, seen to ${seenTo}` };
    };
    for (const [from, to] of [[0, 25], [25, 50], [50, 75]]) {
      for (const word of words.slice(from, to)) {
        for (const c of `${word} `) document.execCommand('insertText', false, c);
        await sleep(40);
      }
      await until(() => line().fits, 10);
      await sleep(1000);
      check(`the line being typed is in view after ${to} words`, typing && line().fits && document.querySelectorAll('.fwritten .miss').length === 0, `${line().seen}, ${up ? 'with' : 'without'} the keyboard`);
      if (to === 50) await shot('4-typing-passage', 15000);
    }
    document.activeElement.blur();
    document.querySelector('[aria-label=Close]').click();
    await until(() => location.hash === '#/play', 10);

    const from = Date.now();
    const spoke = await within(TextToSpeech.speak({ text: 'Always be prepared to give a defense.', lang: 'en-US', category: 'playback' }).then(() => 'spoke', (e) => String(e.message)), 60);
    check('reads aloud', spoke === 'spoke' && Date.now() - from > 500, `${spoke}, ${Date.now() - from} ms`);

    location.hash = '#/settings';
    (await until(() => document.querySelector('[aria-label=Colors] [value=dark]'), 10)).click();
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
