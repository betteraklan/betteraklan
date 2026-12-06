import { expect, test } from '../test-config';

const payment = '/services/payment-of-real-property-tax';

test('prepares for provincial billing without collecting any personal details', async ({
  page,
}) => {
  await page.goto(payment, { waitUntil: 'domcontentloaded' });
  await expect(
    page.locator('#root:not([data-prerendered]) main')
  ).toBeVisible();
  const guide = page.getByRole('region', {
    name: 'Online property tax payment',
  });
  await expect(guide).toContainText('existing ledger');
  await expect(guide.getByRole('textbox')).toHaveCount(0);
  await expect(
    guide.getByRole('link', { name: 'Open provincial instructions' })
  ).toHaveAttribute(
    'href',
    'https://aklan.gov.ph/online-payment/real-property/'
  );
  const checks = guide.getByRole('checkbox');
  await expect(checks).toHaveCount(3);
  for (const check of await checks.all()) await check.check();
  await expect(guide.getByRole('status')).toHaveText('3 of 3 ready');
  await checks.first().uncheck();
  await expect(guide.getByRole('status')).toHaveText('2 of 3 ready');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(
    page.locator('#root:not([data-prerendered]) main')
  ).toBeVisible();
  await expect(guide.getByRole('status')).toHaveText('0 of 3 ready');
  await expect(
    page.getByText('Secure queue number for purpose')
  ).toBeAttached();
});

test('explains billing defaults and shows the published support contacts', async ({
  page,
}) => {
  await page.goto(payment, { waitUntil: 'domcontentloaded' });
  await expect(
    page.locator('#root:not([data-prerendered]) main')
  ).toBeVisible();
  await page.getByText('What happens on the provincial site?').click();
  await expect(page.getByText(/all four quarters/)).toBeVisible();
  await page.getByText('Trouble with online billing?').click();
  await expect(
    page.getByRole('link', { name: 'ptoaklan.onlineassessment@gmail.com' })
  ).toHaveAttribute('href', 'mailto:ptoaklan.onlineassessment@gmail.com');
  await expect(page.getByText(/local 3307/)).toBeVisible();
  expect(
    await page
      .getByRole('region', { name: 'Online property tax payment' })
      .evaluate(el => el.scrollWidth <= el.clientWidth)
  ).toBe(true);
});

test('keeps payment instructions off the separate clearance service', async ({
  page,
}) => {
  await page.goto(payment + '-clearance', { waitUntil: 'domcontentloaded' });
  await expect(
    page.getByRole('heading', {
      level: 1,
      name: /Real Property Tax Clearance/i,
    })
  ).toBeVisible();
  await expect(
    page.getByRole('region', { name: 'Online property tax payment' })
  ).toHaveCount(0);
});

test('finds property tax payment through the online service filter', async ({
  page,
}) => {
  await page.goto('/services?search=real%20property%20tax&mode=online', {
    waitUntil: 'domcontentloaded',
  });
  const result = page.getByRole('link', {
    name: /real property tax.*walk-in or online/i,
  });
  await expect(result).toHaveAttribute('href', payment);
  await result.click();
  await expect(
    page.getByRole('heading', { name: 'Pay online through the province' })
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Pay in person at the municipal office' })
  ).toBeVisible();
});
