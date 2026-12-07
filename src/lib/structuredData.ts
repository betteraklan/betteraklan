/**
 * schema.org structured data for search engines. Each builder describes only
 * what its page already shows (Google's rule for rich results). Pages render
 * the result with <JsonLd data={…} /> from '@/components/site'.
 *
 * Validate changes at https://search.google.com/test/rich-results
 */
import { config } from './lguConfig';

const base = config.portal.baseUrl.replace(/\/+$/, '');
const lgu = config.lgu.name;

export const absUrl = (path: string) =>
  /^https?:\/\//.test(path)
    ? path
    : `${base}${path.startsWith('/') ? '' : '/'}${path}`;

/** The province itself; full details live on /about-aklan (same @id). */
export const provinceRef = {
  '@type': 'AdministrativeArea',
  '@id': `${base}/about-aklan#aklan`,
  name: lgu,
};

export const provincialGovernment = {
  '@type': 'GovernmentOrganization',
  '@id': `${base}/government#provincial-government`,
  name: `Provincial Government of ${lgu}`,
  url: config.lgu.officialWebsite,
  areaServed: provinceRef,
};

const placeIn = (town: string) => ({
  '@type': 'Place',
  name: `${town}, ${lgu}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: town,
    addressRegion: lgu,
    addressCountry: 'PH',
  },
});

/* -------------------------------------------------------------------------- */
/* Breadcrumbs (every page with a PageHead)                                   */
/* -------------------------------------------------------------------------- */

export function breadcrumbList(
  items: { label: string; href?: string }[],
  currentPath: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      // The last crumb is the current page
      item: absUrl(c.href ?? currentPath),
    })),
  };
}

/* -------------------------------------------------------------------------- */
/* Towns                                                                      */
/* -------------------------------------------------------------------------- */

/** Government profile of a municipality. */
export function municipalityData(town: {
  slug: string;
  name: string;
  population?: number;
  mayor?: string;
  phones?: string[];
  address?: string | null;
  photo?: { src: string };
}) {
  const url = absUrl(`/government/municipalities/${town.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'AdministrativeArea',
    '@id': `${url}#municipality`,
    name: town.name,
    alternateName: `Municipality of ${town.name}`,
    description: `Municipality of ${town.name}, ${lgu}, Philippines.`,
    url,
    ...(town.photo ? { image: absUrl(town.photo.src) } : {}),
    containedInPlace: provinceRef,
    ...(town.address || town.phones?.length
      ? {
          // The town hall
          containsPlace: {
            '@type': 'GovernmentBuilding',
            name: `${town.name} Municipal Hall`,
            ...(town.address ? { address: town.address } : {}),
            ...(town.phones?.length ? { telephone: town.phones[0] } : {}),
          },
        }
      : {}),
    hasMap: absUrl(`/map?town=${town.slug}`),
  };
}

/** Tourism page of a town: the destination and its attractions. */
export function touristDestinationData(town: {
  slug: string;
  name: string;
  tagline?: string;
  photo?: { src: string };
  spots: {
    id: string;
    title: string;
    description: string;
    photo?: { src: string };
  }[];
}) {
  const url = absUrl(`/tourism/${town.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    '@id': `${url}#destination`,
    name: `${town.name}, ${lgu}`,
    ...(town.tagline ? { description: town.tagline } : {}),
    url,
    ...(town.photo ? { image: absUrl(town.photo.src) } : {}),
    containedInPlace: {
      '@id': absUrl(`/government/municipalities/${town.slug}#municipality`),
    },
    includesAttraction: town.spots.map(s => ({
      '@type': 'TouristAttraction',
      name: s.title,
      description: s.description,
      url: `${url}#${s.id}`,
      ...(s.photo ? { image: absUrl(s.photo.src) } : {}),
      address: placeIn(town.name).address,
    })),
  };
}

/* -------------------------------------------------------------------------- */
/* Festivals                                                                  */
/* -------------------------------------------------------------------------- */

const isoDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Upcoming festivals with a known date, as schema.org Events. */
export function festivalEvents(
  items: {
    name: string;
    start: Date;
    end?: Date;
    towns: string[];
    description?: string;
    image?: string;
    url: string;
  }[]
) {
  return {
    '@context': 'https://schema.org',
    '@graph': items.map(f => ({
      '@type': 'Festival',
      name: f.name,
      startDate: isoDate(f.start),
      endDate: isoDate(f.end ?? f.start),
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: placeIn(f.towns[0] ?? lgu),
      ...(f.description ? { description: f.description } : {}),
      ...(f.image ? { image: absUrl(f.image) } : {}),
      url: absUrl(f.url),
      isAccessibleForFree: true,
    })),
  };
}

/* -------------------------------------------------------------------------- */
/* Provincial offices and services                                            */
/* -------------------------------------------------------------------------- */

export function governmentOfficeData(office: {
  slug: string;
  name: string;
  officialName?: string;
  head?: string;
  phones?: string[];
  email?: string | null;
  address?: string | null;
}) {
  const url = absUrl(`/government/departments/${office.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'GovernmentOffice',
    '@id': `${url}#office`,
    name: office.officialName || office.name,
    ...(office.officialName && office.officialName !== office.name
      ? { alternateName: office.name }
      : {}),
    url,
    address: office.address || `Provincial Capitol, Kalibo, ${lgu}`,
    ...(office.phones?.length ? { telephone: office.phones[0] } : {}),
    ...(office.email ? { email: office.email } : {}),
    ...(office.head
      ? {
          employee: {
            '@type': 'Person',
            name: office.head,
            jobTitle: 'Head of office',
          },
        }
      : {}),
    parentOrganization: provincialGovernment,
    areaServed: provinceRef,
  };
}

export function governmentServiceData(service: {
  slug: string;
  name: string;
  description: string;
  category?: string;
  office?: string | null;
}) {
  const url = absUrl(`/services/${service.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'GovernmentService',
    '@id': `${url}#service`,
    name: service.name,
    description: service.description,
    url,
    ...(service.category ? { serviceType: service.category } : {}),
    provider: service.office
      ? {
          '@type': 'GovernmentOrganization',
          name: service.office,
          parentOrganization: provincialGovernment,
        }
      : provincialGovernment,
    areaServed: provinceRef,
  };
}
