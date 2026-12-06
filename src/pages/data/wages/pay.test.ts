import { expect, it } from 'vitest';
import { estimate } from './pay';

it('uses separate weekly and monthly workdays for a large establishment', () => {
  expect(estimate('large', '5', '22')).toEqual({
    day: 590,
    week: 2950,
    month: 12980,
    previous: 12100,
  });
});
it('distinguishes the preceding rates at the same new daily pay', () => {
  expect(estimate('small', '6', '26')).toEqual({
    day: 565,
    week: 3390,
    month: 14690,
    previous: 13650,
  });
  expect(estimate('agriculture', '6', '26')?.previous).toBe(13520);
});
it('never divides the monthly kasambahay rate into invented daily pay', () => {
  expect(estimate('domestic', '', '')).toEqual({ month: 7000, previous: 6500 });
});
it.each([
  ['8', '21'],
  ['5', '32'],
  ['', '1'],
  ['3', '0'],
  ['5', '2.5'],
  ['1e0', '10'],
  ['3', '-1'],
])('rejects invalid days %s / %s', (w, m) =>
  expect(estimate('large', w, m)).toBeNull()
);
