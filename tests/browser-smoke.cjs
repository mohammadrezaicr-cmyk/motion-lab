const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');

(async () => {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await context.newPage();
  const errors = [], warnings = [], failed = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
    if (message.type() === 'warning') warnings.push(message.text());
  });
  page.on('requestfailed', request => failed.push(request.url() + ' :: ' + request.failure()?.errorText));
  await page.goto(process.env.BASE_URL || 'http://127.0.0.1:3000', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.DMLab && document.querySelectorAll('.motion-card').length === 34, { timeout: 15000 });
  await page.waitForTimeout(1800);
  await page.screenshot({ path: path.join(root, 'tests', 'hero.png') });

  const initial = await page.evaluate(() => ({
    motions: DMLab.motions.length,
    cards: document.querySelectorAll('.motion-card').length,
    demoErrors: [...document.querySelectorAll('.demo-error')].map(el => el.textContent),
    height: document.documentElement.scrollHeight,
    fonts: document.fonts.status,
  }));

  // Copy directly from a card.
  await page.locator('[data-id="preloader"] [data-copy="html"]').click();
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  if (!clipboard.includes('data-demo="preloader"')) throw new Error('Clipboard HTML mismatch');

  // Modal and tabs.
  await page.locator('[data-id="preloader"] [data-open-code]').click();
  await page.locator('[data-tab="css"]').click();
  const cssText = await page.locator('#codeContent').textContent();
  if (!cssText.includes('.pl-demo')) throw new Error('CSS tab mismatch');
  await page.locator('[data-tab="js"]').click();
  const jsText = await page.locator('#codeContent').textContent();
  if (!jsText.includes('gsap.timeline')) throw new Error('JS tab mismatch');
  await page.locator('.code-dialog-head [data-close-modal]').click();

  // Scroll through the entire lab to arm all ScrollTriggers.
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 650) {
    await page.evaluate(value => window.scrollTo(0, value), y);
    await page.waitForTimeout(45);
  }
  await page.waitForTimeout(800);
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; document.querySelector('#library').scrollIntoView(); });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(root, 'tests', 'library.png') });

  // Bonus filter and search.
  await page.locator('[data-filter="bonus"]').click();
  const bonusVisible = await page.locator('.motion-card:visible').count();
  if (bonusVisible !== 9) throw new Error('Bonus filter expected 9, got ' + bonusVisible);
  await page.locator('#motionSearch').fill('tilt');
  const searchVisible = await page.locator('.motion-card:visible').count();
  if (searchVisible !== 1) throw new Error('Search expected 1, got ' + searchVisible);
  await page.locator('#motionSearch').fill('');
  await page.locator('[data-filter="all"]').click();

  // Interactive demos.
  await page.locator('[data-id="faq-accordion"] article').nth(1).locator('button').click();
  const faqOpen = await page.locator('[data-id="faq-accordion"] article').nth(1).evaluate(el => el.classList.contains('open'));
  if (!faqOpen) throw new Error('FAQ did not open');

  await page.locator('[data-id="pricing-flip"] [data-mode="redesign"]').click();
  const price = await page.locator('[data-id="pricing-flip"] .pricing-demo-price').first().textContent();
  if (price.trim() !== '۹') throw new Error('Pricing flip mismatch: ' + price);

  const contact = page.locator('[data-id="contact-motion"]');
  await contact.locator('input').nth(0).fill('تست');
  await contact.locator('input').nth(1).fill('09120000000');
  await contact.locator('textarea').fill('پروژه تستی');
  await contact.locator('.contact-demo-submit').click();
  const successVisible = await contact.locator('.contact-demo-success').evaluate(el => getComputedStyle(el).display === 'flex');
  if (!successVisible) throw new Error('Contact success did not show');

  const glow = page.locator('[data-id="mouse-glow"] .glow-demo-card');
  await glow.scrollIntoViewIfNeeded();
  const box = await glow.boundingBox();
  await page.mouse.move(box.x + box.width * .7, box.y + box.height * .35);
  await page.waitForTimeout(250);
  const mx = await glow.evaluate(el => el.style.getPropertyValue('--mx'));
  if (!mx) throw new Error('Mouse glow position was not set');

  const tilt = page.locator('[data-id="tilt-glare"] .tilt-demo-card');
  await tilt.scrollIntoViewIfNeeded();
  const tiltBox = await tilt.boundingBox();
  await page.mouse.move(tiltBox.x + tiltBox.width * .8, tiltBox.y + tiltBox.height * .3);
  await page.waitForTimeout(250);
  const transform = await tilt.evaluate(el => getComputedStyle(el).transform);
  if (transform === 'none') throw new Error('Tilt transform missing');

  const finalErrors = await page.locator('.demo-error').allTextContents();
  const report = { initial, bonusVisible, searchVisible, finalErrors, errors, warnings, failed };
  fs.writeFileSync(path.join(root, 'tests', 'browser-report.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
  await browser.close();
  if (errors.length || failed.length || finalErrors.length) process.exitCode = 1;
})().catch(error => { console.error(error); process.exit(1); });
