import { useEffect, useState } from 'react';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { PageHead } from '@/components/site';
import {
  findProviders,
  manilaDate,
  providers,
  source,
  towns,
} from './providers';

const style =
  'mt-2 block w-full rounded-xl border border-ba-line bg-white px-3 py-3 text-base text-ba-ink';
const dateLabel = (date: string) =>
  new Date(date + 'T00:00:00Z').toLocaleDateString('en-GB', {
    dateStyle: 'medium',
    timeZone: 'UTC',
  });

function Provider({
  item,
  day,
}: {
  item: (typeof providers)[number];
  day: string;
}) {
  const past = item.expires < day;
  return (
    <article className='flex min-w-0 flex-col gap-3 rounded-2xl border border-ba-line bg-white p-5 text-sm text-ba-body'>
      <div className='flex items-center justify-between gap-2 text-ba-muted'>
        <span className='inline-flex items-center gap-1.5 font-semibold text-ba-blue'>
          <MapPin aria-hidden className='size-4' />
          {item.town}
        </span>
        {item.sector === 'G' ? 'Government' : 'Private'}
      </div>
      <h2 className='text-base leading-snug font-bold text-ba-ink'>
        {item.name}
      </h2>
      <p>{item.address || 'Street address not listed'}</p>
      <div className='flex items-start gap-2'>
        <Phone aria-hidden className='mt-0.5 size-4 shrink-0' />
        <span className='break-words'>{item.phone}</span>
      </div>
      <div className='mt-auto border-t border-ba-line pt-3'>
        <p className={past ? 'font-semibold text-ba-rust' : 'text-ba-body'}>
          {past ? 'Listed expiry passed' : 'Listed expiry'} ·{' '}
          <time dateTime={item.expires}>{dateLabel(item.expires)}</time>
        </p>
        <a
          className='mt-2 inline-flex items-center gap-1 font-semibold text-ba-blue hover:underline'
          href={source + '#page=' + item.page}
        >
          PhilHealth #{item.id} · p. {item.page} (PDF)
          <ArrowUpRight aria-hidden className='size-4' />
        </a>
      </div>
    </article>
  );
}

/** Look up the dated Aklan section of PhilHealth's GAMOT package provider list. */
export default function GamotPage() {
  const [query, setQuery] = useState('');
  const [town, setTown] = useState('');
  const [include, setInclude] = useState(false);
  const [day, setDay] = useState(() => manilaDate(new Date()));
  useEffect(() => {
    const timer = window.setInterval(
      () => setDay(manilaDate(new Date())),
      60000
    );
    return () => window.clearInterval(timer);
  }, []);
  const shown = findProviders(query, town, day, include);
  const reset = () => {
    setQuery('');
    setTown('');
    setInclude(false);
  };
  return (
    <main className='grow bg-white'>
      <PageHead
        title='PhilHealth GAMOT providers'
        breadcrumbs={[
          { label: 'Services', href: '/services' },
          { label: 'GAMOT' },
        ]}
        description={
          'Find a pharmacy or hospital in the 30 September 2026 PhilHealth list for Aklan. The list covers ' +
          providers.length +
          ' providers across ' +
          towns.length +
          ' towns.'
        }
      />
      <div className='ba-container flex flex-col gap-5 pb-16'>
        <div className='rounded-xl bg-ba-blue-weak p-4 text-sm leading-relaxed text-ba-ink'>
          <strong>Call before visiting.</strong> Confirm current accreditation,
          medicine availability and prescription requirements. Phone numbers are
          shown as published. A listed expiry date cannot confirm current
          participation. PDF references are for the September edition.
          PhilHealth may replace the file at the same link.{' '}
          <a
            className='font-semibold text-ba-blue underline'
            href='https://www.philhealth.gov.ph/partners/providers/facilities/accredited/'
          >
            Check the latest PhilHealth list
          </a>
        </div>
        <div className='grid gap-4 sm:grid-cols-[2fr_1fr]'>
          <label className='min-w-0 text-sm font-semibold text-ba-body'>
            Search providers
            <input
              className={style}
              type='search'
              value={query}
              placeholder='Name, street or town'
              onChange={e => setQuery(e.target.value)}
            />
          </label>
          <label className='min-w-0 text-sm font-semibold text-ba-body'>
            Municipality
            <select
              className={style}
              value={town}
              onChange={e => setTown(e.target.value)}
            >
              <option value=''>All listed towns</option>
              {towns.map(t => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
        </div>
        <div className='flex flex-wrap items-center justify-between gap-3 text-sm text-ba-body'>
          <label className='inline-flex items-center gap-2'>
            <input
              type='checkbox'
              className='size-5 accent-ba-blue'
              checked={include}
              onChange={e => setInclude(e.target.checked)}
            />
            Include listings past their expiry date
          </label>
          <button
            type='button'
            className='font-semibold text-ba-blue hover:underline'
            onClick={reset}
          >
            Clear filters
          </button>
        </div>
        <p role='status' className='font-semibold text-ba-ink'>
          {shown.length} of {providers.length} listings · {dateLabel(day)} in
          Aklan
        </p>
        {shown.length === 0 && (
          <p className='rounded-xl border border-ba-line p-5 text-ba-body'>
            No matching listings. Try another town or include past expiry dates
            to check older records. Check PhilHealth for renewals.
          </p>
        )}
        <div className='grid gap-4 md:grid-cols-2 xl:grid-cols-3'>
          {shown.map(item => (
            <Provider key={item.id} item={item} day={day} />
          ))}
        </div>
      </div>
    </main>
  );
}
