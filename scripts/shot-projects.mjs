import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = 'http://localhost:3000';
const OUT = path.join(process.cwd(), 'screenshots', 'qa', 'projects');
fs.mkdirSync(OUT, { recursive: true });

const shots = [
  { name: 'desktop-1440', width: 1440, height: 900, items: [
    { route: '/projects/trio', file: 'trio-canvas.png', selector: 'section[aria-label="TRIO interactive architecture"]' },
    { route: '/projects/nexus', file: 'nexus-canvas.png', selector: 'section[aria-label="NEXUS interactive architecture"]' },
  ] },
  { name: 'mobile-390', width: 390, height: 844, items: [
    { route: '/projects/trio', file: 'trio-canvas.png', selector: 'section[aria-label="TRIO interactive architecture"]' },
    { route: '/projects/nexus', file: 'nexus-canvas.png', selector: 'section[aria-label="NEXUS interactive architecture"]' },
  ] },
  { name: 'laptop-1024', width: 1024, height: 768, items: [
    { route: '/projects/trio', file: 'trio-canvas.png', selector: 'section[aria-label="TRIO interactive architecture"]' },
    { route: '/projects/nexus', file: 'nexus-canvas.png', selector: 'section[aria-label="NEXUS interactive architecture"]' },
  ] },
];

const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
for (const vp of shots) {
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
  const dir = path.join(OUT, vp.name);
  fs.mkdirSync(dir, { recursive: true });
  for (const item of vp.items) {
    const page = await context.newPage();
    await page.goto(BASE + item.route, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForSelector('canvas', { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(3600);
    await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64, behavior: 'instant' });
    }, item.selector);
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(dir, item.file) });
    await page.close();
  }
  await context.close();
}
await browser.close();
console.log('done');
