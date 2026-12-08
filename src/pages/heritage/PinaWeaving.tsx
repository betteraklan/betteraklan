import { PlayIcon, ArrowDownIcon } from 'lucide-react';

import { SEO } from '@/components/layout/SEO';
import { Breadcrumbs } from '@/components/site';
import { YouTubeFacade } from '@/components/ui/YouTubeFacade';

import { BuyingPina } from './BuyingPina';
import { Loom } from './Loom';
import { WeavingProcess } from './WeavingProcess';
import { WeavingTowns } from './WeavingTowns';
import { sources } from './sources';
import './pina.css';

const films = [
  {
    id: '3tnyh9sN7bI',
    title: 'Aklan piña handloom weaving',
    publisher: 'UNESCO',
  },
  {
    id: 'kWdyNd9N43c',
    title: 'Piña weaving in the Philippines',
    publisher: 'UNESCO ICHCAP',
  },
];

const milestones = [
  [
    'Spanish colonial period',
    'Weavers in Aklan began making cloth from pineapple leaves. The fine fabric found a place in Filipino formal dress.',
    sources.register,
    'IPOPHL',
  ],
  [
    '2006',
    'The Aklan Quality Seal gave local producers a way to identify their work.',
    sources.register,
    'IPOPHL',
  ],
  [
    '2023',
    'UNESCO added Aklan piña handloom weaving to the Representative List of the Intangible Cultural Heritage of Humanity.',
    sources.unesco,
    'UNESCO',
  ],
  [
    '2024',
    'The National Museum of the Philippines brought historic and contemporary piña garments to UNESCO headquarters in Paris.',
    sources.museum,
    'National Museum',
  ],
  [
    '2025',
    'On 15 August, the Philippines registered Aklan Piña as a geographical indication, linking the cloth’s reputation to its place of origin.',
    sources.register,
    'IPOPHL register',
  ],
];

function History() {
  return (
    <section
      id='history'
      className='grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-20'
    >
      <div>
        <h2>How Aklan became known for piña</h2>
        <p>
          Red Spanish pineapples thrive in Aklan’s soil and climate. Turning
          their fibres into cloth takes many hands. One person may prepare the
          threads for a loom while several others share the weaving of a single
          order.
        </p>
        <p>
          Families teach these skills at home. Schools of Living Traditions
          bring them to new learners. The Philippine intellectual property
          office credits that knowledge and the local fibre for Aklan’s place as
          <a href={sources.register}>
            the country’s leading producer of pineapple fabric
          </a>
          .
        </p>
        <a href={sources.unesco}>Read about how weavers teach the craft</a>
      </div>
      <ol>
        {milestones.map(([year, text, url, name]) => (
          <li
            className='grid gap-1 border-t border-ba-line py-4 sm:grid-cols-[7rem_1fr] sm:gap-5'
            key={year}
          >
            <strong className='text-ba-rust'>{year}</strong>
            <span>
              {text}{' '}
              <a className='text-sm' href={url}>
                {name}
              </a>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Films() {
  return (
    <section id='films'>
      <h2>Watch the weavers at work</h2>
      <div className='grid gap-7 md:grid-cols-2'>
        {films.map(film => (
          <div key={film.id}>
            <YouTubeFacade
              videoId={film.id}
              title={film.title}
              subtitle={film.publisher}
            />
            <a
              className='mt-4 inline-block'
              href={'https://www.youtube.com/watch?v=' + film.id}
            >
              Watch on YouTube · {film.publisher}
            </a>
          </div>
        ))}
      </div>
      <p className='text-sm'>
        The players load from YouTube when you press play.{' '}
        <a href='https://ich.unesco.org/en/video/66596'>
          View the UNESCO film archive
        </a>
      </p>
    </section>
  );
}

const credits = [
  ['Hands at the loom', 'Pinya_Weaving.jpg', 'Mhlayson'],
  ['Thread detail', 'Pineapple_Fiber_Weaving_in_Aklan.jpg', 'Mhlayson'],
  [
    'Balete cloth',
    'Pi%C3%B1a_fibre_Balete_Aklan_Raquel_Eliserio_violetH.jpg',
    'Valenzuela400',
  ],
  ['Barong', 'Pi%C3%B1a_Barong_tagalog_AklanA.jpg', 'Valenzuela400'],
  ['Fan', 'Pi%C3%B1a_Hand_fan_Aklan_woodenE.jpg', 'Valenzuela400'],
  [
    'Banga display',
    'Banga_Aklan_State_University_Pi%C3%B1a_Resource_center_natural_fibre5.jpg',
    'Valenzuela400',
  ],
];

export default function PinaWeaving() {
  return (
    <main className='pina grow bg-kapwa-bg-surface text-ba-ink'>
      <SEO
        title='Aklan piña weaving'
        description='See how Aklanon weavers turn pineapple leaves into cloth. Watch UNESCO films, try a handloom model and estimate the cost of fabric.'
        ogImage='/images/pina/kalibo.webp'
        ogType='article'
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'About Aklan', url: '/about-aklan' },
          { name: 'Piña weaving', url: '/heritage/pina-weaving' },
        ]}
      />
      <div className='ba-container pt-6 pb-16'>
        <Breadcrumbs
          items={[
            { label: 'About Aklan', href: '/about-aklan' },
            { label: 'Piña weaving' },
          ]}
        />
        <header className='mt-5 grid overflow-hidden rounded-3xl bg-ba-warm lg:grid-cols-[45fr_55fr]'>
          <div className='flex flex-col items-start justify-center px-6 py-9 md:p-12'>
            <h1 className='font-serif text-[clamp(3.1rem,5.6vw,5.3rem)] leading-[0.98] tracking-tight text-ba-navy'>
              Aklan piña weaving
            </h1>
            <p className='my-6 max-w-lg text-lg leading-relaxed'>
              Inside a pineapple leaf are strands fine enough to weave a sheer
              barong. Meet the Aklanon families who turn them into cloth and
              pass the craft on.
            </p>
            <div className='flex flex-wrap items-center gap-x-6 gap-y-4'>
              <a className='action' href='#films'>
                <PlayIcon size={17} fill='currentColor' aria-hidden />
                Watch the films
              </a>
              <a href='#loom' className='inline-flex items-center gap-2'>
                Try the loom <ArrowDownIcon size={17} aria-hidden />
              </a>
            </div>
          </div>
          <figure className='relative min-h-60'>
            <img
              className='absolute inset-0 size-full object-cover'
              src='/images/pina/kalibo.webp'
              alt='A weaver’s hands guiding pineapple fibre at a loom in Kalibo'
              width='1067'
              height='711'
              fetchPriority='high'
            />
            <figcaption className='absolute right-3 bottom-3 rounded-lg bg-ba-navy-deep/80 px-3 py-1 text-xs text-kapwa-text-inverse'>
              Kalibo ·{' '}
              <a href='#credits' className='text-kapwa-text-inverse!'>
                Mhlayson
              </a>
            </figcaption>
          </figure>
        </header>
        <nav
          aria-label='Guide sections'
          className='flex flex-wrap gap-x-7 gap-y-3 border-b border-ba-line py-5 text-sm'
        >
          {Object.entries({
            history: 'History',
            towns: 'Weaving towns',
            process: 'Leaf to cloth',
            loom: 'Weaves',
            buy: 'Buying piña',
            films: 'Films',
            credits: 'Photo credits',
          }).map(([id, label]) => (
            <a key={id} href={'#' + id}>
              {label}
            </a>
          ))}
        </nav>
        <History />
        <WeavingTowns />
        <WeavingProcess />
        <Loom />
        <BuyingPina />
        <Films />
        <section id='credits'>
          <h2>Photo credits</h2>
          <p>
            Photographs from Wikimedia Commons, resized, converted to WebP and
            cropped for display. Each remains under{' '}
            <a href='https://creativecommons.org/licenses/by-sa/4.0/'>
              CC BY-SA 4.0
            </a>
            .
          </p>
          <ul className='grid gap-2 sm:grid-cols-2 lg:grid-cols-3'>
            {credits.map(([title, file, author]) => (
              <li key={file}>
                <a href={'https://commons.wikimedia.org/wiki/File:' + file}>
                  {title}
                </a>{' '}
                · {author}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
