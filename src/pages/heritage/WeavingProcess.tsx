import { useState } from 'react';

import { sources } from './sources';

const steps = [
  [
    'Pag-kigui',
    'Scrape a pineapple leaf to separate the coarse bastos and the finer liniwan fibres.',
    'Kayurin ang dahon ng pinya para ihiwalay ang magaspang na hiblang bastos at ang pinong hiblang liniwan.',
  ],
  [
    'Kagus',
    'Wash the extracted strands and leave them to dry.',
    'Hugasan ang mga hibla at patuyuin.',
  ],
  [
    'Tinagak',
    'Knot short fibres end to end to make a continuous thread called tinagak.',
    'Pagdugtungin ang mga hibla sa pamamagitan ng pagbubuhol upang makabuo ng mahabang sinulid na tinagak.',
  ],
  [
    'Pag-timbang',
    'Weigh the thread. Weavers traditionally used old coins as weights.',
    'Timbangin ang sinulid. Lumang barya ang tradisyonal na panimbang.',
  ],
  [
    'Pagsab-ong',
    'Arrange the lengthwise threads, or warp, on a wheel called a sab-ongan.',
    'Ihanda ang mga sinulid na pahaba sa gulong na tinatawag na sab-ongan.',
  ],
  [
    'Pag-talinyas',
    'Wind thread onto a bobbin for the shuttle.',
    'Ipulupot ang sinulid sa bobina.',
  ],
  [
    'Haboe',
    'Weave by passing the crosswise thread, or weft, through the warp.',
    'Ihabi ang sinulid na pahalang sa pagitan ng mga sinulid na pahaba.',
  ],
];

export function WeavingProcess() {
  const [filipino, setFilipino] = useState(false);
  return (
    <section
      id='process'
      className='grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16'
    >
      <div>
        <h2>From leaf to cloth</h2>
        <p>
          Follow the work through seven Akeanon terms. Choose a language for the
          explanations.
        </p>
        <div className='choices'>
          <button aria-pressed={!filipino} onClick={() => setFilipino(false)}>
            English
          </button>
          <button aria-pressed={filipino} onClick={() => setFilipino(true)}>
            Filipino
          </button>
        </div>
        <img
          className='mt-6 aspect-[3/2] w-full rounded-2xl object-cover'
          src='/images/pina/thread.webp'
          alt='A hand lifts one fine thread over the loom in Kalibo'
          width='960'
          height='667'
          loading='lazy'
        />
        <p className='text-sm'>
          Terms from the{' '}
          <a href={sources.process}>Aklan Piña application (PDF, pp. 22–24)</a>.
          Explanations by BetterAklan.
        </p>
      </div>
      <ol className='list-decimal pl-6 marker:text-ba-muted'>
        {steps.map(([term, en, fil]) => (
          <li key={term} className='border-t border-ba-line py-3 pl-2'>
            <strong className='mr-2' lang='akl'>
              {term}
            </strong>
            <span lang={filipino ? 'fil' : 'en'}>{filipino ? fil : en}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
