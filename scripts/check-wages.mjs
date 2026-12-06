// Detect changes for review. Never replace published legal rates automatically.
import { readFileSync } from 'node:fs';
import { load } from 'cheerio';

const { rates, effective, privateOrder, domesticOrder } = JSON.parse(
  readFileSync(
    new URL('../src/pages/data/wages/rates.json', import.meta.url),
    'utf8'
  )
);
const url = 'https://nwpc.dole.gov.ph/region-vi/';
const response = await fetch(url, { signal: AbortSignal.timeout(45000) });
if (!response.ok) throw new Error('NWPC HTTP ' + response.status);
const $ = load(await response.text());
const headers = $('p').filter((_, p) =>
  $(p).text().includes('Per Wage Order No.')
);
const checks = [
  [
    privateOrder,
    [/more than ten/i, /ten .*or less/i, /Agriculture/i],
    ['large', 'small', 'agriculture'],
  ],
  [domesticOrder, [/^₱/], ['domestic']],
];
if (headers.length !== checks.length)
  throw new Error('Review the Region VI order list at ' + url);
for (const [order, labels, keys] of checks) {
  const heading = headers.filter((_, p) => $(p).text().includes(order));
  const rows = heading
    .next()
    .find('table')
    .find('tr')
    .filter((_, row) => $(row).text().includes('₱'));
  if (
    heading.length !== 1 ||
    !heading.text().includes('Effective: ' + effective) ||
    rows.length !== keys.length
  )
    throw new Error('Review date or structure for ' + order + ' at ' + url);
  keys.forEach((key, i) => {
    const row = rows.eq(i);
    const [previous, current] = rates[key];
    const values = row
      .find('td')
      .toArray()
      .map(cell => $(cell).text().trim())
      .filter(v => v.startsWith('₱'));
    const expected = [previous, current - previous, current].map(
      n => '₱' + n.toLocaleString('en-PH', { minimumFractionDigits: 2 })
    );
    if (
      !labels[i].test(row.text().trim()) ||
      JSON.stringify(values) !== JSON.stringify(expected)
    )
      throw new Error(
        'Review ' +
          key +
          ' wage figures at ' +
          url +
          ' before updating the calculator.'
      );
  });
}
console.log(
  'Both Region VI orders and all four wage categories match the approved rates.'
);
