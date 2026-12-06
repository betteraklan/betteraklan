import providers from './aklan.json';
export { providers };

export const source =
  'https://www.philhealth.gov.ph/partners/providers/facilities/accredited/GAMOT.pdf';
export const towns = [...new Set(providers.map(p => p.town))].sort();

/** The published expiry applies through the end of that calendar day in Manila. */
export function manilaDate(now: Date) {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Manila',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** Filter the dated provider snapshot by location, search terms and listed expiry. */
export function findProviders(
  search: string,
  town: string,
  day: string,
  includeExpired: boolean
) {
  const words = search.toLowerCase().trim().split(/\s+/);
  return providers.filter(p => {
    if ((town && p.town !== town) || (!includeExpired && p.expires < day))
      return false;
    const text = [p.name, p.town, p.address].join(' ').toLowerCase();
    return words.every(w => text.includes(w));
  });
}
