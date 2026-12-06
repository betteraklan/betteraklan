import { useState } from 'react';

import { RotateCcw } from 'lucide-react';

import { Panel } from '@/components/data-display/DataBlocks';
import { PageHead } from '@/components/site';

import { budget, validPrice, validQuantity } from './budget';

const peso = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
});

// PSA Region VI, release 26PSA-0679-92, Aklan rows of tables 1–3 (pages 4–5).
const source =
  'https://rsso06.psa.gov.ph/sites/default/files/article/SR2026-92_Comparative%20Price%20Situationer%20of%20Rice%20in%20Guimaras%20Second%20Phase%20June%202026%20%28Reference%20Period%2015%20to%2017%20June%202026%29.pdf#page=4';
const grades = [
  { name: 'Regular milled', price: 48.5 },
  { name: 'Well milled', price: 56.25 },
  { name: 'Special', price: 71.21 },
];
const highestPrice = Math.max(...grades.map(g => g.price));

function PriceComparison({ kg }: { kg: string }) {
  return (
    <Panel
      title='Monthly cost by rice grade'
      footnote={
        <a
          href={source}
          className='font-semibold text-ba-blue underline underline-offset-2'
          target='_blank'
          rel='noreferrer'
        >
          PSA Region VI · Aklan rows in tables 1–3 (PDF, pages 4–5)
        </a>
      }
    >
      <p className='text-sm text-ba-body'>
        Historical Aklan retail averages from <strong>15–17 June 2026</strong>.
        Your local prices may be different.
      </p>
      <p className='text-sm font-semibold text-ba-muted' aria-live='polite'>
        {validQuantity(kg)
          ? `Based on ${Number(kg)} kg per week`
          : 'Enter a valid weekly quantity to see monthly costs.'}
      </p>
      <ul className='space-y-5'>
        {grades.map(({ name, price }) => {
          const result = budget(kg, String(price));
          return (
            <li key={name}>
              <div className='flex flex-wrap items-center justify-between gap-1 text-sm tabular-nums'>
                <div>
                  <p className='font-semibold text-ba-ink'>{name}</p>
                  <p className='text-ba-muted'>{peso.format(price)}/kg</p>
                </div>
                {result && (
                  <span className='text-base font-bold text-ba-ink'>
                    {peso.format(result.monthly)}
                  </span>
                )}
              </div>
              {result && (
                <div
                  className='mt-2 h-2 rounded-full bg-ba-surface'
                  aria-hidden
                >
                  <div
                    className='h-full rounded-full bg-ba-blue'
                    style={{ width: `${(price / highestPrice) * 100}%` }}
                  />
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

function Field({
  label,
  value,
  change,
  quantity = false,
}: {
  label: string;
  value: string;
  change: (value: string) => void;
  quantity?: boolean;
}) {
  const valid = quantity ? validQuantity(value) : validPrice(value);
  return (
    <label className='block min-w-0 text-sm font-semibold text-ba-body'>
      {label}
      <span className='mt-1.5 flex items-center gap-2 rounded-xl border border-ba-line px-3 py-3 focus-within:border-ba-blue focus-within:ring-2 focus-within:ring-ba-blue-line'>
        <input
          inputMode='decimal'
          autoComplete='off'
          aria-invalid={!valid}
          maxLength={12}
          className='min-w-0 flex-1 text-base tabular-nums text-ba-ink outline-none'
          value={value}
          onChange={e => change(e.target.value)}
        />
        <span className='font-normal text-ba-muted'>
          {quantity ? 'kg' : '₱/kg'}
        </span>
      </span>
      {!valid && (
        <span className='mt-1 block text-sm text-ba-rust'>
          {quantity
            ? 'Enter 0.001 to 999.999 kg, up to 3 decimals.'
            : 'Enter ₱0.01 to ₱9,999.99, up to 2 decimals.'}
        </span>
      )}
    </label>
  );
}

/** Compare a household's usual purchase with a second rice price. */
export default function RicePage() {
  const [kg, setKg] = useState('5');
  const [price, setPrice] = useState('50');
  const [other, setOther] = useState('48');
  const cost = budget(kg, price);
  const alternative = budget(kg, other);
  const difference =
    cost && alternative ? cost.monthly - alternative.monthly : null;
  function reset() {
    setKg('5');
    setPrice('50');
    setOther('48');
  }
  return (
    <main className='grow bg-white'>
      <PageHead
        breadcrumbs={[{ label: 'Data' }, { label: 'Rice' }]}
        title='Rice budget planner'
        description='How much would a different price per kilo change your monthly rice budget?'
      />
      <div className='ba-container grid items-start gap-5 pb-16 lg:grid-cols-2'>
        <Panel
          title='Your weekly purchase'
          action={
            <button
              type='button'
              onClick={reset}
              className='inline-flex items-center gap-1.5 text-sm font-semibold text-ba-blue hover:underline'
            >
              <RotateCcw className='size-4' aria-hidden />
              Reset example
            </button>
          }
          footnote='An average month is 52 weekly purchases divided by 12. Prices and quantities stay in your browser.'
        >
          <p className='text-sm text-ba-muted'>
            Start with the example or enter the prices you see at the market.
          </p>
          <Field label='Rice per week' value={kg} change={setKg} quantity />
          <div className='grid grid-cols-2 gap-3'>
            <Field label='Your price' value={price} change={setPrice} />
            <Field label='Another price' value={other} change={setOther} />
          </div>
          <div
            role='status'
            className='space-y-2 rounded-xl bg-ba-surface p-4 text-sm tabular-nums text-ba-body'
          >
            {cost && (
              <>
                <div>Average monthly cost</div>
                <output
                  aria-label='Average monthly cost'
                  className='block break-words text-3xl font-extrabold text-ba-ink'
                >
                  {peso.format(cost.monthly)}
                </output>
                <p>{peso.format(cost.weekly)} per week</p>
              </>
            )}
            {difference !== null && alternative && (
              <div className='space-y-1 border-t border-ba-line pt-3'>
                <p>
                  At {peso.format(Number(other))}/kg, you’d pay{' '}
                  {peso.format(alternative.monthly)} a month.
                </p>
                <p className='text-base font-bold text-ba-ink'>
                  {difference > 0
                    ? `Save ${peso.format(difference)} a month`
                    : difference < 0
                      ? `Spend ${peso.format(-difference)} more a month`
                      : 'Same monthly cost'}
                </p>
              </div>
            )}
            {difference === null && (
              <p>Check the highlighted fields to compare costs.</p>
            )}
          </div>
        </Panel>
        <PriceComparison kg={kg} />
      </div>
    </main>
  );
}
