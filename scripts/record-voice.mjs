// Records what the app reads aloud with ElevenLabs, one MP3 for each text in src/lib/spoken.ts, named after its words.
// Texts that already have a recording are left alone, so after an edit only what changed is recorded again.
//   node scripts/record-voice.mjs --to voice --reader philippa --what answers [--most 270000] [--dry]
// It spends the credits of the account whose key is in ELEVENLABS_API_KEY: --dry says how many without using any, and
// --most stops before that many characters have been sent. Needs ffmpeg.
import { execFile } from 'node:child_process';
import { mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseArgs, promisify } from 'node:util';
import { createServer } from 'vite';

const run = promisify(execFile);
const VOICES = { philippa: 'IbXTsH7MlHi5GQco8zZH', james: 'q4WQcBsnrQJOQ9ZzbbEC' }; // Philippa - Clear British Narrator; James - British Technical Narrator
const MODEL = 'eleven_v4';
const API = process.env.ELEVENLABS_API ?? 'https://api.elevenlabs.io';
const AT_ONCE = 4;
const LOUDNESS = -18; // LUFS, so that every recording is as loud as the next

const { values: o } = parseArgs({ options: { to: { type: 'string' }, reader: { type: 'string' }, what: { type: 'string' }, most: { type: 'string' }, dry: { type: 'boolean' } } });
const voice = VOICES[o.reader];
if (!voice || !o.to || !['answers', 'passages', 'everything'].includes(o.what)) throw new Error('Say --to a folder, --reader philippa or james, and --what: answers, passages or everything');
const most = o.most === undefined ? Infinity : Number(o.most);
if (!(most > 0)) throw new Error('--most is a number of characters');

const vite = await createServer({ server: { middlewareMode: true, ws: false, hmr: false }, appType: 'custom', logLevel: 'error' });
const [{ recordings }, { clipName }, { topics }] = await Promise.all(['/src/lib/spoken.ts', '/src/lib/clips.ts', '/src/content/index.ts'].map((f) => vite.ssrLoadModule(f)));
const lists = recordings(topics, JSON.parse(await readFile(new URL('../src/content/data/passages.json', import.meta.url), 'utf8')));
await vite.close();

const dir = join(o.to, o.reader);
await mkdir(dir, { recursive: true });
const all = Object.values(lists).flat();
const have = new Set((await readdir(dir)).filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4)));
const wanted = new Set(all.map(clipName));
const old = [...have].filter((n) => !wanted.has(n));
const texts = [...(o.what === 'passages' ? [] : lists.answers), ...(o.what === 'answers' ? [] : lists.passages)];
const missing = texts.filter((t) => !have.has(clipName(t)));
const length = (ts) => ts.reduce((n, t) => n + t.length, 0);
console.log(`${o.reader}, ${o.what}: ${texts.length} texts, ${missing.length} to record (${length(missing).toLocaleString('en-US')} characters); ${old.length} recordings are of words no longer used`);
if (o.dry) process.exit();
const key = process.env.ELEVENLABS_API_KEY;
if (!key) throw new Error('ELEVENLABS_API_KEY is missing');

// Only what is made on a paid plan may be used in an app: https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform
const account = await fetch(`${API}/v1/user/subscription`, { headers: { 'xi-api-key': key } });
if (!account.ok) throw new Error(`ElevenLabs did not accept the key (${account.status}). It needs permission for Text to Speech, and to read Voices and User.`);
if (['free', 'payg', undefined].includes((await account.json()).tier)) throw new Error('The ElevenLabs account is not on a paid plan yet, so its recordings could not be used in the app');

/** Refused for a reason that trying again will not change: the key, the credits, or the plan. */
class Stop extends Error {}

const pause = (ms) => new Promise((r) => setTimeout(r, ms));
async function speech(text) {
  for (let attempt = 1; ; attempt++) {
    const r = await fetch(`${API}/v1/text-to-speech/${voice}?output_format=mp3_44100_128`, {
      method: 'POST', headers: { 'xi-api-key': key, 'content-type': 'application/json' }, body: JSON.stringify({ text, model_id: MODEL, seed: 7 }), signal: AbortSignal.timeout(180_000),
    }).catch((e) => ({ ok: false, status: 0, text: async () => e.message }));
    if (r.ok) return { bytes: Buffer.from(await r.arrayBuffer()), cost: Number(r.headers.get('character-cost')) || 0 };
    const why = `${r.status} ${(await r.text()).slice(0, 200)}`;
    if ([401, 402, 403].includes(r.status) || /quota|credit/i.test(why)) throw new Stop(why);
    if (attempt === 5 || (r.status >= 400 && r.status < 500 && r.status !== 429)) throw new Error(why);
    await pause(2000 * 2 ** attempt);
  }
}

/** Evens out the loudness and makes the file small. Returns how long it lasts, in seconds. */
async function finish(bytes, name) {
  const [raw, small] = [join(tmpdir(), `${o.reader}-${name}.mp3`), join(tmpdir(), `${o.reader}-${name}-small.mp3`)];
  await writeFile(raw, bytes);
  const { stderr } = await run('ffmpeg', ['-hide_banner', '-i', raw, '-af', 'ebur128', '-f', 'null', '-']);
  const loud = Number(stderr.match(/I:\s+(-?[\d.]+) LUFS(?![\s\S]*I:\s)/)?.[1]);
  const gain = Number.isFinite(loud) ? Math.max(-8, Math.min(10, LOUDNESS - loud)) : 0;
  await run('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-af', `volume=${gain.toFixed(1)}dB,alimiter=limit=0.89:level=false`, '-ac', '1', '-ar', '24000', '-c:a', 'libmp3lame', '-b:a', '40k', '-map_metadata', '-1', small]);
  const { stdout } = await run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', small]);
  await writeFile(join(dir, `${name}.part`), await readFile(small));
  await rename(join(dir, `${name}.part`), join(dir, `${name}.mp3`));
  await Promise.all([rm(raw), rm(small)]);
  return Number(stdout);
}

const left = [...missing];
let sent = 0, cost = 0, done = 0, stopped = '';
const odd = [], failed = [];
async function work() {
  while (left.length && !stopped) {
    if (sent + left[0].length > most) return void (stopped = `the limit of ${most.toLocaleString('en-US')} characters`);
    const text = left.shift();
    sent += text.length;
    try {
      const { bytes, cost: paid } = await speech(text);
      cost += paid;
      const seconds = await finish(bytes, clipName(text));
      // People and these voices read about sixteen characters a second. Far from that, something was left out or made up.
      if (text.length > 60 && (text.length / seconds < 9 || text.length / seconds > 24)) odd.push(`${clipName(text)} ${Math.round(text.length / seconds)}/s ${text.slice(0, 60)}`);
      if (++done % 100 === 0) console.log(`${done} of ${missing.length} recorded`);
    } catch (e) {
      if (e instanceof Stop) stopped = e.message;
      failed.push(`${clipName(text)} ${e.message}`);
    }
  }
}
await Promise.all(Array.from({ length: AT_ONCE }, work));
for (const n of old) await rm(join(dir, `${n}.mp3`));
console.log(`Recorded ${done} of ${missing.length}: ${sent.toLocaleString('en-US')} characters sent, ${cost.toLocaleString('en-US')} credits by ElevenLabs' count.`);
if (stopped) console.log(`Stopped early: ${stopped}`);
if (odd.length) console.log(`Read much faster or slower than the rest, so worth a listen:\n  ${odd.join('\n  ')}`);
if (failed.length) console.log(`Not recorded:\n  ${failed.slice(0, 20).join('\n  ')}`);
if (missing.length && !done) process.exit(1);
