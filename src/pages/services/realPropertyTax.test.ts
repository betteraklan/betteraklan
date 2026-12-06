import { expect, test } from 'vitest';

import { getServiceEntry } from './serviceModel';

test('lists both payment channels for property tax while clearance remains walk-in', () => {
  expect(getServiceEntry('payment-of-real-property-tax')?.mode).toBe('both');
  expect(getServiceEntry('payment-of-real-property-tax-clearance')?.mode).toBe(
    'walk-in'
  );
});

test('describes paying property tax from the taxpayer’s perspective', () => {
  expect(getServiceEntry('payment-of-real-property-tax')?.title).toBe(
    'Pay real property tax'
  );
});
