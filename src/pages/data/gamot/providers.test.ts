import { it, expect } from 'vitest';
import { findProviders, manilaDate, providers } from './providers';

it('keeps all 19 official records in nine towns, including expired listings', () => {
  expect(providers.map(p => p.id)).toEqual(
    Array.from({ length: 19 }, (_, i) => 2013 + i)
  );
  expect(new Set(providers.map(p => p.town)).size).toBe(9);
  expect(findProviders('', '', '2026-12-06', false)).toHaveLength(18);
  expect(
    findProviders('botika', 'New Washington', '2026-12-06', true).map(p => p.id)
  ).toEqual([2014]);
});
it('uses Manila midnight and includes the last listed day', () => {
  const last = manilaDate(new Date('2026-12-19T15:59:59Z'));
  const after = manilaDate(new Date('2026-12-19T16:00:00Z'));
  expect(last).toBe('2026-12-19');
  expect(after).toBe('2026-12-20');
  expect(findProviders('jed-k', '', last, false)).toHaveLength(1);
  expect(findProviders('jed-k', '', after, false)).toHaveLength(0);
  expect(findProviders('', '', '2029-01-01', false)).toHaveLength(0);
});
it('handles wrapped PDF lines, blank streets and multi-word queries', () => {
  expect(
    findProviders('market banga', 'Banga', '2026-12-06', false)[0].address
  ).toContain('STALL NO. 12');
  expect(
    findProviders('CIRIACO', 'Malay', '2026-12-06', false)[0].address
  ).toBe('');
  expect(
    findProviders('manoc malay', 'Kalibo', '2026-12-06', false)
  ).toHaveLength(0);
  for (const p of providers) {
    expect(p.page).toBe(p.id <= 2023 ? 80 : 81);
    expect(new Date(p.expires).toISOString().slice(0, 10)).toBe(p.expires);
    expect(p.phone).toMatch(/\d/);
  }
});
