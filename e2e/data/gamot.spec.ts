import { test, expect } from '../test-config';
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-06T09:00:00+08:00'));
  await page.goto('/data/gamot', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#root:not([data-prerendered]) main')).toBeVisible({
    timeout: 15000,
  });
});
test('keeps expired records out of the default results and shows their exact citation', async ({
  page,
}) => {
  await expect(page.getByRole('article')).toHaveCount(18);
  await page.getByLabel('Municipality').selectOption('New Washington');
  await expect(page.getByRole('article')).toHaveCount(1);
  await page.getByLabel('Include listings').check();
  await expect(page.getByRole('article')).toHaveCount(2);
  const card = page.getByRole('article').filter({ hasText: 'BOTIKA IT' });
  await expect(card).toContainText('Listed expiry passed');
  await expect(card.getByRole('link')).toHaveAttribute(
    'href',
    /GAMOT.pdf#page=80$/
  );
});
test('searches street fragments and recovers from no matches', async ({
  page,
}) => {
  await page.getByLabel('Search providers').fill('Banga market');
  await expect(page.getByRole('article')).toContainText('STALL NO. 12');
  await page.getByLabel('Municipality').selectOption('Malay');
  await expect(page.getByText(/No matching listings/)).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(page.getByRole('article')).toHaveCount(18);
});
