import { chromium } from 'playwright';

const BASE_URL = 'http://localhost:3000';
const widths = [1440, 1280, 768, 390];
const results = [];

const browser = await chromium.launch({ headless: true });
try {
  for (const width of widths) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await context.newPage();
    const consoleErrors = [];
    const pageErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(String(err)));

    await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 120000 });
    await page.waitForTimeout(1800);
    await page.evaluate(() => {
      document.querySelectorAll('canvas').forEach((canvas) => {
        const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
        gl?.getExtension('WEBGL_lose_context')?.loseContext();
      });
    });
    await page.waitForTimeout(500);

    const layout = await page.evaluate(() => {
      const doc = document.documentElement;
      const overflow = doc.scrollWidth - doc.clientWidth;
      const offenders = [];
      if (overflow > 0) {
        document.querySelectorAll('body *').forEach((el) => {
          const rect = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          if (rect.width > 0 && rect.right > doc.clientWidth + 1 && style.position !== 'fixed') {
            offenders.push({
              tag: el.tagName.toLowerCase(),
              className: typeof el.className === 'string' ? el.className.slice(0, 100) : '',
              right: Math.round(rect.right),
            });
          }
        });
      }
      const nav = document.querySelector('nav[aria-label="Main navigation"]');
      return {
        clientWidth: doc.clientWidth,
        scrollWidth: doc.scrollWidth,
        overflow,
        offenders: offenders.slice(0, 5),
        navHeight: nav ? Math.round(nav.getBoundingClientRect().height) : null,
        sections: Array.from(document.querySelectorAll('section[id]')).map((el) => el.id),
        serifLoaded: getComputedStyle(document.querySelector('h2')).fontFamily,
      };
    });

    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.8);
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 80));
      }
    });
    const anchors = await page.evaluate(() => {
      const ids = Array.from(document.querySelectorAll('nav a[href^="#"], footer a[href^="#"]'))
        .map((a) => a.getAttribute('href'))
        .filter(Boolean);
      return [...new Set(ids)].map((href) => ({ href, exists: Boolean(document.querySelector(href)) }));
    });

    results.push({ width, consoleErrors, pageErrors, layout, anchors });
    await context.close();
  }
} finally {
  await browser.close();
}

console.log(JSON.stringify(results, null, 2));
