import { render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

import TourismExplore from './explore';
import TourismPageLayout from './layout';

// WebGL is unavailable here: the map is a stub that records its props.
const mapProps = vi.hoisted(() => ({ current: {} as Record<string, unknown> }));
vi.mock('./components/AklanMap3D', () => ({
  default: (p: Record<string, unknown>) => {
    mapProps.current = p;
    return <div data-testid='map' />;
  },
}));
vi.mock('@/lib/tourism/advisories', async importOriginal => ({
  ...(await importOriginal<typeof import('@/lib/tourism/advisories')>()),
  useAdvisories: () => ({ advisories: [], status: 'live' }),
}));
vi.stubGlobal('fetch', () => Promise.reject(new Error('offline')));

// A 375 px wide touch phone: width queries answer for 375, pointer is coarse.
const WIDTH = 375;
const original = window.matchMedia;
beforeAll(() => {
  window.matchMedia = ((query: string) => {
    const max = /max-width:\s*(\d+)px/.exec(query);
    const min = /min-width:\s*(\d+)px/.exec(query);
    const matches = max
      ? WIDTH <= Number(max[1])
      : min
        ? WIDTH >= Number(min[1])
        : /pointer:\s*coarse/.test(query);
    return {
      matches,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    } as MediaQueryList;
  }) as typeof window.matchMedia;
});
afterAll(() => {
  window.matchMedia = original;
  localStorage.clear();
});

const phone = (search: string) =>
  render(
    <MemoryRouter initialEntries={[`/tourism/explore${search}`]}>
      <Routes>
        <Route path='/tourism' element={<TourismPageLayout />}>
          <Route path='explore' element={<TourismExplore />} />
        </Route>
      </Routes>
    </MemoryRouter>
  );

describe('Explore at phone width', () => {
  it('is map-first: sheet, layer chips and bottom bar; no tab row', () => {
    phone('?view=map');
    // The sheet, at its peek row, with Map/List inside it.
    const handle = screen.getByRole('button', { name: /^Results sheet/ });
    expect(handle.getAttribute('aria-expanded')).toBe('false');
    expect(handle.getAttribute('aria-controls')).toBe('explore-sheet-body');
    expect(document.getElementById('explore-sheet-body')!.inert).toBe(true);
    const sheet = handle.closest('section')!;
    expect(within(sheet).getByRole('group', { name: 'View' })).toBeTruthy();

    // Layer chips over the map, plus the Legend.
    const chips = screen.getByRole('group', { name: 'Map layers' });
    const pressed = within(chips)
      .getAllByRole('button', { pressed: true })
      .map(b => b.textContent);
    expect(pressed).toHaveLength(4);
    expect(within(chips).getByRole('button', { name: 'Legend' })).toBeTruthy();

    // One navigation: the bottom bar; the tab row is hidden below md.
    expect(
      screen.getByRole('navigation', { name: 'Visit Aklan shortcuts' })
    ).toBeTruthy();
    const tabs = screen.getByRole('navigation', {
      name: 'Visit Aklan',
      exact: true,
    });
    const wrap = tabs.parentElement!;
    expect(wrap.className.split(' ')).toEqual(
      expect.arrayContaining(['hidden', 'md:block'])
    );

    // The slim header replaces the title card; the page still has its h1.
    expect(
      screen.getByRole('heading', { level: 1, name: 'Explore Aklan' }).className
    ).toContain('sr-only');
    expect(screen.getByRole('button', { name: /^Filters/ })).toBeTruthy();
    expect(
      screen.getByRole('button', { name: 'Copy or share this view' })
    ).toBeTruthy();
    // The legend and festival slider are not shown permanently.
    expect(
      screen.queryByRole('slider', { name: 'Festival season' })
    ).toBeNull();
    expect(
      screen.getAllByRole('group', { name: 'Map legend', hidden: true })
    ).toHaveLength(1);
    expect(
      screen
        .getByRole('group', { name: 'Map legend', hidden: true })
        .closest('dialog')
    ).toBeTruthy();
  });

  it('opens the sheet to half with the record when one is selected', () => {
    phone('?view=map&town=numancia&sel=place-numancia-4');
    const handle = screen.getByRole('button', { name: /^Details sheet/ });
    expect(handle.getAttribute('aria-expanded')).toBe('true');
    const body = document.getElementById('explore-sheet-body')!;
    expect(body.inert).toBe(false);
    expect(
      within(body).getByRole('heading', {
        name: 'Albasan Elementary School acacia trees',
      })
    ).toBeTruthy();
    expect(body.textContent).toContain('Photo: Gibough; CC BY-SA 4.0');
    // The map keeps the record clear of the sheet and lays its cards out again.
    expect(mapProps.current.padBottom).toBeGreaterThan(0);
    expect(mapProps.current.coverKey).toBe('half');
  });

  it('List opens the sheet full with the results', () => {
    phone('?view=list');
    const handle = screen.getByRole('button', { name: /^Results sheet/ });
    expect(handle.getAttribute('aria-label')).toContain('full height');
    const body = document.getElementById('explore-sheet-body')!;
    expect(
      within(body).getByRole('heading', { name: /^689 records in Aklan$/ })
    ).toBeTruthy();
  });
});
