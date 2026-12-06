import schedule from './rates.json';
const { rates } = schedule;

export type Sector = keyof typeof rates;
export { rates };

/** Estimate basic pay for whole ordinary days, or the statutory monthly household rate. */
export function estimate(sector: Sector, week: string, month: string) {
  const [before, rate] = rates[sector];
  if (sector === 'domestic') return { month: rate, previous: before };
  if (!/^[1-7]$/.test(week) || !/^([1-9]|[12][0-9]|3[01])$/.test(month))
    return null;
  return {
    day: rate,
    week: rate * Number(week),
    month: rate * Number(month),
    previous: before * Number(month),
  };
}
