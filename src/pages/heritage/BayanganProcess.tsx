import { useState } from 'react';

import { chipClass } from '@/components/site';

const stages = [
  [
    'Pagmasa',
    'The potter kneads the clay by hand, much like working bread dough.',
    'Minamasa ng magpapalayok ang luwad na parang masa ng tinapay.',
  ],
  [
    'Pagbuyo',
    'The potter divides the clay into balls, setting aside a portion for each piece.',
    'Hinahati at binibilog ang luwad para sa bawat gagawing palayok.',
  ],
  [
    'Pagbayang',
    'The potter centres the clay on the wheel. As the wheel turns, the potter draws the walls up and uses a smooth cloth called a gihit to stretch the clay.',
    'Inilalagay ng magpapalayok ang luwad sa gitna ng gulong. Habang umiikot ito, hinuhubog ang gilid ng palayok gamit ang makinis na telang tinatawag na gihit.',
  ],
  [
    'Pagpamaea ag pagbun-ag',
    'Air and sunlight dry the newly shaped pieces. The weather helps determine when they are ready.',
    'Pinatutuyo sa hangin at araw ang mga bagong hubog na palayok. Nakasalalay sa panahon ang tagal ng pagpapatuyo.',
  ],
  [
    'Pagkamada',
    'The potters arrange dry pieces for firing, leaving room between them so the heat can reach each pot.',
    'Inaayos ang mga tuyong palayok nang may pagitan para umabot ang init sa bawat isa.',
  ],
  [
    'Pagpagba',
    'Firing hardens the clay. In Lezo, potters describe warming pieces gradually in a pugon, or kiln, to avoid cracks.',
    'Pinatitigas ng init ang luwad. Sa Lezo, unti-unting pinaiinit sa pugon ang mga palayok para hindi mabitak.',
  ],
];

/** Uses Lezo terms from the interviews, with editorial English and Filipino explanations. */
export function BayanganProcess() {
  const [filipino, setFilipino] = useState(false);
  return (
    <section className='grid gap-6 border-t border-ba-line pt-12 lg:grid-cols-[2fr_3fr] lg:gap-16'>
      <div>
        <h2 className='mb-5 font-serif text-4xl tracking-tight text-ba-navy md:text-5xl'>
          From clay to kiln
        </h2>
        <p>
          A potter in Lezo is a <i lang='akl'>manugbayang</i>. In interviews
          with Aklan State University researchers, one potter described the care
          she takes to centre each ball of clay. Even a slight shift can leave a
          pot lopsided.
        </p>
        <p className='my-4'>
          Follow six parts of the process in the potters’ own vocabulary.
        </p>
        <div className='flex gap-2'>
          {['English', 'Filipino'].map(language => {
            const isFil = language === 'Filipino';
            return (
              <button
                key={language}
                className={chipClass(filipino === isFil)}
                aria-pressed={filipino === isFil}
                onClick={() => setFilipino(isFil)}
              >
                {language}
              </button>
            );
          })}
        </div>
        <a
          className='mt-5 inline-block text-sm font-semibold text-ba-blue hover:underline'
          href='https://etcor.org/storage/Journals/INJENI%20Vol.%20I%283%29%2C%2029-48.pdf#page=16'
        >
          Read Geronimo and Sumanga’s study (PDF, pp. 43–45)
        </a>
      </div>
      <ol className='divide-y divide-ba-line'>
        {stages.map(([name, en, fil], index) => (
          <li key={name} className='flex gap-4 py-4 first:pt-0'>
            <span className='font-serif text-2xl text-ba-rust' aria-hidden>
              {index + 1}
            </span>
            <div>
              <h3 className='font-bold text-ba-ink' lang='akl'>
                {name}
              </h3>
              <p lang={filipino ? 'fil' : 'en'}>{filipino ? fil : en}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
