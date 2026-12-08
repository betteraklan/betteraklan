import { expect, test } from './test-config';

const guide = '/heritage/pina-weaving';

test('opens from About Aklan and loads the selected film only on demand', async ({
  page,
}) => {
  await page.goto('/about-aklan');
  await page.locator('#root:not([data-prerendered]) main').waitFor();
  await page.locator('main a[href="' + guide + '"]').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Aklan piña weaving'
  );
  await expect(page.locator('main iframe')).toHaveCount(0);
  await page.route('https://www.youtube-nocookie.com/**', route =>
    route.fulfill({ body: 'Video player' })
  );
  await page.getByRole('button', { name: /Play video: Aklan/ }).click();
  await expect(page.locator('main iframe')).toHaveAttribute(
    'src',
    /youtube-nocookie.com\/embed\/3tnyh9sN7bI/
  );
  await expect(page.locator('main a[href*="youtube.com/watch"]')).toHaveCount(
    2
  );
});

test('explores local stories, vocabulary and the plain weave model', async ({
  page,
}) => {
  await page.goto(guide);
  await page.locator('#root:not([data-prerendered]) main').waitFor();
  await page.getByRole('button', { name: 'Banga', exact: true }).click();
  await expect(page.getByText(/Elizabeth Rasonable/)).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Banga on the map' })
  ).toHaveAttribute('href', '/map?town=banga');
  await page.getByRole('button', { name: 'Filipino', exact: true }).click();
  await expect(page.getByText(/pinong hibla/i)).toBeVisible();
  await page.getByRole('button', { name: 'Pass shuttle' }).click();
  await expect(page.getByText('1 of 8 rows')).toBeVisible();
  await page.getByRole('button', { name: 'Reset loom' }).click();
  await expect(page.getByText('0 of 8 rows')).toBeVisible();
  await page.getByRole('button', { name: 'Pili' }).click();
  await expect(page.getByText(/extra weft/i)).toBeVisible();
  await page.getByRole('button', { name: 'Magnify cloth' }).click();
  await expect(page.getByRole('button', { name: 'Reset zoom' })).toBeVisible();
});

test('converts a buyer’s own quote, clears invalid estimates and fits the viewport', async ({
  page,
}) => {
  await page.goto(guide);
  await page.locator('#root:not([data-prerendered]) main').waitFor();
  await page.getByLabel('Cloth length').fill('2.5');
  await page.getByLabel('Length unit').selectOption('yd');
  await page.getByLabel('Quoted price').fill('1000');
  const result = page.locator('#buy output');
  await expect(result).toContainText('₱2,286.00');
  await page.getByLabel('Cloth length').fill('10000.1239');
  await expect(result).not.toContainText('₱');
  await page.getByLabel('Cloth length').fill('2.5');
  await page.getByLabel('Quoted price').fill('-5');
  await expect(result).not.toContainText('₱');
  await page.getByRole('button', { name: 'Clear quote' }).click();
  await expect(page.getByLabel('Cloth length')).toHaveValue('');
  await expect(page.locator('main img[src^="/images/pina/"]')).toHaveCount(6);
  for (const img of await page
    .locator('main img[src^="/images/pina/"]')
    .all()) {
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() => img.evaluate(node => (node as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    )
  ).toBeLessThanOrEqual(1);
});
