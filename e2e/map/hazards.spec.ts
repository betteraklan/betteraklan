import { expect, test } from '../test-config';

const host = 'https://controlmap.mgb.gov.ph/**';
const tile = {
  contentType: 'image/svg+xml',
  body: '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="256" height="256" fill="#002673"/></svg>',
};

test.beforeEach(async ({ page }) => {
  await page.route('https://*.tile.openstreetmap.org/**', route =>
    route.fulfill(tile)
  );
});

test('opts in, switches between MGB layers, shares the town view and turns off', async ({
  page,
}) => {
  const requests: string[] = [];
  await page.route(host, route => {
    requests.push(route.request().url());
    return route.fulfill(tile);
  });
  await page.goto('/map?hazard=unknown', {
    waitUntil: 'domcontentloaded',
  });
  const controls = page.getByRole('group', { name: 'Hazard susceptibility' });
  await expect(controls.getByRole('button', { name: 'Off' })).toHaveAttribute(
    'aria-pressed',
    'true'
  );
  expect(requests).toHaveLength(0);
  await controls.getByRole('button', { name: 'Flood' }).click();
  await expect(
    page.locator('img.leaflet-tile-loaded[src*="GDI_Detailed_Flood"]').first()
  ).toBeAttached();
  await expect(page.getByText(/Blank areas/)).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'DENR–MGB layer details' })
  ).toHaveAttribute('href', /Flood_Susceptibility_Public\/MapServer\/0$/);
  await controls.getByRole('button', { name: 'Landslide' }).click();
  await expect(page.locator('img[src*="GDI_Detailed_Flood"]')).toHaveCount(0);
  await expect(
    page
      .locator('img.leaflet-tile-loaded[src*="GDI_Detailed_Rain_induced"]')
      .first()
  ).toBeAttached();
  await expect(page.getByText(/Debris flow path/)).toBeVisible();
  const search = page.getByRole('combobox', { name: /Search a place/ });
  await search.fill('Kalibo');
  await search.press('Enter');
  await expect(page).toHaveURL(/hazard=landslide&town=kalibo/);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(
    controls.getByRole('button', { name: 'Landslide' })
  ).toHaveAttribute('aria-pressed', 'true');
  // The shared town opens its card with a smooth scroll. Test keyboard
  // activation while it comes into view without relying on its coordinates.
  await controls.getByRole('button', { name: 'Off' }).press('Enter');
  await expect(page).toHaveURL(/\/map\?town=kalibo$/);
  await expect(page.locator('img[src*="controlmap.mgb.gov.ph"]')).toHaveCount(
    0
  );
  await expect(page.getByText(/Debris flow path/)).toHaveCount(0);
});

test('warns about unavailable tiles and retries without losing the selected layer', async ({
  page,
}) => {
  let failing = true;
  await page.route(host, route =>
    failing ? route.abort() : route.fulfill(tile)
  );
  await page.goto('/map?hazard=flood', { waitUntil: 'domcontentloaded' });
  const warning = page
    .getByRole('alert')
    .filter({ hasText: 'Flood map incomplete' });
  await expect(warning).toBeVisible();
  failing = false;
  await warning.getByRole('button', { name: 'Retry' }).click();
  await expect(
    page.locator('img.leaflet-tile-loaded[src*="GDI_Detailed_Flood"]').first()
  ).toBeAttached();
  await expect(warning).toHaveCount(0);
  await expect(page).toHaveURL(/hazard=flood/);
});

test('frames the Aklan land outline and keeps it separate from town and hazard layers', async ({
  page,
}) => {
  await page.route(host, route => route.fulfill(tile));
  await page.goto('/map?hazard=flood', { waitUntil: 'domcontentloaded' });
  const border = page.locator('.ba-province-outline');
  await expect(border).toBeVisible({ timeout: 7000 });
  const fits = async () => {
    const map = await page.locator('.ba-map').boundingBox();
    const outline = await border.boundingBox();
    const panel = await page
      .getByRole('heading', { name: 'Map of Aklan' })
      .boundingBox();
    if (!map || !outline || !panel) return false;
    const left = map.width >= 768 ? panel.x + panel.width : map.x;
    return (
      outline.x > left &&
      outline.y > map.y &&
      outline.x + outline.width < map.x + map.width &&
      outline.y + outline.height < map.y + map.height &&
      outline.width > Math.min(map.width - (left - map.x), map.height) * 0.63
    );
  };
  await expect.poll(fits).toBe(true);
  await page
    .getByRole('switch', { name: 'Show town outlines and names' })
    .click();
  await expect(page.locator('.ba-map path.leaflet-interactive')).toHaveCount(0);
  await expect(border).toBeVisible();
  await page.getByRole('button', { name: 'Landslide', exact: true }).click();
  await expect(border).toBeVisible();
  await page.getByRole('button', { name: 'Off', exact: true }).click();
  await expect(border).toHaveCount(0);
});

test('keeps Boracay clear by default and restores previous pin choices on exit', async ({
  page,
}) => {
  await page.route(host, route => route.fulfill(tile));
  await page.goto('/map', { waitUntil: 'domcontentloaded' });
  await expect(
    page.locator('#root:not([data-prerendered]) main')
  ).toBeVisible();
  const places = page.getByRole('switch', { name: 'Show places to stay' });
  const airports = page.getByRole('switch', { name: 'Show airports' });
  await airports.click();
  await expect(airports).toHaveAttribute('aria-checked', 'false');
  await page.getByRole('button', { name: 'Flood', exact: true }).click();
  await expect(places).toHaveAttribute('aria-checked', 'false', {
    timeout: 2000,
  });
  await airports.click();
  await page.getByRole('button', { name: 'Landslide', exact: true }).click();
  await expect(airports).toHaveAttribute('aria-checked', 'true');
  await page.getByRole('button', { name: 'Off', exact: true }).click();
  await expect(places).toHaveAttribute('aria-checked', 'true');
  await expect(airports).toHaveAttribute('aria-checked', 'false');
});
