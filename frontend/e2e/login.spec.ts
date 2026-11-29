import { expect, test } from '@playwright/test';

test.describe('Admin Login Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('**/api/**', (route) => route.fulfill({ json: { success: true, data: {} } }));
  });

  test('should login successfully as admin', async ({ page }) => {
    await page.route('**/api/auth/login', (route) => route.fulfill({
      json: { success: true, data: { token: 'fixture-token', user: { id: '1', name: 'Admin User', role: 'ADMIN' } } },
    }));
    await page.goto('/admin/login');
    await expect(page.getByRole('heading', { name: 'Yönetici Paneli' })).toBeVisible();
    await page.getByPlaceholder('admin@example.com').fill('admin@example.com');
    await page.getByPlaceholder('••••••••').fill('password123');
    await page.getByRole('button', { name: 'GİRİŞ YAP', exact: true }).click();
    await expect(page).toHaveURL('/admin/dashboard');
  });

  test('should show error on failed login', async ({ page }) => {
    await page.route('**/api/auth/login', (route) => route.fulfill({
      status: 401,
      json: { message: 'Hatalı e-posta veya şifre' },
    }));
    await page.goto('/admin/login');
    await page.getByPlaceholder('admin@example.com').fill('wrong@example.com');
    await page.getByPlaceholder('••••••••').fill('wrongpass');
    await page.getByRole('button', { name: 'GİRİŞ YAP', exact: true }).click();
    await expect(page.getByText('Hatalı e-posta veya şifre')).toBeVisible();
    await expect(page).toHaveURL('/admin/login');
  });
});
