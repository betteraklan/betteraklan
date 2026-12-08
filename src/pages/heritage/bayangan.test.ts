import { expect, it } from 'vitest';

import { searchSite } from '@/components/search/siteSearch';

it.each([
  'Bayangan Village',
  'Biyahe ni Drew',
  'pottery workshops',
  'Lezo pottery',
])('finds one guide through the existing Lezo workshop for %s', query => {
  const results = searchSite(query).hits.things;
  expect(
    results.filter(({ item }) => item.href === '/heritage/bayangan')
  ).toHaveLength(1);
});

it('keeps the Bayangan festival linked to Lezo', () => {
  expect(
    searchSite('Bayangan Festival').hits.things.find(
      ({ item }) => item.title === 'Bayangan Festival'
    )?.item.href
  ).toBe('/tourism/lezo');
});
