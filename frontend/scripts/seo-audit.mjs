
import assert from 'node:assert/strict';
import { chromium, expect } from '@playwright/test';

const base = process.env.YAMAN_AUDIT_URL || 'http://localhost:3001';
const browser = await chromium.launch({
  ...(process.env.YAMAN_AUDIT_CHROME ? { executablePath: process.env.YAMAN_AUDIT_CHROME } : {}),
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
try {
  const request = page.request;
  const staticPublic = [
    '/',
    '/araclar',
    '/manisa-gunluk-arac-kiralama',
    '/manisa-osb-filo-kiralama',
    '/izmir-havalimanindan-manisaya-arac-kiralama',
    '/hakkimizda',
    '/ikinci-el',
    '/bayilik',
  ];
  const privatePages = ['/giris', '/profil', '/rezervasyonum', '/admin/login',
    '/sifremi-unuttum', '/sifre-sifirla', '/eposta-dogrula', '/sozlesmeler/kvkk'];
  const robots = await request.get(base + '/robots.txt');
  assert.equal(robots.status(), 200);
  const sitemapUrl = (await robots.text()).match(/^Sitemap: (.+)$/m)[1];
  const canonicalBase = new URL(sitemapUrl).origin;
  assert.match(canonicalBase, /^https:\/\//);
  const sitemap = await request.get(base + '/sitemap.xml');
  assert.equal(sitemap.status(), 200);
  const urls = await page.evaluate((xml) => {
    const doc = new DOMParser().parseFromString(xml, 'application/xml');
    if (doc.querySelector('parsererror')) throw new Error('Invalid sitemap XML');
    return Array.from(doc.querySelectorAll('loc'), (node) => node.textContent);
  }, await sitemap.text());
  assert.equal(new Set(urls).size, urls.length);
  const paths = urls.map((url) => {
    const entry = new URL(url);
    assert.equal(entry.origin, canonicalBase);
    assert.equal(entry.search + entry.hash, '');
    return entry.pathname;
  });
  for (const path of staticPublic) assert.ok(paths.includes(path), path);
  const rentalLinks = new Set();
  const navigatedLinks = new Set();
  const titles = new Set();
  const descriptions = new Set();
  const carTitles = new Map();
  let rental = 0, sale = 0;
  async function readHtml(path) {
    const response = await request.get(base + path, { headers: { 'User-Agent': 'Twitterbot' }, timeout: 25000 });
    const html = await response.text();
    if (path === '/' || path === '/araclar' || path === '/ikinci-el' || path.startsWith('/arac/')) {
      assert.doesNotMatch(html, /\bplateNumber\b/, path + ' leaked a vehicle plate field');
    }
    const info = await page.evaluate((source) => {
      const doc = new DOMParser().parseFromString(source, 'text/html');
      const head = doc.head;
      const meta = (name) => head.querySelector('meta[name="' + name + '"]')?.content;
      const og = (name) => head.querySelector('meta[property="og:' + name + '"]')?.content;
      return {
        title: doc.title, description: meta('description'), robots: meta('robots'), googlebot: meta('googlebot'),
        ogUrl: og('url'), ogTitle: og('title'), ogDescription: og('description'), ogImage: og('image'),
        twitter: meta('twitter:title'), twitterCard: meta('twitter:card'), twitterImage: meta('twitter:image'),
        canonical: head.querySelector('link[rel="canonical"]')?.href,
        headings: [...doc.querySelectorAll('main h1')].map((el) => el.textContent.trim()),
        links: [...doc.querySelectorAll('a[href^="/"]:not([href^="//"])')].map((el) => el.getAttribute('href')),
        schema: [...doc.querySelectorAll('script[type="application/ld+json"]')].flatMap((el) => JSON.parse(el.textContent)),
      };
    }, html);
    return { status: response.status(), ...info };
  }
  for (let i = 0; i < paths.length; i += 4) {
    await Promise.all(paths.slice(i, i + 4).map(async (path) => {
      const item = await readHtml(path);
      assert.equal(item.status, 200, path);
      assert.equal(item.canonical, new URL(path, canonicalBase).href, path);
      assert.equal(new URL(item.ogUrl).href, item.canonical, path);
      assert.equal(item.ogTitle, item.title, path);
      assert.equal(item.ogDescription, item.description, path);
      assert.equal(item.twitter, item.title, path);
      assert.equal(item.twitterCard, 'summary_large_image', path);
      assert.ok(item.ogImage && item.twitterImage, path);
      assert.ok(item.headings.length > 0, path);
      assert.doesNotMatch(item.robots || '', /noindex/, path);
      // Identical year/model variants may legitimately share titles. Report those separately.
      if (staticPublic.includes(path)) {
        assert.ok(!titles.has(item.title), path);
        assert.ok(!descriptions.has(item.description), path);
        titles.add(item.title);
        descriptions.add(item.description);
        for (const href of item.links) {
          const link = new URL(href, base);
          navigatedLinks.add(link.pathname);
          if (link.pathname.startsWith('/arac/')) rentalLinks.add(link.pathname);
        }
      }
      if (path.startsWith('/arac/')) {
        carTitles.set(item.title, (carTitles.get(item.title) ?? 0) + 1);
        const car = item.schema.find((node) => node['@type'] === 'Car');
        const breadcrumb = item.schema.find((node) => node['@type'] === 'BreadcrumbList');
        assert.equal(car?.url, item.canonical, path);
        assert.equal(breadcrumb?.itemListElement.at(-1).item, item.canonical, path);
        if (breadcrumb.itemListElement[1].item.endsWith('/ikinci-el')) {
          if (car.offers) assert.ok(car.offers.price > 0 && car.offers.priceCurrency === 'TRY');
          sale++;
        } else {
          if (car.offers) assert.ok(car.offers.price > 0 && car.offers.priceCurrency === 'TRY', path);
          rental++;
        }
      }
    }));
  }
  const homepage = await readHtml('/');
  const business = homepage.schema.find((node) => node['@type'] === 'AutoRental');
  assert.equal(business.telephone, '+902362573232');
  assert.equal(business.address.addressLocality, 'Şehzadeler');
  const parameterized = await readHtml('/araclar?sort=price');
  assert.equal(parameterized.canonical, canonicalBase + '/araclar');
  const id = paths.find((path) => path.startsWith('/arac/'))?.split('/').at(-1);
  if (id) privatePages.push('/rezervasyon/' + id + '?pickupDate=2026-12-01');
  assert.ok(!paths.includes('/sozlesmeler/kvkk'));
  const robotsText = await (await request.get(base + '/robots.txt')).text();
  assert.ok(!robotsText.split(/\r?\n/).some((line) => {
    const directive = line.trim().match(/^disallow:\s*(\S+)/i)?.[1];
    return directive && '/sozlesmeler/kvkk'.startsWith(directive);
  }), 'The KVKK URL must be crawlable');
  await page.goto(base + '/sozlesmeler/kvkk', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await expect(page.locator('footer a[href="/sozlesmeler/kvkk"]')).toBeVisible();

  for (const path of privatePages) {
    const item = await readHtml(path);
    assert.equal(item.status, 200, path);
    assert.match(item.robots, /noindex/, path);
    assert.doesNotMatch(item.googlebot || '', /^index\b/, path);
  }
  for (const path of ['/arac/gecersiz', '/arac/00000000-0000-4000-8000-000000000000', '/seo-test-bulunamadi']) {
    const item = await readHtml(path);
    assert.equal(item.status, 404, path);
    assert.match(item.robots, /noindex/, path);
  }
  for (const path of navigatedLinks) {
    const response = await request.get(base + path, { timeout: 25000 });
    assert.ok(response.ok(), path + ' returned ' + response.status());
  }
  console.log(JSON.stringify({ route: 'SEO', canonicalBase, sitemapCount: paths.length, rental, sale,
    staticInternalPaths: navigatedLinks.size, linkedCars: rentalLinks.size, privateNoindex: privatePages.length,
    testedMissing404: 3, duplicateCarTitleGroups: [...carTitles.values()].filter((count) => count > 1).length }, null, 2));

  const sampleCar = {
    id: 'ddccc0a0-39d1-430b-b1df-f2fe38a0b7f5', brand: 'Renault', model: 'Test Clio',
    year: 2024, category: 'ECONOMY', dailyPrice: 1500, images: [], seats: 5,
    fuel: 'PETROL', transmission: 'AUTO', status: 'ACTIVE', type: 'RENTAL', branchId: 'branch-fixture',
  };
  const branch = { id: sampleCar.branchId, name: 'Manisa Şehzadeler', city: 'Manisa' };
  let bookingPayload;
  await page.route('**/api/**', async (route) => {
    const url = new URL(route.request().url());
    let data = [];
    let status = 200;
    if (url.pathname.endsWith('/cars')) {
      data = url.searchParams.get('type') === 'SALE' ? [] : [sampleCar];
      await route.fulfill({ json: { data, pagination: { total: data.length, totalPages: 1 } } });
      return;
    }
    if (url.pathname.endsWith('/cars/brands')) data = [{ name: 'Renault' }];
    if (url.pathname.endsWith('/cars/categories')) data = ['ECONOMY'];
    if (url.pathname.endsWith('/branches')) data = [branch];
    if (url.pathname.endsWith('/settings')) data = { paymentEnabled: 'false' };
    if (url.pathname.endsWith('/' + sampleCar.id)) data = sampleCar;
    if (url.pathname.endsWith('/availability')) data = { calendar: [] };
    if (url.pathname.endsWith('/bookings') && route.request().method() === 'POST') {
      bookingPayload = route.request().postDataJSON();
      data = { bookingCode: 'SEO-LOCAL-ONLY' };
      status = 201;
    }
    await route.fulfill({ status, json: { success: true, data } });
  });
  await page.route('https://maps.google.com/**', (route) => route.abort());
  await page.clock.setFixedTime(new Date('2026-11-28T09:00:00Z'));
  await page.goto(base + '/');
  const carousel = page.locator('[class~="group/carousel"]');
  const filter = carousel.getByRole('button', { name: /Renault/ });
  await expect(filter).toBeVisible();
  await filter.focus();
  await expect(filter).toBeFocused();
  const filterRequest = page.waitForRequest((req) => new URL(req.url()).searchParams.get('q') === 'Renault');
  await page.keyboard.press('Enter');
  await filterRequest;
  const card = page.locator('#fleet').getByRole('link', { name: /Test Clio/ });
  await expect(card).toBeVisible();
  await expect(card).toContainText('1.500');
  await card.click();
  await expect(page).toHaveURL(new RegExp('/rezervasyon/' + sampleCar.id));
  const booking = base + '/rezervasyon/' + sampleCar.id + '?pickupDate=2026-12-01&dropoffDate=2026-12-03';
  await page.goto(booking);
  await expect(page.getByText('2 GÜN', { exact: true })).toBeVisible();
  await expect(page.getByText(/3[.,]000/).first()).toBeVisible();
  const fields = {
    customerName: 'Deneme', customerSurname: 'Kullanıcı', customerPhone: '5550000101',
    customerEmail: 'test@example.com', customerTC: '12345678901', customerIdentitySerial: 'A12B34567',
    customerBirthDate: '01011990', customerBirthPlace: 'Manisa', customerDriverLicense: '123456',
    customerLicenseClass: 'B', customerLicenseIssuedPlace: 'Manisa',
    customerLicenseIssuedDate: '01012015', customerAddress: 'Tarayıcı testi adresi',
  };
  for (const [name, value] of Object.entries(fields)) {
    const field = page.locator('[name="' + name + '"]');
    await field.fill(value);
  }
  await page.locator('#kvkkAccepted').check();
  await page.getByRole('button', { name: /REZERVASYONU ONAYLA/ }).click();
  await expect(page.getByText('SEO-LOCAL-ONLY').first()).toBeVisible();
  assert.equal(bookingPayload.carId, sampleCar.id);
  assert.equal(bookingPayload.kvkkAccepted, true);
  assert.equal(bookingPayload.pickupDate, '2026-12-01');
  assert.equal(bookingPayload.dropoffDate, '2026-12-03');
  console.log('Browser fixture: keyboard brand filter, rental card, booking route, 2 × 1500 TRY, mock booking submission PASS');
} finally {
  await browser.close();
}

