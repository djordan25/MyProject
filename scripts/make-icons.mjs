// Renders public/icon.svg to the PNGs the website and the iPhone app need. Android draws its own from the vector files
// in android/app/src/main/res/drawable. Run: npm run icons
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'); // install with: npm i -D playwright
import { readFile } from 'node:fs/promises';

const file = (p) => new URL(`../${p}`, import.meta.url).pathname;
const svg = await readFile(file('public/icon.svg'), 'utf8');
const browser = await chromium.launch();
async function draw(path, size, html, omitBackground = false) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(`<style>*{margin:0}body{display:grid;place-items:center;height:100vh}</style>${html}`);
  await page.screenshot({ path: file(path), omitBackground });
  await page.close();
}
const sized = (s, px) => s.replace('<svg ', `<svg width="${px}" height="${px}" style="display:block" `);

for (const size of [192, 512]) await draw(`public/icon-${size}.png`, size, sized(svg, size), true);

// iPhone: a full square (the phone rounds the corners itself), and the mark alone on the opening screen, light and dark.
const assets = 'ios/App/App/Assets.xcassets';
await draw(`${assets}/AppIcon.appiconset/AppIcon-512@2x.png`, 1024, sized(svg.replace(/ rx="144"/, ''), 1024));
// The icons a Supporter may choose instead (src/lib/support.ts has the same colors, and Android's are in its res folder).
for (const [name, bg, ink] of [['IconPaper', '#f8fafd', '#c74c3d'], ['IconNight', '#0e1216', '#e0624f'], ['IconGold', '#0e1216', '#d9b24c']]) {
  const other = svg.replace(/ rx="144"/, '').replace('fill="#c74c3d"', `fill="${bg}"`).replaceAll('#ffffff', ink);
  await draw(`${assets}/${name}.appiconset/${name}-512@2x.png`, 1024, sized(other, 1024));
}
const mark = svg.replace(/<rect width="512".*?\/>/, '').replaceAll('#ffffff', '#c74c3d');
for (const [name, bg] of [['splash', '#f8fafd'], ['splash-dark', '#0e1216']]) {
  await draw(`${assets}/Splash.imageset/${name}.png`, 2732, `<style>body{background:${bg}}</style>${sized(mark, 620)}`);
}
await browser.close();
console.log('icons written');
