import { useState } from 'react';

import { formatPeso } from '@/lib/format';

import { Unit, estimateCloth } from './estimateCloth';
import { sources } from './sources';

function Quote() {
  const [length, setLength] = useState('');
  const [price, setPrice] = useState('');
  const [unit, setUnit] = useState<Unit>('m');
  const [quotedUnit, setQuotedUnit] = useState<Unit>('m');
  const total = estimateCloth(length, unit, price, quotedUnit);
  return (
    <div className='rounded-2xl bg-ba-warm p-5 sm:p-8'>
      <h3>Estimate your cloth cost</h3>
      <p>
        Ask for a price at the width you need. Enter the length and the seller’s
        rate per metre or yard.
      </p>
      <div className='grid grid-cols-[minmax(0,1fr)_7rem] gap-4 text-sm font-semibold'>
        <label>
          Cloth length
          <input
            inputMode='decimal'
            value={length}
            onChange={e => setLength(e.target.value)}
          />
        </label>
        <label>
          Length unit
          <select value={unit} onChange={e => setUnit(e.target.value as Unit)}>
            <option value='m'>Metres</option>
            <option value='yd'>Yards</option>
          </select>
        </label>
        <label>
          Quoted price (₱)
          <input
            inputMode='decimal'
            value={price}
            onChange={e => setPrice(e.target.value)}
          />
        </label>
        <label>
          Price per
          <select
            value={quotedUnit}
            onChange={e => setQuotedUnit(e.target.value as Unit)}
          >
            <option value='m'>Metre</option>
            <option value='yd'>Yard</option>
          </select>
        </label>
      </div>
      <div className='mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ba-line pt-5'>
        <output className='break-words'>
          {total === null ? (
            price && length ? (
              'Use positive numbers without commas. Enter up to 5 digits and 3 decimal places for length, or 8 digits and 2 decimal places for price.'
            ) : (
              'Enter both values to see an estimate.'
            )
          ) : (
            <strong className='text-2xl'>{formatPeso(total)}</strong>
          )}
        </output>
        <button
          className='font-semibold text-ba-blue'
          onClick={() => {
            setLength('');
            setPrice('');
            setUnit('m');
            setQuotedUnit('m');
          }}
        >
          Clear quote
        </button>
      </div>
      <p className='text-sm text-ba-muted'>
        1 yard = 0.9144 metres. Estimate covers fabric only. Ask separately
        about tailoring, embroidery and delivery.
      </p>
    </div>
  );
}

const gallery = [
  ['barong', 'A piña barong with embroidered panels', 'A formal barong'],
  ['fan', 'A folding piña fan with wooden ribs', 'A hand fan from Balete'],
  [
    'banga',
    'A stall with light-coloured garments and a Banga sign',
    'Banga cloth at a craft fair',
  ],
];

export function BuyingPina() {
  return (
    <section id='buy'>
      <h2>Buying piña in Aklan</h2>
      <div className='mb-8 grid grid-cols-3 gap-3 sm:gap-6'>
        {gallery.map(([id, alt, caption]) => (
          <figure key={id}>
            <img
              className='aspect-[4/3] w-full rounded-xl object-cover'
              loading='lazy'
              src={'/images/pina/' + id + '.webp'}
              alt={alt}
            />
            <figcaption className='mt-2 text-sm text-ba-muted'>
              {caption}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className='grid gap-8 lg:grid-cols-2 lg:gap-16'>
        <div>
          <h3>What fibres are in the cloth?</h3>
          <p>
            Ask about both directions of thread. Pure piña uses pineapple fibre
            for the warp and weft. Piña-seda combines pineapple fibre with silk.
            Makers also work with abaca and cotton.
          </p>
          <h3>Who made it, and where?</h3>
          <p>
            Ask the seller for the workshop, town and fibre composition in
            writing. If the cloth carries the Aklan Piña geographical
            indication, ask for documentation. The registered description
            includes natural fibre blends.
          </p>
          <p>
            UNESCO recognises the weaving tradition. Its inscription cannot
            authenticate a particular garment.
          </p>
          <a href={sources.register}>
            Look up Aklan Piña in the IPOPHL register
          </a>
        </div>
        <Quote />
      </div>
    </section>
  );
}
