import { expect, test } from './test-config';

const route = '/heritage/bayangan';

test('opens from Lezo and loads only the requested GMA segment', async ({
  page,
}) => {
  await page.goto('/tourism/lezo');
  await page.locator('#root:not([data-prerendered]) main').waitFor();
  await page.getByRole('link', { name: 'Explore Bayangan pottery' }).click();
  await expect(page).toHaveURL(new RegExp(route + '$'));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Bayangan Village'
  );
  await expect(page.locator('main iframe')).toHaveCount(0);
  await expect(
    page.getByRole('link', { name: 'Full Aklan episode' })
  ).toHaveAttribute('href', 'https://www.youtube.com/watch?v=sADQG_COLhE');
  await page.route('https://www.youtube-nocookie.com/**', r =>
    r.fulfill({ body: 'Player' })
  );
  await page.getByRole('button', { name: /Play video:.*Lezo/ }).click();
  await expect(page.locator('main iframe')).toHaveAttribute(
    'src',
    /youtube-nocookie.com\/embed\/Od6JGxINupo/
  );
  await expect(
    page.getByRole('link', { name: 'Watch on YouTube' })
  ).toHaveAttribute('href', 'https://www.youtube.com/watch?v=Od6JGxINupo');
});

test('follows the craft in Filipino and explores the shape of a pot', async ({
  page,
}) => {
  await page.goto(route);
  await page.locator('#root:not([data-prerendered]) main').waitFor();
  await page.getByRole('button', { name: 'Filipino', exact: true }).click();
  await expect(page.getByText(/gitna ng gulong/)).toBeVisible();
  await page.getByRole('link', { name: 'Shape a pot' }).click();
  const height = page.getByRole('slider', { name: 'Height' });
  const initial = await height.inputValue();
  await page.getByRole('button', { name: 'Jar', exact: true }).click();
  await expect(height).not.toHaveValue(initial);
  const rim = page.getByRole('slider', { name: 'Rim width' });
  await rim.press('End');
  await expect(page.getByRole('img', { name: /wide opening/ })).toBeVisible();
  await page.getByRole('button', { name: 'Reset shape' }).click();
  await expect(height).toHaveValue(initial);
});

test('keeps visitor links, credits and local images usable on small screens', async ({
  page,
}) => {
  await page.goto(route);
  await page.locator('#root:not([data-prerendered]) main').waitFor();
  await expect(
    page.getByRole('link', { name: 'Lezo on the map' })
  ).toHaveAttribute('href', '/map?town=lezo');
  await expect(page.getByRole('link', { name: /Ree Dexter/ })).toHaveAttribute(
    'href',
    /4982658103/
  );
  await expect(page.locator('main figure img')).toHaveCount(2);
  for (const image of await page.locator('main figure img').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate(el => (el as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    )
  ).toBeLessThanOrEqual(1);
});
