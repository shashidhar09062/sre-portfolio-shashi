const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'http://localhost:3000';
const SCREENSHOT_DIR = path.join(__dirname, 'screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

const sections = [
  { name: 'home', selector: '#home' },
  { name: 'about', selector: '#about' },
  { name: 'skills', selector: '#skills' },
  { name: 'experience', selector: '#experience' },
  { name: 'projects', selector: '#projects' },
  { name: 'principles', selector: '#principles' },
  { name: 'training', selector: '#training' },
  { name: 'contact', selector: '#contact' },
];

async function captureScreenshots() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();

  page.setDefaultTimeout(120000);

  await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 120000 });

  // Wait for initial load
  await page.waitForTimeout(5000);

  for (const section of sections) {
    console.log(`Capturing ${section.name}...`);
    
    try {
      // Scroll to section
      await page.evaluate((sel) => {
        const element = document.querySelector(sel);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, section.selector);
      
      // Wait for scroll and 3D scene to render
      await page.waitForTimeout(4000);
      
      // Capture screenshot
      const screenshotPath = path.join(SCREENSHOT_DIR, `${section.name}-desktop.png`);
      await page.screenshot({ 
        path: screenshotPath, 
        fullPage: false,
        clip: { x: 0, y: 0, width: 1920, height: 1080 },
        timeout: 60000
      });
      
      console.log(`  Saved: ${screenshotPath}`);
    } catch (error) {
      console.error(`  Error capturing ${section.name}:`, error.message);
    }
  }

  // Mobile screenshots
  console.log('\nCapturing mobile screenshots...');
  await context.close();
  
  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
    isMobile: true,
  });
  const mobilePage = await mobileContext.newPage();
  mobilePage.setDefaultTimeout(120000);

  await mobilePage.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 120000 });
  await mobilePage.waitForTimeout(5000);

  for (const section of sections) {
    console.log(`Capturing ${section.name} (mobile)...`);
    
    try {
      await mobilePage.evaluate((sel) => {
        const element = document.querySelector(sel);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, section.selector);
      
      await mobilePage.waitForTimeout(4000);
      
      const screenshotPath = path.join(SCREENSHOT_DIR, `${section.name}-mobile.png`);
      await mobilePage.screenshot({ 
        path: screenshotPath, 
        fullPage: false,
        clip: { x: 0, y: 0, width: 390, height: 844 },
        timeout: 60000
      });
      
      console.log(`  Saved: ${screenshotPath}`);
    } catch (error) {
      console.error(`  Error capturing ${section.name} (mobile):`, error.message);
    }
  }

  await browser.close();
  console.log('\nAll screenshots captured!');
}

captureScreenshots().catch(async (err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});