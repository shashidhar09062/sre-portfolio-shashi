import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE_URL = 'http://localhost:3000';
const OUT = path.join(process.cwd(), 'screenshots', 'qa');
fs.mkdirSync(OUT, { recursive: true });

const SECTIONS = ['home', 'about', 'skills', 'experience', 'projects', 'principles', 'education', 'contact', 'footer'];
const VIEWPORTS = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'laptop-1024', width: 1024, height: 768 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-360', width: 360, height: 780 },
];

const report = { consoleErrors: [], pageErrors: [], failedRequests: [], viewports: {}, captures: [] };

async function run() {
  const browser = await chromium.launch({
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
  });

  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    page.on('console', (msg) => {
      if (msg.type() === 'error') report.consoleErrors.push({ viewport: vp.name, text: msg.text() });
    });
    page.on('pageerror', (err) => report.pageErrors.push({ viewport: vp.name, text: String(err) }));
    page.on('requestfailed', (req) => {
      if (!req.url().includes('favicon')) report.failedRequests.push({ viewport: vp.name, url: req.url() });
    });

    await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(4500);

    const dir = path.join(OUT, vp.name);
    fs.mkdirSync(dir, { recursive: true });

    // hero viewport capture
    await page.screenshot({ path: path.join(dir, 'home-viewport.png') });
    report.captures.push(`${vp.name}/home-viewport.png`);

    // hero animation check: compare two canvas frames 1.2s apart
    let animDiff = 0;
    const heroCanvas = page.locator('#home canvas').first();
    if (await heroCanvas.count()) {
      const f1 = await heroCanvas.screenshot();
      await page.waitForTimeout(1200);
      const f2 = await heroCanvas.screenshot();
      const n = Math.min(f1.length, f2.length);
      for (let i = 0; i < n; i++) if (f1[i] !== f2[i]) animDiff++;
      report.viewports[vp.name] = report.viewports[vp.name] || {};
      report.viewports[vp.name].heroAnimDiff = animDiff;
    }

    // hover test on desktop: move pointer over the data centre and read inspector
    if (vp.name === 'desktop-1440') {
      const hover = { tried: [], found: null };
      for (const [fx, fy] of [[0.66, 0.45], [0.62, 0.42], [0.7, 0.4], [0.72, 0.5], [0.65, 0.52]]) {
        await page.mouse.move(Math.round(vp.width * fx), Math.round(vp.height * fy));
        await page.waitForTimeout(350);
        const txt = await page.evaluate(() => {
          const el = document.querySelector('#home .pointer-events-none.absolute.bottom-16');
          return el ? el.textContent : '';
        });
        hover.tried.push({ fx, fy, txt: (txt || '').slice(0, 80) });
        if (txt && !txt.includes('Hover over')) { hover.found = txt.slice(0, 80); break; }
      }
      report.heroHover = hover;
      await page.mouse.move(10, 10);
    }

    // per-section element captures
    for (const id of SECTIONS) {
      const sel = id === 'footer' ? 'footer' : `#${id}`;
      const el = page.locator(sel).first();
      if ((await el.count()) === 0) continue;
      await page.evaluate((sid) => {
        const target = sid === 'footer' ? document.querySelector('footer') : document.getElementById(sid);
        if (target) window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY - 64);
      }, id);
      await page.waitForTimeout(2600);
      await page.screenshot({ path: path.join(dir, `${id}.png`) });
      report.captures.push(`${vp.name}/${id}.png`);
    }

    const metrics = await page.evaluate(() => {
      const overflow = [];
      const vw = document.documentElement.clientWidth;
      document.querySelectorAll('body *').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && (r.right > vw + 1 || r.left < -1)) {
          const s = getComputedStyle(el);
          if (s.position !== 'fixed' && s.visibility !== 'hidden') {
            overflow.push({ tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 80), right: Math.round(r.right), left: Math.round(r.left) });
          }
        }
      });
      const sections = {};
      ['home', 'about', 'skills', 'experience', 'projects', 'principles', 'education', 'contact'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const r = el.getBoundingClientRect();
          sections[id] = { height: Math.round(r.height), width: Math.round(r.width) };
        }
      });
      const canvases = Array.from(document.querySelectorAll('canvas')).map((c) => {
        const r = c.getBoundingClientRect();
        return { w: Math.round(r.width), h: Math.round(r.height) };
      });
      return {
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: vw,
        overflow: overflow.slice(0, 12),
        sections,
        canvases,
        title: document.title,
      };
    });
    report.viewports[vp.name] = { ...(report.viewports[vp.name] || {}), ...metrics };
    await context.close();
  }

  await browser.close();
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify({ errors: report.consoleErrors.length, pageErrors: report.pageErrors.length, failed: report.failedRequests.length }, null, 2));
  console.log(JSON.stringify(report.consoleErrors.slice(0, 10), null, 2));
  console.log(JSON.stringify(report.pageErrors.slice(0, 10), null, 2));
  console.log('hover', JSON.stringify(report.heroHover, null, 2));
  for (const [k, v] of Object.entries(report.viewports)) {
    console.log(k, 'scrollWidth', v.scrollWidth, 'clientWidth', v.clientWidth, 'overflow', v.overflow.length, 'canvases', JSON.stringify(v.canvases), 'animDiff', v.heroAnimDiff);
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
