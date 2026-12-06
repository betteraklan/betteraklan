import { expect, test } from '../test-config';

test.beforeEach(async ({ page }) => {
  await page.goto('/data/rice', { waitUntil: 'domcontentloaded' });
  // In production, main.tsx swaps the static preview for the interactive page.
  await page.locator('#root[data-prerendered]').waitFor({ state: 'detached' });
});

test('compares two household prices without saving values to the URL', async ({
  page,
}) => {
  await page.getByLabel('Rice per week').fill('6');
  await page.getByLabel('Your price').fill('55');
  await page.getByLabel('Another price').fill('50');
  await expect(page.getByLabel('Average monthly cost')).toHaveText('₱1,430.00');
  await expect(page.getByText('Save ₱130.00 a month')).toBeVisible();
  await page.getByLabel('Another price').fill('58');
  await expect(page.getByText('Spend ₱78.00 more a month')).toBeVisible();
  await page.getByLabel('Another price').fill('55');
  await expect(page.getByText('Same monthly cost')).toBeVisible();
  expect(new URL(page.url()).search).toBe('');
});

test('compares historical Aklan grades for the same weekly quantity', async ({
  page,
}) => {
  await expect(
    page.getByRole('main').getByRole('heading', { name: 'Rice budget planner' })
  ).toBeVisible();
  await expect(page).toHaveTitle(/Rice Budget Planner/);
  await page.getByLabel('Rice per week').fill('3');
  await expect(page.getByText(/15–17 June 2026/)).toBeVisible();
  for (const [grade, rate, monthly] of [
    ['Regular milled', '₱48.50', '₱630.50'],
    ['Well milled', '₱56.25', '₱731.25'],
    ['Special', '₱71.21', '₱925.73'],
  ]) {
    const row = page.getByRole('listitem').filter({ hasText: grade });
    await expect(row).toContainText(rate);
    await expect(row).toContainText(monthly);
  }
  await expect(
    page.getByRole('link', { name: /PSA/ }).filter({ hasText: 'tables' })
  ).toHaveAttribute('href', /^https:\/\/rsso06\.psa\.gov\.ph\/.+\.pdf#page=4$/);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true);
});

test('clears invalid totals and restores the example', async ({ page }) => {
  await page.getByLabel('Your price').fill('0');
  await expect(page.getByLabel('Average monthly cost')).toHaveCount(0);
  await expect(page.getByText(/up to 2 decimals/)).toBeVisible();
  await page.getByLabel('Rice per week').fill('-1');
  await expect(page.getByText(/up to 3 decimals/)).toBeVisible();
  await expect(page.getByText('₱1,050.83')).toHaveCount(0);
  await page.getByRole('button', { name: 'Reset example' }).click();
  await expect(page.getByLabel('Average monthly cost')).toHaveText('₱1,083.33');
  await expect(page.getByText('₱1,050.83')).toBeVisible();
});
