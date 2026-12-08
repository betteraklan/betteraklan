import { Link } from 'react-router-dom';

import { PlayIcon } from 'lucide-react';

import { SEO } from '@/components/layout/SEO';
import { Breadcrumbs } from '@/components/site';
import { YouTubeFacade } from '@/components/ui/YouTubeFacade';

import { config } from '@/lib/lguConfig';

import { photos, photoCredit } from '@/data/photos';
import { bayangan } from '@/data/tourism/bayangan';

import { BayanganProcess } from './BayanganProcess';
import { PotWheel } from './PotWheel';

const province = 'https://aklan.gov.ph/tourism/lezo/';
const municipality = 'https://lezo.gov.ph/profile/';
const film = 'Od6JGxINupo';
const heading =
  'mb-5 font-serif text-4xl leading-tight tracking-tight text-ba-navy md:text-5xl';
const link = 'font-semibold text-ba-blue hover:underline';

function DrewFeature() {
  return (
    <section
      id='drew'
      className='grid scroll-mt-28 items-center gap-7 lg:grid-cols-[1fr_1.45fr] lg:gap-16'
    >
      <div>
        <h2 className={heading}>Biyahe ni Drew in Lezo</h2>
        <p>
          Watch a potter steady the wall of a large pot with one hand inside and
          a tool pressed against the outside. Drew Arellano meets the makers of
          Bayangan Village in this GMA Public Affairs segment.
        </p>
        <p className='mt-3 text-sm text-ba-muted'>
          Published 10 November 2025 · GMA Public Affairs
        </p>
        <div className='mt-5 flex flex-wrap gap-x-5 gap-y-2'>
          <a className={link} href={'https://www.youtube.com/watch?v=' + film}>
            Watch on YouTube
          </a>
          <a
            className={link}
            href='https://www.youtube.com/watch?v=sADQG_COLhE'
          >
            Full Aklan episode
          </a>
        </div>
      </div>
      <YouTubeFacade
        videoId={film}
        title='Industriya ng pagpapaso sa Lezo, Aklan, silipin'
        subtitle='Biyahe ni Drew'
      />
    </section>
  );
}

function VisitLezo() {
  const church = photos['lezo-2'];
  return (
    <section
      id='visit'
      className='grid scroll-mt-28 items-center gap-8 lg:grid-cols-2 lg:gap-16'
    >
      <figure>
        <img
          className='aspect-[3/2] w-full rounded-2xl object-cover'
          loading='lazy'
          src={church.src}
          srcSet={church.srcSet}
          sizes='(min-width: 1024px) 560px, 100vw'
          alt={church.title}
        />
        <figcaption className='mt-2 text-sm text-ba-muted'>
          Lezo Church · {photoCredit(church)}
        </figcaption>
      </figure>
      <div>
        <h2 className={heading}>Visiting Lezo</h2>
        <p>
          The{' '}
          <a href={province} className={link}>
            provincial tourism guide
          </a>{' '}
          describes a pottery beside the church near Lezo Plaza. Ask the potters
          before watching, taking photographs or trying the wheel. Confirm
          workshop availability and prices directly with the maker.
        </p>
        <h3 className='mt-6 mb-2 text-xl font-bold'>The Bayangan Festival</h3>
        <p>
          On Lezo’s foundation day, the movements of pot making become a street
          dance in the Poblacion. The province lists 6 July. Check the{' '}
          <a className={link} href='https://lezo.gov.ph/'>
            municipal announcements
          </a>{' '}
          for this year’s programme.
        </p>
        <div className='mt-5 flex flex-wrap gap-5'>
          {config.features.tourism && (
            <Link className={link} to='/tourism/lezo'>
              Explore Lezo
            </Link>
          )}
          {config.features.map && (
            <Link className={link} to='/map?town=lezo'>
              Lezo on the map
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

/** A local craft guide linked from Lezo’s existing pottery workshop listing. */
export default function BayanganPage() {
  const trail = config.features.tourism
    ? [
        { label: 'Tourism', href: '/tourism' },
        { label: 'Lezo', href: '/tourism/lezo' },
      ]
    : [];
  return (
    <main className='grow bg-kapwa-bg-surface text-ba-body'>
      <SEO
        title='Bayangan Village pottery in Lezo, Aklan'
        description='Meet the potters of Lezo through Biyahe ni Drew, follow the red clay from river to kiln and try shaping a pot.'
        ogImage='/images/bayangan/lezo-pottery.webp'
        ogType='article'
        breadcrumbs={[
          { name: 'Home', url: '/' },
          ...trail.map(({ label, href }) => ({ name: label, url: href })),
          { name: 'Bayangan Village', url: bayangan.path },
        ]}
      />
      <div className='ba-container pt-6 pb-20 text-base leading-7'>
        <Breadcrumbs items={[...trail, { label: 'Bayangan Village' }]} />
        <div className='mt-5 space-y-14 md:space-y-20'>
          <header className='grid overflow-hidden rounded-3xl bg-ba-warm md:grid-cols-[1.35fr_1fr]'>
            <div className='flex flex-col items-start justify-center px-6 py-9 sm:p-10 lg:p-16'>
              <p className='mb-4 font-bold text-ba-rust'>Lezo, Aklan</p>
              <h1 className='font-serif text-[clamp(2.6rem,6.4vw,5.8rem)] leading-[0.98] tracking-tight text-ba-navy'>
                Bayangan Village
              </h1>
              <p className='my-6 max-w-lg text-lg leading-relaxed'>
                In Lezo, a <i lang='akl'>bayangan</i> is a potter’s wheel. In
                Bayangan Village, potters turn the red clay of the Aklan River
                into pots and jars for a living.
              </p>
              <div className='flex flex-wrap items-center gap-x-6 gap-y-4'>
                <a
                  href='#drew'
                  className='inline-flex items-center gap-2 rounded-full bg-ba-rust px-5 py-3 font-semibold text-kapwa-text-inverse hover:underline'
                >
                  <PlayIcon size={17} aria-hidden fill='currentColor' />
                  Watch Biyahe ni Drew
                </a>
                <a className={link} href='#wheel'>
                  Shape a pot
                </a>
              </div>
            </div>
            <figure className='relative'>
              <img
                src='/images/bayangan/lezo-pottery.webp'
                fetchPriority='high'
                alt='A Lezo potter wearing a woven hat trims a clay piece by hand'
                width='706'
                height='1024'
                className='aspect-[5/6] max-h-[580px] w-full object-cover object-[center_40%] md:h-full'
              />
              <figcaption className='absolute right-3 bottom-3 rounded-lg bg-ba-navy-deep/85 px-3 py-1 text-xs text-kapwa-text-inverse'>
                <a
                  className='underline'
                  href='https://www.flickr.com/photos/rdexter/4982658103/'
                >
                  Lezo Pottery · Ree Dexter
                </a>{' '}
                ·{' '}
                <a
                  className='underline'
                  href='https://creativecommons.org/licenses/by/3.0/'
                >
                  CC BY 3.0
                </a>{' '}
                · WebP crop
              </figcaption>
            </figure>
          </header>
          <DrewFeature />
          <BayanganProcess />
          <PotWheel />
          <VisitLezo />
          <p className='border-t border-ba-line pt-6 text-sm text-ba-muted'>
            Local history and visitor information from the{' '}
            <a className={link} href={municipality}>
              Municipality of Lezo
            </a>{' '}
            and the{' '}
            <a className={link} href={province}>
              Province of Aklan
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
