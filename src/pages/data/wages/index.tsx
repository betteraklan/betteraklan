import schedule from './rates.json';
import { useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { Panel } from '@/components/data-display/DataBlocks';
import { PageHead } from '@/components/site';
import { estimate, rates, type Sector } from './pay';

const fields =
  'mt-2 w-full rounded-xl border border-ba-line bg-white px-3 py-3 text-base text-ba-ink focus-visible:outline-ba-blue';
const peso = (n: number) => '₱' + n.toLocaleString('en-PH');
const { effective, privateOrder, domesticOrder } = schedule;
const orders = [
  [
    privateOrder + ' · Private sector',
    '2026/11/WAGE-ORDER-NO.-VI-WESTERN-VISAYAS-30',
  ],
  [
    domesticOrder + ' · Kasambahay',
    '2026/11/WAGE-ORDER-NO.-RBVI-WESTERN-VISAYAS-DW-08',
  ],
  ['RBVI-29 · Previous private sector', '2025/11/Wage-Order-No.-RBVI-29'],
  ['DW-07 · Previous kasambahay', '2025/11/Wage-Order-No.-RBVI-DW-07'],
];

function Comparison({ sector }: { sector: Sector }) {
  const [before, after] = rates[sector];
  const period = sector === 'domestic' ? 'month' : 'day';
  return (
    <Panel
      title={'Minimum pay per ' + period}
      footnote='Both bars start at zero. Rates apply to covered workers in Aklan.'
    >
      {(
        [
          ['Previous order', before],
          ['From ' + effective, after],
        ] as const
      ).map(([label, value]) => (
        <div key={label}>
          <div className='mb-2 flex flex-wrap justify-between gap-1 text-sm text-ba-body'>
            <span>{label}</span>
            <strong className='text-ba-ink'>{peso(value)}</strong>
          </div>
          <div
            aria-hidden
            className='h-4 overflow-hidden rounded-full bg-ba-surface'
          >
            <div
              style={{ width: (value / after) * 100 + '%' }}
              className={
                'h-full rounded-full ' +
                (value === after ? 'bg-ba-blue' : 'bg-ba-muted')
              }
            />
          </div>
        </div>
      ))}
      <p className='text-sm font-semibold text-ba-ink'>
        Increase of {peso(after - before)} per {period} (
        {((after / before - 1) * 100).toFixed(1)}%)
      </p>
    </Panel>
  );
}

/** Estimate ordinary basic pay from the Western Visayas wage orders. */
export default function WageCalculator() {
  const [work, setWork] = useState('private');
  const [size, setSize] = useState('large');
  const [week, setWeek] = useState('5');
  const [month, setMonth] = useState('22');
  const sector: Sector =
    work === 'private'
      ? size === 'small'
        ? 'small'
        : 'large'
      : work === 'domestic'
        ? 'domestic'
        : 'agriculture';
  const result = estimate(sector, week, month);
  const domestic = sector === 'domestic';
  return (
    <main className='grow bg-white'>
      <PageHead
        breadcrumbs={[{ label: 'Data' }, { label: 'Wages' }]}
        title='Minimum wage calculator'
        description={
          'Estimate basic pay in Aklan under the Western Visayas wage orders effective ' +
          effective +
          '.'
        }
      />
      <div className='ba-container grid items-start gap-5 pb-16 lg:grid-cols-[1.2fr_1fr]'>
        <Panel
          title='Your work'
          action={
            <button
              type='button'
              className='inline-flex items-center gap-1 text-sm font-semibold text-ba-blue hover:underline'
              onClick={() => {
                setWork('private');
                setSize('large');
                setWeek('5');
                setMonth('22');
              }}
            >
              <RotateCcw aria-hidden className='size-4' />
              Reset
            </button>
          }
        >
          <label className='text-sm font-semibold text-ba-body'>
            Type of work
            <select
              className={fields}
              value={work}
              onChange={e => setWork(e.target.value)}
            >
              <option value='private'>
                Non-agriculture, industry or commerce
              </option>
              <option value='agriculture'>Agriculture</option>
              <option value='domestic'>Domestic work (kasambahay)</option>
            </select>
          </label>
          {work === 'private' && (
            <label className='text-sm font-semibold text-ba-body'>
              Workers in the establishment
              <select
                className={fields}
                value={size}
                onChange={e => setSize(e.target.value)}
              >
                <option value='large'>More than 10</option>
                <option value='small'>10 or fewer</option>
              </select>
            </label>
          )}
          {domestic ? (
            <p className='text-sm text-ba-muted'>
              The kasambahay order specifies a monthly rate. Workdays do not
              change this monthly reference.
            </p>
          ) : (
            <>
              <div className='grid gap-3 sm:grid-cols-2'>
                <label className='text-sm font-semibold text-ba-body'>
                  Days per week
                  <input
                    className={fields}
                    inputMode='numeric'
                    value={week}
                    onChange={e => setWeek(e.target.value)}
                  />
                </label>
                <label className='text-sm font-semibold text-ba-body'>
                  Days per month
                  <input
                    className={fields}
                    inputMode='numeric'
                    value={month}
                    onChange={e => setMonth(e.target.value)}
                  />
                </label>
              </div>
              <p className='text-sm text-ba-muted'>
                Enter full ordinary workdays for each estimate separately. Use
                only days covered by the same wage order.
              </p>
            </>
          )}
          <div
            role='status'
            className='rounded-2xl bg-ba-blue-weak p-5 text-ba-ink'
          >
            {result ? (
              <>
                <p className='text-sm font-semibold'>
                  Estimated monthly basic pay
                </p>
                <p className='my-1 text-4xl font-extrabold tabular-nums'>
                  {peso(result.month)}
                </p>
                <p className='mb-3 text-sm'>
                  {peso(result.month - result.previous)} more than under the
                  previous order{!domestic ? ' for the same days' : ''}
                </p>
                {result.day && result.week && (
                  <div className='flex flex-wrap gap-x-5 gap-y-1 border-t border-ba-blue-line pt-3 font-semibold'>
                    <span>{peso(result.day)} / day</span>
                    <span>{peso(result.week)} / week</span>
                  </div>
                )}
              </>
            ) : (
              'Enter whole days from 1 to 7 per week and 1 to 31 per month.'
            )}
          </div>
          <p className='text-sm text-ba-muted'>
            This estimate excludes overtime, holiday and rest day premiums,
            allowances and deductions. Check coverage and any exemptions in the
            applicable order before relying on the estimate.
          </p>
        </Panel>
        <div className='grid min-w-0 gap-5'>
          <Comparison sector={sector} />
          <Panel
            title='Wage orders'
            footnote='Source · National Wages and Productivity Commission, Region VI'
          >
            <div className='grid gap-2 text-sm font-semibold text-ba-blue'>
              {orders.map(([label, path]) => (
                <a
                  key={path}
                  className='flex items-center justify-between gap-2 hover:underline'
                  href={
                    'https://nwpc.dole.gov.ph/wp-content/uploads/' +
                    path +
                    '.pdf'
                  }
                >
                  {label} (PDF)
                  <ArrowUpRight aria-hidden className='size-4 shrink-0' />
                </a>
              ))}
            </div>
            <a
              className='text-sm font-semibold text-ba-blue underline'
              href='https://nwpc.dole.gov.ph/region-vi/'
            >
              Check for newer rates and coverage
            </a>
          </Panel>
        </div>
      </div>
    </main>
  );
}
