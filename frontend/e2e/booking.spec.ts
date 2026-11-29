import assert from 'node:assert/strict';
import { expect, test } from '@playwright/test';

test('filters the fleet and completes a two-day booking with a local API fixture', async ({ page, baseURL }) => {
  assert.ok(baseURL);
  const base = baseURL;
  const sampleCar = {
    id: 'ddccc0a0-39d1-430b-b1df-f2fe38a0b7f5', brand: 'Renault', model: 'Test Clio',
    year: 2024, category: 'ECONOMY', dailyPrice: 1500, images: [], seats: 5,
    fuel: 'PETROL', transmission: 'AUTO', status: 'ACTIVE', type: 'RENTAL', branchId: 'branch-fixture',
  };
  const branch = { id: sampleCar.branchId, name: 'Manisa Şehzadeler', city: 'Manisa' };
  const bookingRequests: Record<string, unknown>[] = [];
  await page.route('**/api/**', async (route) => {
    const url = new URL(route.request().url());
    let data: unknown = [];
    let status = 200;
    if (url.pathname.endsWith('/cars')) {
      const cars = url.searchParams.get('type') === 'SALE' ? [] : [sampleCar];
      await route.fulfill({ json: { data: cars, pagination: { total: cars.length, totalPages: 1 } } });
      return;
    }
    if (url.pathname.endsWith('/cars/brands')) data = [{ name: 'Renault' }];
    if (url.pathname.endsWith('/cars/categories')) data = ['ECONOMY'];
    if (url.pathname.endsWith('/branches')) data = [branch];
    if (url.pathname.endsWith('/settings')) data = { paymentEnabled: 'false' };
    if (url.pathname.endsWith('/' + sampleCar.id)) data = sampleCar;
    if (url.pathname.endsWith('/availability')) data = { calendar: [] };
    if (url.pathname.endsWith('/bookings') && route.request().method() === 'POST') {
      bookingRequests.push(route.request().postDataJSON());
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
  assert.equal(bookingRequests.length, 1);
  const [bookingPayload] = bookingRequests;
  assert.equal(bookingPayload.carId, sampleCar.id);
  assert.equal(bookingPayload.kvkkAccepted, true);
  assert.equal(bookingPayload.pickupDate, '2026-12-01');
  assert.equal(bookingPayload.dropoffDate, '2026-12-03');
});
