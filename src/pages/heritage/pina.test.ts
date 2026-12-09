import { expect, it } from 'vitest';

import { searchSite } from '@/components/search/siteSearch';

import { estimateCloth } from './estimateCloth';

it.each(['pina weaving', 'piña weaving'])(
  'finds the heritage guide for %s',
  query => {
    expect(searchSite(query).hits.things.map(hit => hit.item.href)).toContain(
      '/heritage/pina-weaving'
    );
  }
);

it('uses the quoted unit, converting yards to metres before rounding to centavos', () => {
  expect(estimateCloth('2.5', 'yd', '1000', 'm')).toBe(2286);
  expect(estimateCloth('1', 'm', '1000', 'yd')).toBe(1093.61);
  expect(estimateCloth('2.25', 'm', '125.50', 'm')).toBe(282.38);
});

it.each(['', '-1', '0', '1e309', '1,500', '0.000001'])(
  'rejects invalid quantities and quotes like %s',
  value => {
    expect(estimateCloth(value, 'm', '100', 'yd')).toBeNull();
    expect(estimateCloth('2', 'yd', value, 'm')).toBeNull();
  }
);
