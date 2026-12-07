import { FC } from 'react';

import { useLocation } from 'react-router-dom';

import { Helmet } from 'react-helmet-async';

import { breadcrumbList } from '@/lib/structuredData';

/** Adds a schema.org JSON-LD block to <head> (see src/lib/structuredData.ts). */
export const JsonLd: FC<{ data: object }> = ({ data }) => (
  <Helmet>
    <script type='application/ld+json'>{JSON.stringify(data)}</script>
  </Helmet>
);

/**
 * BreadcrumbList for the trail shown on the page, so search results can show
 * "BetterAklan › Tourism › Malay" instead of a bare URL. `items` includes Home.
 */
export const BreadcrumbJsonLd: FC<{
  items: { label: string; href?: string }[];
}> = ({ items }) => {
  const { pathname } = useLocation();
  return <JsonLd data={breadcrumbList(items, pathname)} />;
};
