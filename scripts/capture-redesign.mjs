import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE_URL = 'http://localhost:3000';
const OUT_DIR = path.join(process.cwd(), 'screenshots');
const DESKTOP_DIR = path.join(OUT_DIR, 'desktop');
const MOBILE_DIR = path.join(OUT_DIR, 'mobile');

for (const dir of [DESKTOP_DIR, MOBILE_DIR]) {
  fs.mkdirSync(dir, { recursive: true });
}

const sections = [
  'home',
  'about',
  'skills',
  'experience',
  'projects',
  'principles',
  'training',
  'contact',
];

const report = {
  consoleErrors: [],
  pageErrors: [],
  failedRequests: [],
  images: [],
  anchors: [],
  viewports: {},
  horizontalOverflow: {},
  captures: [],
};

async function auditPage(page, label) {
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      report.consoleErrors.push({ page: label, text: msg.text() });
    }
  });
  page.on('pageerror', (err) => {
    report.pageErrors.push({ page: label, text: String(err) });
  });
  page.on('requestfailed', (req) => {
    report.failedRequests.push({ page: label, url: req.url(), error: req.failure()?.errorText });
  });
}

async function measureOverflow(page, label) {
  report.horizontalOverflow[label] = await page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    const offenders = [];
    document.querySelectorAll('body *').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && (rect.right > width + 1 || rect.left < -1)) {
        const style = getComputedStyle(el);
        if (style.position !== 'fixed' && style.visibility !== 'hidden') {
          offenders.push({
            tag: el.tagName.toLowerCase(),
            className: typeof el.className === 'string' ? el.className.slice(0, 120) : '',
            left: Math.round(rect.left),
            right: Math.round(rect.right),
          });
        }
      }
    });
    return {
      viewport: width,
      scrollWidth: document.documentElement.scrollWidth,
      offenders: offenders.slice(0, 8),
    };
  });
}

async function cdpScreenshot(context, page, filePath) {
  const client = await context.newCDPSession(page);
  const { data } = await client.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(filePath, Buffer.from(data, 'base64'));
  await client.detach();
}

async function releaseWebGL(page) {
  const released = await page.evaluate(() => {
    let count = 0;
    document.querySelectorAll('canvas').forEach((canvas) => {
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      const ext = gl && gl.getExtension('WEBGL_lose_context');
      if (ext) {
        ext.loseContext();
        count += 1;
      }
    });
    return count;
  });
  console.log(`released ${released} WebGL context(s)`);
  await page.waitForTimeout(600);
}

async function captureSectionsFresh(browser, width, label, dir) {
  const viewportHeight = 844;
  for (const section of sections.slice(1)) {
    const context = await browser.newContext({ viewport: { width, height: viewportHeight } });
    const page = await context.newPage();
    try {
      await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 90000 });
      await page.waitForTimeout(1200);
      await releaseWebGL(page);
      await page.addStyleTag({
        content:
          'html{scroll-behavior:auto !important} nav[aria-label="Main navigation"]{display:none !important} #home{display:none !important} ::-webkit-scrollbar{display:none} [class*="sticky"]{position:static !important}',
      });
      await page.waitForTimeout(500);
      await page.evaluate((id) => {
        const el = document.getElementById(id);
        window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
      }, section);
      await page.waitForTimeout(1200);

      const box = await page.evaluate((id) => {
        const rect = document.getElementById(id).getBoundingClientRect();
        return { top: rect.top + window.scrollY, height: rect.height };
      }, section);

      const step = viewportHeight - 140;
      const sliceCount = Math.ceil(box.height / step);
      const slices = [];
      for (let i = 0; i < sliceCount; i += 1) {
        const requested = box.top + i * step;
        const y = await page.evaluate((top) => {
          window.scrollTo(0, top);
          return window.scrollY;
        }, requested);
        await page.waitForTimeout(1100);
        const slicePath = path.join(dir, `.${section}-${label}-${i}.png`);
        await page.screenshot({ path: slicePath });
        slices.push({ path: slicePath, scrollY: y });
      }

      report.captures.push({
        section,
        label,
        width,
        top: box.top,
        height: box.height,
        viewportHeight,
        slices,
        output: path.join(dir, `${section}-${label}.png`),
      });
      console.log(`captured ${section} (${label}) in ${sliceCount} slice(s)`);
    } finally {
      await context.close();
    }
  }
}

async function captureSections(page, width, label, dir) {
  const viewportHeight = label === 'desktop' ? 900 : 844;
  await page.addStyleTag({
    content:
      'html{scroll-behavior:auto !important} nav[aria-label="Main navigation"]{display:none !important} ::-webkit-scrollbar{display:none} [class*="sticky"]{position:static !important}',
  });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  for (const section of sections.slice(1)) {
    const exists = await page.evaluate((id) => Boolean(document.getElementById(id)), section);
    if (!exists) {
      console.log(`MISSING section #${section}; sections present:`, await page.evaluate(() => Array.from(document.querySelectorAll('section[id]')).map((el) => el.id)));
      continue;
    }
    await page.evaluate((id) => {
      const el = document.getElementById(id);
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
    }, section);
    await page.waitForTimeout(1200);

    const box = await page.evaluate((id) => {
      const el = document.getElementById(id);
      const rect = el.getBoundingClientRect();
      return { top: rect.top + window.scrollY, height: rect.height };
    }, section);

    const step = viewportHeight - 140;
    const sliceCount = Math.ceil(box.height / step);
    const slices = [];
    for (let i = 0; i < sliceCount; i += 1) {
      const requested = box.top + i * step;
      const y = await page.evaluate((top) => {
        window.scrollTo(0, top);
        return window.scrollY;
      }, requested);
      await page.waitForTimeout(1100);
      const slicePath = path.join(dir, `.${section}-${label}-${i}.png`);
      await page.screenshot({ path: slicePath });
      slices.push({ path: slicePath, scrollY: y });
    }

    report.captures.push({
      section,
      label,
      width,
      top: box.top,
      height: box.height,
      viewportHeight,
      slices,
      output: path.join(dir, `${section}-${label}.png`),
    });
    console.log(`captured ${section} (${label}) in ${sliceCount} slice(s)`);
  }
}

async function run() {
  const mode = process.argv[2] || 'all';
  const browser = await chromium.launch({
    headless: true,
    args: ['--disable-dev-shm-usage', '--disable-gpu-compositing'],
  });

  if (mode === 'all' || mode === 'desktop') {
    // Hero — full 3D experience, single frame, normal context.
    const heroContext = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const heroPage = await heroContext.newPage();
    await auditPage(heroPage, 'desktop-hero');
    await heroPage.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 120000 });
    await heroPage.waitForTimeout(3500);
    await cdpScreenshot(heroContext, heroPage, path.join(DESKTOP_DIR, 'home-desktop.png'));
    await heroContext.close();

    // Sections — WebGL disabled so the long scroll pass is stable.
    const desktopContext = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const desktopPage = await desktopContext.newPage();
    await auditPage(desktopPage, 'desktop');
    await desktopPage.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 120000 });
    await desktopPage.waitForTimeout(1500);
    await releaseWebGL(desktopPage);
    await desktopPage.addStyleTag({ content: '#home{display:none !important}' });

    report.viewports.desktop = await desktopPage.evaluate(() => ({
      innerWidth: window.innerWidth,
      scrollHeight: document.body.scrollHeight,
    }));

    report.images = await desktopPage.evaluate(() =>
      Array.from(document.images).map((img) => ({
        src: img.currentSrc || img.src,
        complete: img.complete,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
      }))
    );

    report.anchors = await desktopPage.evaluate(() =>
      Array.from(document.querySelectorAll('a')).map((a) => ({
        href: a.getAttribute('href'),
        text: (a.textContent || '').trim().slice(0, 50),
      }))
    );

    await measureOverflow(desktopPage, 'desktop');
    console.log('PRE-CAPTURE', desktopPage.url(), await desktopPage.evaluate(() => document.querySelectorAll('section[id]').length));
    await captureSections(desktopPage, 1440, 'desktop', DESKTOP_DIR);

    const resumeCheck = await desktopPage.request.get(
      `${BASE_URL}/resume/Shashidhar_Biradar_Resume.pdf`
    );
    report.resume = { status: resumeCheck.status(), type: resumeCheck.headers()['content-type'] };
    const profileCheck = await desktopPage.request.get(`${BASE_URL}/images/profile.jpg`);
    report.profile = { status: profileCheck.status(), type: profileCheck.headers()['content-type'] };

    report.anchorTargets = await desktopPage.evaluate((ids) => {
      const result = {};
      ids.forEach((id) => {
        result[id] = Boolean(document.getElementById(id));
      });
      return result;
    }, sections);

    await desktopPage.evaluate(() =>
      document.getElementById('about').scrollIntoView({ behavior: 'instant', block: 'start' })
    );
    await desktopPage.waitForTimeout(400);
    await desktopPage.screenshot({ path: path.join(DESKTOP_DIR, 'about-desktop-reduced.png') });
    await desktopContext.close();
  }

  if (mode === 'all' || mode === 'mobile') {
    const mobileHeroContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
    });
    const mobileHero = await mobileHeroContext.newPage();
    await mobileHero.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 120000 });
    await mobileHero.waitForTimeout(3000);
    await cdpScreenshot(mobileHeroContext, mobileHero, path.join(MOBILE_DIR, 'home-mobile.png'));
    await mobileHeroContext.close();

    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
    });
    const mobilePage = await mobileContext.newPage();
    await auditPage(mobilePage, 'mobile');
    await mobilePage.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 120000 });
    await mobilePage.waitForTimeout(1500);
    await releaseWebGL(mobilePage);
    await mobilePage.addStyleTag({ content: '#home{display:none !important}' });

    report.viewports.mobile = await mobilePage.evaluate(() => ({
      innerWidth: window.innerWidth,
      scrollHeight: document.body.scrollHeight,
    }));
    await measureOverflow(mobilePage, 'mobile');
    await mobileContext.close();
    await captureSectionsFresh(browser, 390, 'mobile', MOBILE_DIR);
    const menuContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mobilePage2 = await menuContext.newPage();
    await mobilePage2.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 90000 });
    await mobilePage2.waitForTimeout(2000);

    const menuButton = mobilePage2.getByRole('button', { name: /open menu/i });
    if (await menuButton.isVisible().catch(() => false)) {
      await menuButton.click();
      await mobilePage2.waitForTimeout(500);
      await mobilePage2.screenshot({ path: path.join(MOBILE_DIR, 'navigation-mobile.png') });
    }
    await menuContext.close();
  }

  await browser.close();
  fs.writeFileSync(path.join(OUT_DIR, `verification-${mode}.json`), JSON.stringify(report, null, 2));
  console.log(`WROTE screenshots/verification-${mode}.json`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
