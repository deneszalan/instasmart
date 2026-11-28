// The YouTube thumbnail of biz-carwash: node thumb.mjs -> thumbnail.png (1280x720).
// Loads the film's page like render.mjs, asks the scene to paint window.drawThumbnail() at 1920x1080, and scales it down.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from '/home/user/instasmart/node_modules/playwright-core/index.mjs';
const here = dirname(fileURLToPath(import.meta.url)), studio = dirname(here);
const catalog = JSON.parse(readFileSync('/home/user/instasmart/explainers/fonts/catalog.json', 'utf8'));
const fonts = Object.fromEntries(Object.entries(catalog).map(([n, f]) => [n, { files: f.files.map(({ file, weight, style }) => ({ file, weight, style })) }]));
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium' });
try {
  const page = await browser.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript({ content: `window.FONTS = ${JSON.stringify(fonts)};` });
  await page.goto(`${pathToFileURL(join(studio, 'page.html')).href}?video=biz-carwash`);
  await page.waitForFunction('"ready" in window', null, { timeout: 60000 });
  await page.evaluate('window.ready');
  const b64 = await page.evaluate(() => {
    const big = window.drawThumbnail();
    const c = document.createElement('canvas'); c.width = 1280; c.height = 720;
    const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(big, 0, 0, 1280, 720);
    return c.toDataURL('image/png').split(',')[1];
  });
  writeFileSync(join(here, 'thumbnail.png'), Buffer.from(b64, 'base64'));
  console.log(`thumbnail.png written${errors.length ? `; page errors: ${errors.join(' | ')}` : ''}`);
} finally {
  await browser.close();
}
