// Talks to App Store Connect for the TestFlight workflow, with the owner's API key.
//   check  before building: is everything on Apple's side in place? Says in plain words what is missing.
//   shop   says how each tip and Supporter plan stands with Apple, and which are missing
//   key    writes the key as a clean file, to the path given
//   team   prints the developer team's ID
//   wait   after sending: waits until Apple has gone through build $BUILD, so that a refused build fails the run
// The repository is public, and so are its logs: the owner's name, address and IDs are hidden from them first.
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
import { createPrivateKey, sign } from 'node:crypto';

const APP = 'com.apologeticstrainer.app';
const API = process.env.APP_STORE_API ?? 'https://api.appstoreconnect.apple.com';
const EVERY = Number(process.env.WAIT_SECONDS ?? 30);
const { APP_STORE_KEY = '', APP_STORE_KEY_ID = '', APP_STORE_ISSUER_ID = '', BUILD = '' } = process.env;
const [command, path] = process.argv.slice(2);

const stop = (why) => { console.log(`::error::${why}`); process.exit(1); };
const hide = (...values) => values.forEach((v) => v && console.log(`::add-mask::${v}`));

// A key pasted without its first and last line, or with its line breaks lost, still works.
const keyId = APP_STORE_KEY_ID.trim(), issuer = APP_STORE_ISSUER_ID.trim();
const body = APP_STORE_KEY.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
const pem = `-----BEGIN PRIVATE KEY-----\n${body.match(/.{1,64}/g)?.join('\n')}\n-----END PRIVATE KEY-----\n`;

const missing = Object.entries({ APP_STORE_KEY: body, APP_STORE_KEY_ID: keyId, APP_STORE_ISSUER_ID: issuer }).filter(([, v]) => !v).map(([k]) => k);
if (command === 'check' && missing.length === 3 && process.env.GITHUB_EVENT_NAME === 'push') {
  console.log('::notice::Nothing was sent to TestFlight: the App Store Connect key is not set up yet. See “Releasing” in the README.');
  process.exit(0);
}
if (missing.length) stop(`Missing from the repository's secrets: ${missing.join(', ')}. See “Releasing” in the README.`);
if (!/^[A-Z0-9]{10}$/.test(keyId)) stop('APP_STORE_KEY_ID should be the 10 letters and digits shown beside the key.');
if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(issuer)) stop('APP_STORE_ISSUER_ID should be the long ID with dashes shown above the list of keys.');
let key;
try { key = createPrivateKey(pem); } catch { stop('APP_STORE_KEY should be the whole text of the .p8 file.'); }

async function get(url) {
  const now = Math.floor(Date.now() / 1000);
  const part = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const text = `${part({ alg: 'ES256', kid: keyId, typ: 'JWT' })}.${part({ iss: issuer, iat: now, exp: now + 600, aud: 'appstoreconnect-v1' })}`;
  const token = `${text}.${sign('sha256', Buffer.from(text), { key, dsaEncoding: 'ieee-p1363' }).toString('base64url')}`;
  const res = await fetch(API + url, { headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(30_000) });
  if (res.ok) return (await res.json()).data;
  const { errors: [error] = [] } = await res.json().catch(() => ({}));
  throw Object.assign(new Error(`Apple answered ${res.status} ${error?.code ?? ''}: ${error?.title ?? ''}`), { status: res.status, code: error?.code ?? '' });
}
const ask = (url) => get(url).catch((e) => {
  if (e.status === 401) stop('Apple does not accept the key. Check that the three secrets come from the same key, and that it has not been revoked.');
  if (/AGREEMENT/.test(e.code)) stop('An agreement is waiting for the account holder. Accept it at https://developer.apple.com/account and at App Store Connect, Business.');
  if (e.status === 403) stop('The key may not do this. It has to be a team key with Admin access: Apple allows no other to sign for the store.');
  stop(e.message);
});
const appId = async () => (await ask(`/v1/apps?filter[bundleId]=${APP}`)).find((a) => a.attributes.bundleId === APP)?.id;
const team = async () => (await ask(`/v1/bundleIds?filter[identifier]=${APP}&limit=200`)).find((b) => b.attributes.identifier === APP)?.attributes.seedId;

if (command === 'key') writeFileSync(path, pem, { mode: 0o600 });

if (command === 'team') process.stdout.write(await team() ?? '');

if (command === 'check' || command === 'hide') {
  hide(keyId, issuer);
  for (const { attributes: a } of await ask('/v1/users?limit=200')) hide(a.username, a.lastName && `${a.firstName} ${a.lastName}`, a.lastName);
  const id = await team();
  if (!id) stop(`The app's ID, ${APP}, is not registered: https://developer.apple.com/account/resources/identifiers/list`);
  hide(id);
}
if (command === 'check') {
  if (!await appId()) stop('The app is not in App Store Connect yet: https://appstoreconnect.apple.com/apps, then +, New App.');
  console.log('Apple’s side is ready.');
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, 'ready=true\n');
}

if (command === 'shop') {
  const app = await appId();
  const groups = await ask(`/v1/apps/${app}/subscriptionGroups?limit=50`);
  const plans = (await Promise.all(groups.map((g) => ask(`/v1/subscriptionGroups/${g.id}/subscriptions?limit=50`)))).flat();
  const tips = await ask(`/v1/apps/${app}/inAppPurchasesV2?limit=200`);
  // What a product has to have before Apple calls it ready. Anything Apple has no answer for counts as not there.
  const has = (url) => get(url).then((d) => (Array.isArray(d) ? d.length > 0 : Boolean(d)), (e) => (e.status === 404 ? false : e.message));
  const parts = async (list) => {
    const lacks = [];
    for (const [what, url] of list) {
      const there = await has(url);
      if (there !== true) lacks.push(there ? `${what} (${there})` : what);
    }
    return lacks.length ? `, without ${lacks.join(', ')}` : '';
  };
  // The names the app asks for, from its own code.
  const wanted = [...new Set(readFileSync('src/lib/support.ts', 'utf8').match(/tip_\d|supporter_\w+/g))];
  for (const id of wanted) {
    const plan = plans.find((x) => x.attributes.productId === id), tip = tips.find((x) => x.attributes.productId === id);
    const lacks = plan
      ? await parts([['a price', `/v1/subscriptions/${plan.id}/prices?limit=1`], ['a display name', `/v1/subscriptions/${plan.id}/subscriptionLocalizations`], ['availability', `/v1/subscriptions/${plan.id}/subscriptionAvailability`], ['a review screenshot', `/v1/subscriptions/${plan.id}/appStoreReviewScreenshot`]])
      : tip
        ? await parts([['a price', `/v1/inAppPurchasePriceSchedules/${tip.id}/manualPrices?limit=1`], ['a display name', `/v2/inAppPurchases/${tip.id}/inAppPurchaseLocalizations`], ['availability', `/v2/inAppPurchases/${tip.id}/inAppPurchaseAvailability`], ['a review screenshot', `/v2/inAppPurchases/${tip.id}/appStoreReviewScreenshot`]])
        : '';
    console.log(`${id}: ${(plan ?? tip)?.attributes.state ?? 'NOT THERE'}${lacks}`);
  }
  for (const g of groups) console.log(`Group of plans${await parts([['a display name', `/v1/subscriptionGroups/${g.id}/subscriptionGroupLocalizations`]]) || ': complete'}`);
  // Whether the app itself may sell, and whether the products are on sale in the United States.
  const own = (await ask(`/v1/bundleIds?filter[identifier]=${APP}&limit=200`)).find((b) => b.attributes.identifier === APP);
  const can = own ? (await ask(`/v1/bundleIds/${own.id}/bundleIdCapabilities`)).map((c) => c.attributes.capabilityType) : [];
  console.log(`In-app purchases for the app’s ID: ${can.includes('IN_APP_PURCHASE') ? 'on' : 'OFF'}`);
  const inUs = async (kind, id) => (await get(`/v1/${kind}/${id}/availableTerritories?limit=200`).catch(() => [])).some((t) => t.id === 'USA');
  for (const x of [...tips, ...plans].filter((x) => wanted.includes(x.attributes.productId))) {
    const sold = plans.includes(x) ? ['subscriptionAvailabilities', await get(`/v1/subscriptions/${x.id}/subscriptionAvailability`).catch(() => null)] : ['inAppPurchaseAvailabilities', await get(`/v2/inAppPurchases/${x.id}/inAppPurchaseAvailability`).catch(() => null)];
    if (!sold[1] || !(await inUs(sold[0], sold[1].id))) console.log(`${x.attributes.productId}: not on sale in the United States`);
  }
  for (const { attributes: a } of [...tips, ...plans]) if (!wanted.includes(a.productId)) console.log(`${a.productId}: ${a.state}, but the app does not ask for it`);
}

if (command === 'wait') {
  const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
  const app = await appId();
  const until = Date.now() + 100 * EVERY * 1000;
  for (let last = ''; ; ) {
    // One failed question is no reason to give up on a build that has already been sent.
    const builds = await get(`/v1/builds?filter[app]=${app}&filter[version]=${BUILD}&filter[preReleaseVersion.version]=${version}`).catch((e) => { console.log(e.message); return []; });
    const state = builds[0]?.attributes.processingState ?? 'not listed yet';
    if (state !== last) console.log(`Build ${BUILD}: ${last = state}`);
    if (state === 'VALID') break;
    if (state === 'FAILED' || state === 'INVALID') stop(`Apple refused build ${BUILD}. It emails the reason to the account holder.`);
    if (Date.now() > until) stop(`Apple has not finished with build ${BUILD}. Look under TestFlight in App Store Connect.`);
    await new Promise((r) => setTimeout(r, EVERY * 1000));
  }
  const groups = await ask(`/v1/betaGroups?filter[app]=${app}&filter[isInternalGroup]=true`);
  if (groups.some((g) => g.attributes.hasAccessToAllBuilds)) console.log(`::notice::Version ${version} (${BUILD}) is in TestFlight.`);
  else console.log(`::warning::Version ${version} (${BUILD}) reached App Store Connect, but no internal testing group receives builds by itself. Make one under TestFlight, with automatic distribution on.`);
}
