// Makes the pictures the App Store and Google Play ask for, from the app itself: each one is a real screen of the phone
// app under two lines of words. Run: npm run shots. They are written to store/, at the sizes the stores name:
//   App Store    iPhone 1206 x 2622 (the size it requires) and 1320 x 2868, PNG with no transparency, ten at most
//                https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications/
//   Google Play  phone 1080 x 1920 (9:16; four or more to be recommended, eight at most), a 1024 x 500 feature graphic
//                and a 512 x 512 icon; words take up no more than a fifth of a picture, and no device is drawn
//                https://support.google.com/googleplay/android-developer/answer/9866151
// Between them, the stores' rules leave out of the words a price, a claim to be the best and a call to download.
import { createRequire } from 'node:module';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';
const { chromium } = createRequire(import.meta.url)('playwright'); // install with: npm i -D playwright

const file = (p) => new URL(`../${p}`, import.meta.url).pathname;
const BLUE = '#0b4066', RED = '#b4382a', INK = '#171c22', BLUSH = '#fbe6e0', WHITE = '#ffffff';

// A learner a few weeks in, so that the screens look as they do in use. The clock is set to the day that record ends on.
const LEARNER = JSON.parse(await readFile(file('scripts/store-learner.json'), 'utf8'));
const NOW = '2026-12-26T09:41:00-06:00', ZONE = 'America/Chicago';
// The app shuffles today's cards. This shuffle has the question and the argument that say the most by themselves.
const SHUFFLE = 1;

/** The feed's card that says this, brought to the top of the screen. Of several wordings, the first that is there. */
const card = async (page, ...wordings) => {
  const at = await page.evaluate((sources) => {
    const feed = document.querySelector('[role=feed]');
    const said = [...feed.children].map((c) => c.innerText.replace(/\s+/g, ' '));
    const i = sources.map((source) => said.findIndex((text) => new RegExp(source).test(text))).find((found) => found >= 0) ?? -1;
    if (i >= 0) feed.scrollTop = feed.children[i].offsetTop;
    return i;
  }, wordings.map((w) => w.source));
  if (at < 0) throw new Error(`Today's cards have none that says ${wordings.join(' or ')}`);
  return page.locator('[role=feed] > *').nth(at);
};

/** The pictures, in the order the stores show them, each with its two lines of words. Google Play takes the first eight. */
const SHOTS = [
  { name: 'be-ready', says: ['Be ready with', 'an answer'], ground: BLUE, to: (page) => card(page, /Someone says/) },
  {
    name: 'strong-answer', says: ['See how a strong', 'answer sounds'], ground: BLUSH,
    to: async (page) => (await card(page, /Someone says/)).getByRole('button', { name: /strong answer/ }).click(),
  },
  { name: 'short-lessons', says: ['Short lessons', 'in plain words'], ground: RED, to: (page) => card(page, /Greek manuscripts/, /Swipe up to read on/) },
  {
    name: 'quick-questions', says: ['Quick questions', 'make it stick'], ground: INK,
    // The right answer is found by trying one on a first visit, and chosen on a second.
    to: async (page, again) => {
      const question = [/What is textual criticism/, /Quick question/];
      const options = (await card(page, ...question)).locator('[role=group] button');
      await options.first().click();
      const right = await options.evaluateAll((all) => all.findIndex((b) => b.dataset.state === 'right'));
      if (right === 0) return;
      await again();
      await (await card(page, ...question)).locator('[role=group] button').nth(right).click();
    },
  },
  { name: 'weak-arguments', says: ['Spot the weak', 'arguments'], ground: BLUSH, to: (page) => card(page, /because it says it is/, /Would you use this argument/) },
  { name: 'guided-path', says: ['A guided path,', 'step by step'], ground: BLUE, route: 'path' },
  { name: 'ways-to-practice', says: ['Nine ways', 'to practice'], ground: RED, route: 'play' },
  { name: 'progress', says: ['Watch your', 'progress grow'], ground: INK, route: 'progress' },
  { name: 'your-conversations', says: ['Made for your', 'conversations'], ground: BLUSH, learner: null },
];

/**
 * `screen` is the phone screen the app is drawn on, in the app's own units, and `scale` how many dots of the picture one
 * of those units takes. It is a whole number: at a fraction, this browser draws stray hairlines that phones do not.
 * `foot` is the room under the screen, `top` the room over the words, and `type` their size. With `lift`, a page is
 * scrolled past its title, to its first card. The heights are ones at which no page ends through a line of words; the
 * script says so when a change to the app has made one do that.
 */
const SETS = [
  { dir: 'app-store/iphone-1206x2622', size: [1206, 2622], screen: [360, 728], scale: 3, foot: 74, top: 84, type: 110, count: 9 },
  { dir: 'app-store/iphone-1320x2868', size: [1320, 2868], screen: [390, 770], scale: 3, foot: 96, top: 142, type: 122, count: 9, lift: true },
  { dir: 'google-play/phone-1080x1920', size: [1080, 1920], screen: [400, 779], scale: 2, foot: 60, top: 74, type: 84, count: 8 },
];

const server = await createServer({ root: file(''), mode: 'native', logLevel: 'error', server: { port: 5320 } });
await server.listen();
const app = server.resolvedUrls.local[0];
const browser = await chromium.launch();
const font = (await readFile(file('node_modules/@fontsource/inter-tight/files/inter-tight-latin-700-normal.woff2'))).toString('base64');
const face = `@font-face { font-family: 'Inter Tight'; font-weight: 700; src: url(data:font/woff2;base64,${font}) format('woff2'); }
  * { margin: 0; box-sizing: border-box; }
  body { position: relative; overflow: hidden; font: 700 16px/1.04 'Inter Tight', sans-serif; letter-spacing: -0.032em; }`;

/** One screen of the app, drawn at exactly the size it has in the picture so that nothing is resized afterward. */
async function screen(shot, { dir, screen: [width, height], scale, lift }) {
  const context = await browser.newContext({
    viewport: { width, height }, deviceScaleFactor: scale, isMobile: true, hasTouch: true,
    colorScheme: 'light', reducedMotion: 'reduce', locale: 'en-US', timezoneId: ZONE,
  });
  await context.clock.install({ time: new Date(NOW) });
  // The same cards in the same order every time, and the same learner on every visit.
  await context.addInitScript(({ learner, audience, shuffle }) => {
    let seed = shuffle;
    Math.random = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    if (location.protocol === 'about:') return;
    localStorage.clear();
    if (learner) {
      localStorage.setItem('apologetics-audience', audience);
      localStorage.setItem('apologetics-progress-v1', JSON.stringify(learner));
    }
  }, { learner: shot.learner === null ? null : LEARNER, audience: 'skeptic', shuffle: SHUFFLE });
  const page = await context.newPage();
  const open = async () => {
    await page.goto('about:blank');
    await page.goto(`${app}#/${shot.route ?? ''}`);
    await page.waitForSelector('main :is(h1, h2, [role=feed])');
    await page.evaluate(() => document.fonts.ready);
  };
  await open();
  await shot.to?.(page, open);
  if (shot.route) {
    if (lift) await page.evaluate(() => scrollTo(0, document.querySelector('main .start').getBoundingClientRect().top - 16));
    const cut = await page.evaluate(() => {
      const edge = document.querySelector('.tabbar').getBoundingClientRect().top;
      const through = ({ top, bottom }) => top < edge - 0.5 && bottom > edge + 0.5;
      const words = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT);
      for (let node = words.nextNode(); node; node = words.nextNode()) {
        const range = document.createRange();
        range.selectNodeContents(node);
        if (node.textContent.trim() && [...range.getClientRects()].some(through)) return node.textContent.trim();
      }
      return [...document.querySelectorAll('main svg')].some((drawing) => through(drawing.getBoundingClientRect())) && 'a drawing';
    });
    if (cut) console.warn(`${dir}, ${shot.name}: the screen ends through “${cut}”. Try another height.`);
  }
  await page.waitForTimeout(900);
  const picture = await page.screenshot();
  await context.close();
  return picture;
}

/** A picture of this size, drawn from HTML. */
async function draw(path, [width, height], html) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(`<!doctype html><meta charset="utf-8"><style>${face} body { width: ${width}px; height: ${height}px; }</style>${html}`);
  await page.evaluate(() => document.fonts.ready);
  const long = await page.evaluate(() => [...document.querySelectorAll('h1')]
    .filter((h) => h.offsetHeight > 2.5 * parseFloat(getComputedStyle(h).lineHeight)).map((h) => h.textContent));
  if (long.length) throw new Error(`${path}: “${long[0]}” takes more than two lines`);
  await writeFile(file(path), await page.screenshot());
  await page.close();
}

await Promise.all(SETS.map(async (set) => {
  await rm(file(`store/${set.dir}`), { recursive: true, force: true });
  await mkdir(file(`store/${set.dir}`), { recursive: true });
  const [width] = set.size;
  const wide = set.screen[0] * set.scale, side = (width - wide) / 2;
  for (const [i, shot] of SHOTS.slice(0, set.count).entries()) {
    const picture = await screen(shot, set);
    const light = shot.ground === BLUSH;
    await draw(`store/${set.dir}/${i + 1}-${shot.name}.png`, set.size, `
      <style>
        body { background: ${shot.ground}; color: ${light ? INK : WHITE}; }
        h1 { position: absolute; left: ${side}px; right: ${side}px; top: ${set.top}px; font-size: ${set.type}px; }
        img { position: absolute; left: ${side}px; bottom: ${set.foot}px; width: ${wide}px; border-radius: ${Math.round(wide * 0.085)}px;
          box-shadow: 0 ${Math.round(width / 40)}px ${Math.round(width / 14)}px rgb(0 0 0 / ${light ? 0.22 : 0.3}), 0 0 0 1px rgb(0 0 0 / 0.08); }
      </style>
      <h1>${shot.says.join('<br>')}</h1><img src="data:image/png;base64,${picture.toString('base64')}">`);
  }
}));

// Google Play's wide picture: the name, what the app is for, and a card of it. It crops the edges, so they are left bare.
const seal = (await readFile(file('public/icon.svg'), 'utf8')).replace('<svg ', '<svg width="56" height="56" ');
await mkdir(file('store/google-play'), { recursive: true });
await draw('store/google-play/feature-graphic-1024x500.png', [1024, 500], `
  <style>
    body { background: ${BLUE}; color: ${WHITE}; }
    .name { position: absolute; left: 112px; top: 132px; display: flex; align-items: center; gap: 16px; font-size: 27px; font-weight: 700; letter-spacing: -0.015em; }
    h1 { position: absolute; left: 112px; top: 222px; width: 420px; font-size: 68px; }
    .card { position: absolute; left: 612px; top: 74px; width: 300px; height: 352px; padding: 28px 24px; border-radius: 34px; background: ${RED};
      transform: rotate(5deg); box-shadow: 0 24px 60px rgb(0 0 0 / 0.3); font-size: 15px; letter-spacing: -0.01em; }
    .card b { display: block; margin-top: 58px; padding: 20px 22px; border-radius: 24px; background: ${WHITE}; color: ${INK}; font-size: 27px; line-height: 1.12; letter-spacing: -0.025em; }
    .card i { position: absolute; left: 24px; right: 24px; bottom: 28px; padding: 15px 0; border-radius: 18px; background: ${WHITE}; color: ${RED}; font-style: normal; text-align: center; font-size: 16px; }
  </style>
  <div class="name">${seal} Apologetics Trainer</div>
  <h1>Be ready with an answer</h1>
  <div class="card">Someone says<b>That’s true for you, but it’s not true for me.</b><i>Show a strong answer</i></div>`);

// Its icon is a full square, since the store rounds the corners itself, and a PNG with a transparency channel, which is what
// it asks for. A screenshot has none, so this one is drawn on a canvas.
const square = (await readFile(file('public/icon.svg'), 'utf8')).replace(' rx="144"', '');
const easel = await browser.newPage();
const icon = await easel.evaluate(async (svg) => {
  const image = new Image();
  image.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  await image.decode();
  const canvas = Object.assign(document.createElement('canvas'), { width: 512, height: 512 });
  canvas.getContext('2d').drawImage(image, 0, 0, 512, 512);
  return canvas.toDataURL('image/png').split(',')[1];
}, square);
await writeFile(file('store/google-play/icon-512x512.png'), Buffer.from(icon, 'base64'));

await browser.close();
await server.close();
console.log('store pictures written');
