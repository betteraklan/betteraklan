import { describe, expect, it } from 'vitest';

import { hazardFromParams, hazards } from './hazards';

describe('Map susceptibility layers', () => {
  it('only enables a supported hazard in a shared link', () => {
    for (const raw of [
      '',
      'hazard=',
      'hazard=weather',
      'hazard=constructor',
      'hazard=__proto__',
    ]) {
      expect(hazardFromParams(new URLSearchParams(raw))).toBe('off');
    }
    expect(
      hazardFromParams(new URLSearchParams('town=kalibo&hazard=flood'))
    ).toBe('flood');
    expect(hazardFromParams(new URLSearchParams('hazard=landslide'))).toBe(
      'landslide'
    );
  });
  it('matches the published MGB legend, including debris flow zones', () => {
    expect(Object.values(hazards.flood.legend)).toEqual([
      '#002673',
      '#5900ff',
      '#b045ff',
      '#e3d1ff',
    ]);
    expect(Object.values(hazards.landslide.legend)).toEqual([
      '#902400',
      '#ff0000',
      '#008000',
      '#ffff00',
      '#000000',
    ]);
  });
});
