import { test, expect } from '../test-config';

test.beforeEach(async ({ page }) => {
  await page.goto('/data/wages', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#root:not([data-prerendered]) main')).toBeVisible({
    timeout: 15000,
  });
});
test('compares equal schedules by size and sector', async ({ page }) => {
  const pay = page.getByRole('status').filter({ hasText: 'monthly basic pay' });
  await expect(pay).toContainText('₱12,980');
  await page.getByLabel('Workers in the establishment').selectOption('small');
  await page.getByLabel('Days per month').fill('26');
  await expect(pay).toContainText('₱14,690');
  await expect(pay).toContainText('₱1,040 more');
  await page.getByLabel('Type of work').selectOption('agriculture');
  await expect(pay).toContainText('₱1,170 more');
  await expect(page.getByLabel('Workers in the establishment')).toHaveCount(0);
});
test('hides invalid estimates and keeps domestic pay monthly', async ({
  page,
}) => {
  await page.getByLabel('Days per month').fill('32');
  await expect(page.getByText(/Enter whole days/)).toBeVisible();
  await page.getByLabel('Type of work').selectOption('domestic');
  await expect(page.getByText('₱7,000', { exact: true }).first()).toBeVisible();
  await expect(page.getByLabel('Days per month')).toHaveCount(0);
  await expect(page.getByRole('link', { name: /DW-08/ })).toHaveAttribute(
    'href',
    /DW-08.pdf$/
  );
  await page.getByRole('button', { name: 'Reset', exact: true }).click();
  await expect(page.getByLabel('Days per month')).toHaveValue('22');
});
