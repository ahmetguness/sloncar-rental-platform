
import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

const phase = process.argv[2];
const base = process.env.YAMAN_AUDIT_URL || 'http://localhost:3001';
const output = path.resolve(import.meta.dirname, '../../seo-evidence', phase);
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({
  ...(process.env.YAMAN_AUDIT_CHROME ? { executablePath: process.env.YAMAN_AUDIT_CHROME } : {}),
});
const sizes = [[1920,1080], [1440,900], [1280,800], [768,1024], [390,844], [375,812]];
try {
  for (const [width, height] of sizes) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
    await page.clock.setFixedTime(new Date('2026-11-28T09:00:00Z'));
    await page.route('**/*', async (route) => {
      const url = new URL(route.request().url());
      if (url.pathname.startsWith('/api/')) {
        let data = [];
        if (url.pathname.endsWith('/settings')) data = {};
        if (url.pathname.endsWith('/cars/brands')) data = [{ name: 'Renault' }, { name: 'Fiat' }];
        if (url.pathname.endsWith('/cars/categories')) data = ['ECONOMY'];
        if (url.pathname.endsWith('/branches')) data = [{ id: 'fixture-branch', name: 'Manisa Şehzadeler', city: 'Manisa' }];
        return route.fulfill({ json: { data, pagination: { total: 0, totalPages: 1 } } });
      }
      if (url.origin === base) return route.continue();
      if (route.request().resourceType() === 'image') {
        return route.fulfill({ path: path.resolve(import.meta.dirname, '../public/hero-car.png') });
      }
      return route.abort();
    });
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    await page.locator('footer').waitFor();
    await page.locator('[class~="group/carousel"] button').first().waitFor();
    await page.evaluate(async () => {
      await document.fonts.ready;
      const images = [...document.images];
      for (const image of images) image.loading = 'eager';
      await Promise.allSettled(images.map((image) => image.decode()));
    });
    await page.addStyleTag({ content: '*, *::before, *::after { animation-duration: 0s !important; transition-duration: 0s !important; scroll-behavior: auto !important; }' });
    const prefix = path.join(output, width + 'x' + height);
    await page.screenshot({ path: prefix + '-full.png', fullPage: true, animations: 'disabled' });
    const parts = {
      header: 'body header',
      ...(width >= 768 ? { hero: 'main section:first-child' } : {}),
      filter: width < 768 ? 'main .md\\:hidden.relative.z-20' : '[class~="group/filter"]',
      brands: '[class~="group/carousel"]',
      fleet: '#fleet',
      cards: '#fleet .grid',
      footer: 'footer',
      contact: 'div.fixed:has(a[aria-label="WhatsApp Destek"])',
    };
    // Position-dependent overlays are captured separately and excluded from other sections.
    await page.addStyleTag({ content: 'body header, div.fixed:has(a[aria-label="WhatsApp Destek"]) { visibility: hidden; } [data-audit-visible] { visibility: visible !important; }' });
    const diagnostics = {};
    for (const [name, selector] of Object.entries(parts)) {
      const target = page.locator(selector).first();
      await target.evaluate((el) => el.setAttribute('data-audit-visible', ''));
      if (name === 'header' || name === 'hero' || name === 'contact') await page.evaluate(() => window.scrollTo(0, 0));
      const targetRect = await target.evaluate((el) => {
        const rect = el.getBoundingClientRect();
        const style = getComputedStyle(el);
        return { width: rect.width, height: rect.height,
          color: style.color, font: style.font, padding: style.padding, margin: style.margin,
          border: style.border, radius: style.borderRadius, shadow: style.boxShadow,
          background: style.background, grid: style.gridTemplateColumns };
      });
      diagnostics[name] = targetRect;
      // Align fractional document coordinates for sections shifted by content removal.
      const offset = await target.evaluate((el, section) => {
        const top = el.getBoundingClientRect().top;
        const prior = el.style.translate;
        if (['fleet', 'cards', 'footer', 'brands'].includes(section)) {
          el.style.translate = '0 ' + (Math.round(top) - top) + 'px';
        }
        return prior;
      }, name);
      await target.screenshot({ path: prefix + '-' + name + '.png', animations: 'disabled' });
      await target.evaluate((el, prior) => { el.style.translate = prior; }, offset);
      await target.evaluate((el) => el.removeAttribute('data-audit-visible'));
    }
    const brand = page.locator('[class~="group/carousel"] button').first();
    await brand.hover();
    await brand.screenshot({ path: prefix + '-brand-hover.png', animations: 'disabled' });
    await page.mouse.move(0, 0);
    await page.keyboard.press('Tab');
    await brand.focus();
    await brand.screenshot({ path: prefix + '-brand-focus.png', animations: 'disabled' });
    diagnostics.cardsCount = await page.locator('#fleet h3').count();
    diagnostics.documentHeight = await page.evaluate(() => document.documentElement.scrollHeight);
    await fs.writeFile(prefix + '-geometry.json', JSON.stringify(diagnostics, null, 2));
    console.log(phase, width, height, diagnostics.cardsCount, diagnostics.documentHeight);
    await page.close();
  }
} finally {
  await browser.close();
}



