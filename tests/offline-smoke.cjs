const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const root = path.join(__dirname, '..');
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'snippets/manifest.json'), 'utf8'));
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  const context = await browser.newContext({ offline: true, viewport: { width: 1280, height: 900 } });
  const report = { standalone: null, snippets: [], errors: [] };

  const page = await context.newPage();
  const standaloneErrors = [];
  page.on('pageerror', error => standaloneErrors.push(error.message));
  page.on('console', message => { if (message.type() === 'error' || message.type() === 'warning') standaloneErrors.push(message.text()); });
  await page.goto('file://' + path.join(root, 'standalone.html'), { waitUntil: 'load' });
  await page.waitForFunction(() => window.DMLab && document.querySelectorAll('.motion-card').length === 34);
  await page.waitForTimeout(800);
  report.standalone = await page.evaluate(() => ({
    motions: DMLab.motions.length,
    cards: document.querySelectorAll('.motion-card').length,
    demoErrors: document.querySelectorAll('.demo-error').length,
    brokenImages: [...document.images].filter(img => img.complete && img.naturalWidth === 0).map(img => img.src.slice(0, 80)),
    fonts: document.fonts.status,
    inlineImages: Object.keys(window.DM_INLINE_IMAGES || {}).length,
  }));
  report.standalone.errors = standaloneErrors;
  if (standaloneErrors.length || report.standalone.demoErrors || report.standalone.brokenImages.length) report.errors.push('standalone');
  await page.close();

  for (const item of manifest) {
    const p = await context.newPage();
    const errors = [];
    p.on('pageerror', error => errors.push(error.message));
    p.on('console', message => { if (message.type() === 'error' || message.type() === 'warning') errors.push(message.text()); });
    const url = 'file://' + path.join(root, 'snippets', item.id + '.full.html');
    await p.goto(url, { waitUntil: 'load' });
    await p.waitForTimeout(120);
    const exists = await p.locator(`[data-demo="${item.id}"]`).count();
    const brokenImages = await p.evaluate(() => [...document.images].filter(img => img.complete && img.naturalWidth === 0).length);
    report.snippets.push({ id: item.id, exists, brokenImages, errors });
    if (!exists || brokenImages || errors.length) report.errors.push(item.id);
    await p.close();
  }
  fs.writeFileSync(path.join(root, 'tests/offline-report.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify({ standalone: report.standalone, testedSnippets: report.snippets.length, failures: report.errors }, null, 2));
  await browser.close();
  if (report.errors.length) process.exitCode = 1;
})().catch(error => { console.error(error); process.exit(1); });
