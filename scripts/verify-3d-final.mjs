import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const outDir = path.join(root, 'reports', 'screenshots');
fs.mkdirSync(outDir, { recursive: true });

const base = process.env.BASE_URL || 'http://127.0.0.1:3100';
const allSections = [
  'home',
  'about',
  'skills',
  'experience',
  'projects',
  'principles',
  'training',
  'contact',
];

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: [
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--enable-webgl',
    '--ignore-gpu-blocklist',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
  ],
});

async function runPass(label, viewport, { screenshots, reducedMotion, sections }) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    reducedMotion: reducedMotion ? 'reduce' : 'no-preference',
  });
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];

  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto(base, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(700);

  const results = [];

  for (const id of sections) {
    await page.evaluate((sectionId) => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'auto', block: 'start' });
    }, id);
    await page.waitForTimeout(reducedMotion ? 650 : 1400);

    const info = await page.evaluate((sectionId) => {
      const element = document.getElementById(sectionId);
      if (!element) return { found: false };

      const canvases = Array.from(element.querySelectorAll('canvas'));
      return {
        found: true,
        canvases: canvases.length,
        canvasesWithWebGL: canvases.filter((canvas) => {
          try {
            return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
          } catch {
            return false;
          }
        }).length,
        canvasSizes: canvases.map((canvas) => ({
          width: canvas.width,
          height: canvas.height,
          clientWidth: canvas.clientWidth,
          clientHeight: canvas.clientHeight,
        })),
        renderedHtmlNodes: element.querySelectorAll(
          '.project-node, .principle-node, .about-portrait-card, .tech-node-icon, .timeline-node, .contact-node'
        ).length,
        textLength: (element.innerText || '').trim().length,
      };
    }, id);

    if (screenshots) {
      await page.screenshot({
        path: path.join(outDir, `${id}-${label}.png`),
        fullPage: false,
        animations: 'disabled',
        timeout: 60000,
      });
    }

    results.push({ id, ...info });
  }

  const assets = {};
  for (const url of ['/images/profile.jpg', '/resume/Shashidhar_Biradar_Resume.pdf']) {
    const response = await page.request.get(base + url);
    const body = await response.body();
    assets[url] = {
      status: response.status(),
      contentType: response.headers()['content-type'],
      bytes: body.length,
    };
  }

  const totalCanvases = await page.locator('canvas').count();
  await context.close();

  return { label, viewport, reducedMotion, totalCanvases, results, assets, consoleErrors, pageErrors };
}

// 1) Reduced-motion sweep: verifies every Canvas mounts and captures screenshots.
const desktop = await runPass('desktop', { width: 1440, height: 900 }, {
  screenshots: true,
  reducedMotion: true,
  sections: allSections,
});

const mobile = await runPass('mobile', { width: 390, height: 844 }, {
  screenshots: true,
  reducedMotion: true,
  sections: allSections,
});

// 2) Targeted normal-motion run: exercises animated useFrame code paths.
const animation = await runPass('animation', { width: 1440, height: 900 }, {
  screenshots: false,
  reducedMotion: false,
  sections: ['home', 'about', 'projects', 'contact'],
});

await browser.close();

const report = { base, desktop, mobile, animation };
fs.writeFileSync(
  path.join(root, 'reports', 'browser-verification.json'),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
