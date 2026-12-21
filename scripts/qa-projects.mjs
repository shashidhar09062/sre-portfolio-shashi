import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = 'http://localhost:3000';
const OUT = path.join(process.cwd(), 'screenshots', 'qa', 'projects');
fs.mkdirSync(OUT, { recursive: true });

const VIEWPORTS = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'laptop-1024', width: 1024, height: 768 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-360', width: 360, height: 780 },
];

const report = { errors: [], pages: {}, checks: {}, reduced: {} };

function track(page, vp, route) {
  page.on('console', (m) => {
    if (m.type() === 'error') report.errors.push({ vp, route, type: 'console', text: m.text().slice(0, 300) });
  });
  page.on('pageerror', (e) => report.errors.push({ vp, route, type: 'pageerror', text: String(e).slice(0, 300) }));
  page.on('requestfailed', (r) => {
    if (!r.url().includes('favicon')) report.errors.push({ vp, route, type: 'requestfailed', url: r.url() });
  });
}

async function goto(page, url) {
  await page.goto(BASE + url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForSelector('canvas', { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(3200);
}

async function pageMetrics(page) {
  return page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const overflowEls = [];
    document.querySelectorAll('body *').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && (r.right > vw + 2 || r.left < -2)) {
        const s = getComputedStyle(el);
        if (s.position !== 'fixed' && s.visibility !== 'hidden' && s.overflowX !== 'hidden') {
          overflowEls.push({ tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 70), right: Math.round(r.right), left: Math.round(r.left) });
        }
      }
    });
    const canvases = Array.from(document.querySelectorAll('canvas')).map((c) => {
      const r = c.getBoundingClientRect();
      return { w: Math.round(r.width), h: Math.round(r.height) };
    });
    return {
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: vw,
      docOverflow: document.documentElement.scrollWidth > vw + 1,
      overflowEls: overflowEls.slice(0, 8),
      canvases,
      labels: document.querySelectorAll('button[aria-label^="Inspect "]').length,
    };
  });
}

async function canvasDiff(page, selector, gap = 1000) {
  const loc = page.locator(selector).first();
  if (!(await loc.count())) return null;
  const a = await loc.screenshot();
  await page.waitForTimeout(gap);
  const b = await loc.screenshot();
  const n = Math.min(a.length, b.length);
  let d = 0;
  for (let i = 0; i < n; i++) if (a[i] !== b[i]) d++;
  return d;
}

async function runViewport(browser, vp, doInteractions) {
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
  const dir = path.join(OUT, vp.name);
  fs.mkdirSync(dir, { recursive: true });
  const info = { home: {}, trio: {}, nexus: {} };

  // HOME
  {
    const page = await context.newPage();
    track(page, vp.name, '/');
    await goto(page, '/');
    await page.screenshot({ path: path.join(dir, 'home.png') });
    info.home = await pageMetrics(page);
    info.home.heroAnimDiff = await canvasDiff(page, '#home canvas');
    info.home.heroBox = await page.evaluate(() => {
      const c = document.querySelector('#home canvas');
      if (!c) return null;
      const r = c.getBoundingClientRect();
      return { top: Math.round(r.top + window.scrollY), w: Math.round(r.width), h: Math.round(r.height), visibleAtLoad: r.top < window.innerHeight && r.bottom > 0 };
    });
    await page.close();
  }

  // TRIO
  {
    const page = await context.newPage();
    track(page, vp.name, '/projects/trio');
    await goto(page, '/projects/trio');
    await page.screenshot({ path: path.join(dir, 'trio.png') });
    info.trio = await pageMetrics(page);
    info.trio.animDiff = await canvasDiff(page, 'main canvas');
    await page.evaluate(() => {
      const el = document.querySelector('section[aria-label="TRIO interactive architecture"]');
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64, behavior: 'instant' });
    });
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(dir, 'trio-interactive.png') });

    if (doInteractions) {
      const t = {};
      const title = () => page.locator('section[aria-label="TRIO interactive architecture"] h2').first().innerText();
      const live = () => page.locator('section[aria-label="TRIO interactive architecture"] span[aria-live="polite"]').first().innerText();
      t.initialTitle = await title();
      await page.getByRole('button', { name: 'Play workflow' }).click();
      await page.waitForTimeout(700);
      t.afterPlay = await live();
      await page.waitForTimeout(3200);
      t.titleAfterPlay = await title();
      await page.getByRole('button', { name: 'Pause workflow' }).click();
      t.afterPause = await live();

      // Memory scenario
      await page.getByRole('tab', { name: 'Memory' }).click();
      await page.waitForTimeout(500);
      t.memoryStart = await title();
      for (let i = 0; i < 3; i++) await page.getByRole('button', { name: 'Next step' }).click();
      await page.waitForTimeout(400);
      t.memoryStep4 = await title();
      t.memoryTimelineCurrent = await page.locator('section[aria-label="TRIO interactive architecture"] [aria-current="step"]').innerText();
      t.memoryTimelineItems = await page.locator('section[aria-label="TRIO interactive architecture"] ol li').count();

      // Tools scenario
      await page.getByRole('tab', { name: 'Tools' }).click();
      await page.waitForTimeout(400);
      for (let i = 0; i < 4; i++) await page.getByRole('button', { name: 'Next step' }).click();
      await page.waitForTimeout(400);
      t.toolsStep5 = await title();

      // Replay
      await page.getByRole('button', { name: 'Replay scenario' }).click();
      await page.waitForTimeout(500);
      t.replayStatus = await live();
      await page.getByRole('button', { name: 'Pause workflow' }).click();

      // Component inspection via label
      await page.locator('section[aria-label="TRIO interactive architecture"] ul[aria-label="All components"] button', { hasText: 'Agent orchestrator' }).first().click();
      await page.waitForTimeout(400);
      t.inspectorName = await page.locator('section[aria-label="Component inspector"] h3').first().innerText();
      await page.screenshot({ path: path.join(dir, 'trio-selected.png') });

      // Reset
      await page.getByRole('button', { name: 'Reset scenario' }).click();
      await page.waitForTimeout(300);
      t.resetStatus = await live();
      report.checks.trio = t;
    }
    await page.close();
  }

  // NEXUS
  {
    const page = await context.newPage();
    track(page, vp.name, '/projects/nexus');
    await goto(page, '/projects/nexus');
    await page.screenshot({ path: path.join(dir, 'nexus.png') });
    info.nexus = await pageMetrics(page);
    info.nexus.animDiff = await canvasDiff(page, 'main canvas');
    await page.evaluate(() => {
      const el = document.querySelector('section[aria-label="NEXUS interactive architecture"]');
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64, behavior: 'instant' });
    });
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(dir, 'nexus-interactive.png') });

    if (doInteractions) {
      const t = {};
      const section = page.locator('section[aria-label="NEXUS interactive architecture"]');
      const title = () => section.locator('h2').first().innerText();
      const live = () => section.locator('span[aria-live="polite"]').first().innerText();
      t.initialTitle = await title();

      // Scenario A play -> step changes
      await page.getByRole('button', { name: 'Play workflow' }).click();
      await page.waitForTimeout(900);
      t.normalPlaying = await live();
      await page.waitForTimeout(3200);
      t.normalTitle = await title();
      t.normalMetrics = await section.locator('dl').first().innerText();
      t.normalLogs = await section.locator('section[aria-label="Logs"] li').count();
      await page.getByRole('button', { name: 'Pause workflow' }).click();

      // Scenario B backend failure + Next steps
      await page.getByRole('tab', { name: 'B · Backend failure' }).click();
      await page.waitForTimeout(400);
      for (let i = 0; i < 3; i++) await page.getByRole('button', { name: 'Next step' }).click();
      await page.waitForTimeout(500);
      t.failureTitle = await title();
      t.failureAlerts = await section.locator('section[aria-label="Alerts"]').innerText();
      t.failureLogs = await section.locator('section[aria-label="Logs"] li').count();
      t.failureMetrics = await section.locator('dl').first().innerText();
      await page.screenshot({ path: path.join(dir, 'nexus-failure.png') });

      // Scenario D investigation -> report
      await page.getByRole('tab', { name: 'D · Investigation' }).click();
      await page.waitForTimeout(400);
      for (let i = 0; i < 6; i++) await page.getByRole('button', { name: 'Next step' }).click();
      await page.waitForTimeout(500);
      t.investigationTitle = await title();
      t.reportPanel = (await section.locator('section[aria-label="Incident report"]').innerText()).slice(0, 400);
      t.reportPresent = (await section.locator('section[aria-label="Incident report"]').innerText()).includes('Incident report —');

      // Scenario E approval
      await page.getByRole('tab', { name: 'E · Approved recovery' }).click();
      await page.waitForTimeout(400);
      t.recoveryStart = await title();
      await page.getByRole('button', { name: 'Next step' }).click();
      await page.waitForTimeout(500);
      t.awaitingTitle = await title();
      t.awaitingStatus = await live();
      t.approveVisible = await page.getByRole('button', { name: 'Approve simulated recovery' }).isVisible();
      t.nextDisabledWhileWaiting = await page.getByRole('button', { name: 'Next step' }).isDisabled();
      await page.screenshot({ path: path.join(dir, 'nexus-approval.png') });
      await page.getByRole('button', { name: 'Approve simulated recovery' }).click();
      await page.waitForTimeout(500);
      t.afterApproveTitle = await title();
      // advance to the end
      for (let i = 0; i < 7; i++) {
        const nextBtn = page.getByRole('button', { name: 'Next step' });
        if (await nextBtn.isDisabled()) break;
        await nextBtn.click();
        await page.waitForTimeout(250);
      }
      t.finalTitle = await title();
      t.finalReport = (await section.locator('section[aria-label="Incident report"]').innerText()).slice(0, 260);
      t.finalAlerts = (await section.locator('section[aria-label="Alerts"]').innerText()).slice(0, 200);

      // Reset
      await page.getByRole('button', { name: 'Reset scenario' }).click();
      await page.waitForTimeout(300);
      t.resetTitle = await title();
      t.resetStatus = await live();

      // Layer selector
      const before = await section.locator('button[aria-label^="Inspect "]').count();
      await section.getByRole('button', { name: 'Incident response', exact: true }).click();
      await page.waitForTimeout(600);
      const after = await section.locator('button[aria-label^="Inspect "]').count();
      t.layerCounts = { before, after };
      t.layerCaption = await section.locator('text=/components/').first().innerText();
      await page.screenshot({ path: path.join(dir, 'nexus-layer.png') });
      await section.getByRole('button', { name: 'All layers', exact: true }).click();
      await page.waitForTimeout(300);

      // Component inspection
      await section.locator('ul[aria-label="All components"] button', { hasText: 'Prometheus' }).first().click();
      await page.waitForTimeout(400);
      t.inspectorName = await page.locator('section[aria-label="Component inspector"] h3').first().innerText();
      report.checks.nexus = t;
    }
    await page.close();
  }

  await context.close();
  return info;
}

async function runReduced(browser) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
  const dir = path.join(OUT, 'reduced-1440');
  fs.mkdirSync(dir, { recursive: true });
  const out = {};

  // Home
  {
    const page = await context.newPage();
    track(page, 'reduced-1440', '/');
    await goto(page, '/');
    await page.screenshot({ path: path.join(dir, 'home.png') });
    out.homeAnimDiff = await canvasDiff(page, '#home canvas');
    out.home = await pageMetrics(page);
    await page.close();
  }

  // Trio
  {
    const page = await context.newPage();
    track(page, 'reduced-1440', '/projects/trio');
    await goto(page, '/projects/trio');
    await page.screenshot({ path: path.join(dir, 'trio.png') });
    out.trioAnimDiff = await canvasDiff(page, 'main canvas');
    out.trio = await pageMetrics(page);
    const section = page.locator('section[aria-label="TRIO interactive architecture"]');
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(dir, 'trio-interactive.png') });
    await page.getByRole('button', { name: 'Next step' }).click();
    await page.waitForTimeout(400);
    out.trioNextTitle = await section.locator('h2').first().innerText();
    await page.close();
  }

  // Nexus
  {
    const page = await context.newPage();
    track(page, 'reduced-1440', '/projects/nexus');
    await goto(page, '/projects/nexus');
    await page.screenshot({ path: path.join(dir, 'nexus.png') });
    out.nexusAnimDiff = await canvasDiff(page, 'main canvas');
    out.nexus = await pageMetrics(page);
    const section = page.locator('section[aria-label="NEXUS interactive architecture"]');
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(dir, 'nexus-interactive.png') });
    await page.getByRole('tab', { name: 'E · Approved recovery' }).click();
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: 'Next step' }).click();
    await page.waitForTimeout(400);
    out.nexusAwaiting = await section.locator('h2').first().innerText();
    out.nexusApproveVisible = await page.getByRole('button', { name: 'Approve simulated recovery' }).isVisible();
    await page.close();
  }

  await context.close();
  report.reduced = out;
}

async function main() {
  const browser = await chromium.launch({
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
  });
  for (const vp of VIEWPORTS) {
    const t0 = Date.now();
    const info = await runViewport(browser, vp, vp.name === 'desktop-1440' || vp.name === 'mobile-390');
    report.pages[vp.name] = info;
    console.log(
      vp.name,
      'done in',
      Math.round((Date.now() - t0) / 1000) + 's',
      'homeCanvas',
      JSON.stringify(info.home.heroBox),
      'trioLabels',
      info.trio.labels,
      'nexusLabels',
      info.nexus.labels,
      'errors',
      report.errors.length,
    );
  }
  await runReduced(browser);
  await browser.close();
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));
  console.log('ERRORS', report.errors.length, JSON.stringify(report.errors.slice(0, 8), null, 2));
  console.log('CHECKS', JSON.stringify(report.checks, null, 2));
  console.log('REDUCED', JSON.stringify(report.reduced, null, 2));
  for (const [k, v] of Object.entries(report.pages)) {
    console.log(
      k,
      'home overflow', v.home.docOverflow, 'trio overflow', v.trio.docOverflow, 'nexus overflow', v.nexus.docOverflow,
      'homeDiff', v.home.heroAnimDiff, 'trioDiff', v.trio.animDiff, 'nexusDiff', v.nexus.animDiff,
      'trioCanvas', JSON.stringify(v.trio.canvases), 'nexusCanvas', JSON.stringify(v.nexus.canvases),
    );
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
