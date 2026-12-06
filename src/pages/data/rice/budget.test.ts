import { expect, it } from 'vitest';
import { budget } from './budget';

it('spreads 52 weekly purchases over 12 months and rounds each total independently', () => {
  expect(budget('5', '50')).toEqual({ weekly: 250, monthly: 1083.33 });
  expect(budget('1.5', '56.25')).toEqual({ weekly: 84.38, monthly: 365.63 });
});

it('accepts a gram and a centavo without losing precision', () => {
  expect(budget('0.125', '49.99')).toEqual({ weekly: 6.25, monthly: 27.08 });
  expect(budget('0.001', '5')).toEqual({ weekly: 0.01, monthly: 0.02 });
});

it.each(['', ' ', '-1', '0', '1e2', '0.0001', '1000', '1,000', 'NaN'])(
  'rejects invalid or out-of-range quantity %s',
  kg => {
    expect(budget(kg, '50')).toBeNull();
  }
);

it.each(['', '0.00', 'NaN', '-5', '1e2', '2.001', '10000'])(
  'rejects invalid or out-of-range price %s',
  price => {
    expect(budget('5', price)).toBeNull();
  }
);
