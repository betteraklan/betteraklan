import { useState } from 'react';

import { sources } from './sources';

const weaves = [
  {
    name: 'Plain',
    description:
      'A crosswise thread passes over one lengthwise thread and under the next. The next row reverses the order.',
  },
  {
    name: 'Ringgue',
    description:
      'Look for a contrast between densely woven areas and open spaces that let light through. Some sources spell it ringue.',
  },
  {
    name: 'Tablero',
    description:
      'Look for checks across the cloth. The squares repeat along both the length and the width.',
  },
  {
    name: 'Pili',
    description:
      'The weaver inserts extra weft threads to build a motif while weaving. This inlay is also called suksok or suksuk.',
  },
];

const warp = Array.from({ length: 14 }, (_, i) => i);

function PlainLoom() {
  const [rows, setRows] = useState(0);
  return (
    <div>
      <h3>Try a plain weave</h3>
      <p>
        Pass the shuttle to add a blue weft row. Watch which gold warp threads
        come to the front. This model simplifies the motion of a handloom.
      </p>
      <svg
        className='w-full rounded-xl bg-ba-warm'
        viewBox='0 0 320 184'
        role='img'
        aria-label={
          'Plain weave with ' +
          rows +
          ' crosswise rows and 14 lengthwise threads'
        }
      >
        {warp.map(i => (
          <path
            key={i}
            d={'M' + (30 + i * 20) + ' 0v184'}
            stroke='var(--color-ba-gold)'
            strokeWidth='8'
          />
        ))}
        {Array.from({ length: rows }, (_, row) => (
          <g key={row} transform={'translate(0 ' + (162 - row * 20) + ')'}>
            <path
              d='M15 0H305'
              stroke='var(--color-ba-navy-card)'
              strokeWidth='10'
              strokeLinecap='round'
            />
            {warp
              .filter(i => (i + row) % 2 === 0)
              .map(i => (
                <path
                  key={i}
                  d={'M' + (30 + i * 20) + ' -7v14'}
                  stroke='var(--color-ba-gold)'
                  strokeWidth='8'
                />
              ))}
          </g>
        ))}
      </svg>
      <div className='mt-4 flex flex-wrap items-center gap-4'>
        <button
          className='action'
          disabled={rows === 8}
          onClick={() => setRows(n => n + 1)}
        >
          Pass shuttle
        </button>
        <button
          className='font-semibold text-ba-blue'
          disabled={!rows}
          onClick={() => setRows(0)}
        >
          Reset loom
        </button>
        <span className='text-sm' role='status'>
          {rows} of 8 rows
        </span>
      </div>
    </div>
  );
}

export function Loom() {
  const [weave, setWeave] = useState(weaves[0]);
  const [zoom, setZoom] = useState(false);
  return (
    <section id='loom'>
      <h2>Look closely at the weave</h2>
      <div className='grid gap-10 lg:grid-cols-2 lg:gap-16'>
        <PlainLoom />
        <div>
          <h3>Four ways to weave</h3>
          <div className='choices mt-4'>
            {weaves.map(item => (
              <button
                key={item.name}
                aria-pressed={weave === item}
                onClick={() => setWeave(item)}
              >
                {item.name}
              </button>
            ))}
          </div>
          <p className='sm:min-h-20' aria-live='polite'>
            {weave.description}
          </p>
          <button
            className='relative block w-full overflow-hidden rounded-xl'
            onClick={() => setZoom(!zoom)}
          >
            <img
              className={
                'aspect-[2/1] w-full object-cover ' +
                (zoom ? 'scale-[2.5]' : '')
              }
              src='/images/pina/balete.webp'
              loading='lazy'
              alt=''
              width='1600'
              height='1205'
            />
            <span className='absolute right-3 bottom-3 rounded-full bg-kapwa-bg-surface px-4 py-2 text-sm font-semibold'>
              {zoom ? 'Reset zoom' : 'Magnify cloth'}
            </span>
          </button>
          <p className='text-sm text-ba-muted'>
            Violet patterns on piña cloth from Raquel Eliserio, Balete. The
            photo stays the same as you explore the terms.{' '}
            <a href={sources.patterns}>Weave names (PDF)</a> ·{' '}
            <a href={sources.dfa}>DFA textile exhibit</a>
          </p>
        </div>
      </div>
    </section>
  );
}
