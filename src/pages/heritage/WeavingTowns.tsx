import { useState } from 'react';

import { Link } from 'react-router-dom';

import outline from '@/data/geo/aklan-outline.json';
import towns from '@/data/geo/municipality-centroids.json';

import { sources } from './sources';

const stories = [
  {
    name: 'Kalibo',
    title: 'Five weavers, one commission',
    body: 'At La Herminia, Rose Bella S. Regusta, Rosalvie J. Tumaca, Ma. Rowena A. Regusta, Zairel A. Regusta and Rosemarie R. Loveras wove a collection of 20 pieces. Christopher Saligumba prepared the warp. Alan M. Tumbokon designed the pieces and Arlyne M. Tumbokon coordinated the work.',
    source: sources.dfa,
    label: 'DFA · Wondrous Weaves',
  },
  {
    name: 'Banga',
    title: 'Connecting weavers to buyers',
    body: 'In January 2026, the Philippine Information Agency reported that Elizabeth Rasonable supported over 100 weavers across four Aklan towns. She helped them source fibre and earn fair prices. Her workshop supplied 300 to 400 yards of piña-seda a week to buyers in Aklan, Capiz, Iloilo and Manila.',
    source: sources.banga,
    label: 'Philippine Information Agency',
  },
  {
    name: 'Balete',
    title: 'From farm to workshop',
    body: 'In Balete, visitors from the Philippine Fiber Industry Development Authority watched workers extract and dry the fibres by hand. At Raquel’s Piña Cloth Products and Bandiola Piña Weaving they saw how that local supply connects farms to skilled weavers.',
    source: sources.balete,
    label: 'PhilFIDA · Field visit',
  },
];

// Local projection for a town locator. The outline includes municipal waters.
const x = (lon: number) => (lon - 121.7) * 450;
const y = (lat: number) => (12.07 - lat) * 460;
const boundary = outline.geometry.coordinates[0]
  .map(([lon, lat]) => x(lon).toFixed(1) + ',' + y(lat).toFixed(1))
  .join(' ');

export function WeavingTowns() {
  const [story, setStory] = useState(stories[0]);
  return (
    <section id='towns' className='grid gap-8 lg:grid-cols-2 lg:gap-16'>
      <div>
        <h2>Three weaving towns</h2>
        <div className='choices'>
          {stories.map(item => (
            <button
              key={item.name}
              aria-pressed={item === story}
              onClick={() => setStory(item)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div aria-live='polite' className='mt-6'>
          <h3>{story.title}</h3>
          <p>{story.body}</p>
          <div className='flex flex-wrap gap-x-5 gap-y-2 text-sm'>
            <a href={story.source}>{story.label}</a>
            <Link to={'/map?town=' + story.name.toLowerCase()}>
              {story.name} on the map
            </Link>
          </div>
        </div>
      </div>
      <figure className='rounded-2xl bg-ba-surface p-4'>
        <svg
          viewBox='0 0 490 360'
          role='img'
          aria-label={'Aklan town centres with ' + story.name + ' highlighted'}
          className='mx-auto max-h-80 w-full'
        >
          <polygon
            points={boundary}
            fill='var(--color-ba-blue-line)'
            stroke='var(--color-ba-muted)'
            strokeWidth='1.5'
          />
          {towns
            .filter(t => stories.some(s => s.name === t.name))
            .map(t => {
              const active = t.name === story.name;
              return (
                <g
                  key={t.slug}
                  transform={'translate(' + x(t.lon) + ' ' + y(t.lat) + ')'}
                  fill={
                    active ? 'var(--color-ba-blue)' : 'var(--color-ba-body)'
                  }
                >
                  {active && <circle r='16' opacity='.18' />}
                  <circle
                    r={active ? 9 : 6}
                    stroke='var(--color-kapwa-bg-surface)'
                    strokeWidth='2'
                  />
                  <text
                    x='20'
                    y='6'
                    fontSize='20'
                    fontWeight={active ? 800 : 500}
                  >
                    {t.name}
                  </text>
                </g>
              );
            })}
        </svg>
        <figcaption className='text-center text-sm text-ba-muted'>
          Town centres in Aklan’s administrative boundary. Contact workshops
          before visiting.
        </figcaption>
      </figure>
    </section>
  );
}
