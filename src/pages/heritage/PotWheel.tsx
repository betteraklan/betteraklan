import { useState } from 'react';

import { chipClass } from '@/components/site';

const shapes = {
  Planter: { height: 142, rim: 108, body: 95 },
  Jar: { height: 196, rim: 45, body: 113 },
  Bowl: { height: 90, rim: 128, body: 112 },
};

const controls = [
  { key: 'height', label: 'Height', min: 80, max: 210 },
  { key: 'rim', label: 'Rim width', min: 35, max: 132 },
  { key: 'body', label: 'Body width', min: 65, max: 135 },
] as const;

/** A free-form silhouette with a mirrored profile. Dimensions are drawing units. */
export function PotWheel() {
  const [shape, setShape] = useState(shapes.Planter);
  const { rim, body, height } = shape;
  const top = 260 - height;
  const shoulder = top + height * 0.23;
  const foot = body * 0.52;
  const opening = rim < 60 ? 'narrow' : rim > 100 ? 'wide' : 'medium';
  const middle = top + height * 0.48;
  const profile = `M ${-rim} ${top}
    C ${-rim} ${top + 16} ${-body} ${shoulder} ${-body} ${middle}
    Q ${-body} 236 ${-foot} 260
    Q 0 278 ${foot} 260
    Q ${body} 236 ${body} ${middle}
    C ${body} ${shoulder} ${rim} ${top + 16} ${rim} ${top} Z`;
  return (
    <section
      id='wheel'
      className='grid scroll-mt-28 items-center gap-8 rounded-3xl bg-ba-warm p-5 md:grid-cols-2 md:p-10 lg:gap-16'
    >
      <div className='md:order-2'>
        <h2 className='font-serif text-4xl tracking-tight text-ba-navy md:text-5xl'>
          Shape a pot
        </h2>
        <p className='my-4'>
          Choose a starting shape and adjust its proportions. Try narrowing the
          rim of a bowl, then raising its sides. These drawings illustrate
          shapes you can make on a wheel.
        </p>
        <div className='flex flex-wrap gap-2'>
          {Object.entries(shapes).map(([name, preset]) => {
            const active = controls.every(
              ({ key }) => shape[key] === preset[key]
            );
            return (
              <button
                key={name}
                aria-pressed={active}
                className={chipClass(active)}
                onClick={() => setShape(preset)}
              >
                {name}
              </button>
            );
          })}
        </div>
        <div className='my-5 space-y-2'>
          {controls.map(({ key, label, min, max }) => (
            <label
              key={key}
              className='grid grid-cols-[6.5rem_1fr] items-center gap-3 text-sm font-semibold'
            >
              {label}
              <input
                type='range'
                className='h-10 w-full min-w-0 cursor-pointer accent-ba-rust'
                min={min}
                max={max}
                value={shape[key]}
                aria-valuetext={
                  Math.round((100 * (shape[key] - min)) / (max - min)) +
                  '% of range'
                }
                onChange={e =>
                  setShape({ ...shape, [key]: e.target.valueAsNumber })
                }
              />
            </label>
          ))}
        </div>
        <button
          className='font-semibold text-ba-blue hover:underline'
          onClick={() => setShape(shapes.Planter)}
        >
          Reset shape
        </button>
      </div>
      <svg
        viewBox='-180 0 360 316'
        className='w-full'
        role='img'
        aria-label={`Clay pot with a ${opening} opening, ${height > 165 ? 'tall' : height < 115 ? 'low' : 'medium-height'} sides and a ${body > 100 ? 'broad' : 'slim'} body`}
      >
        <defs>
          <linearGradient id='clay'>
            <stop stopColor='var(--color-ba-rust)' />
            <stop
              offset='.28'
              stopColor='var(--color-ba-gold)'
              stopOpacity='.6'
            />
            <stop
              offset='.64'
              stopColor='var(--color-ba-rust)'
              stopOpacity='.5'
            />
            <stop
              offset='1'
              stopColor='var(--color-ba-navy)'
              stopOpacity='.55'
            />
          </linearGradient>
          <clipPath id='pot-wall'>
            <path d={profile} />
          </clipPath>
        </defs>
        <ellipse cy='278' rx='159' ry='25' fill='var(--color-ba-navy)' />
        <ellipse cy='267' rx='159' ry='26' fill='var(--color-ba-body)' />
        <ellipse
          cy='267'
          rx='137'
          ry='20'
          fill='none'
          stroke='var(--color-ba-muted)'
        />
        <path d={profile} fill='var(--color-ba-rust)' />
        <path d={profile} fill='url(#clay)' />
        <g
          clipPath='url(#pot-wall)'
          fill='none'
          stroke='var(--color-ba-warm)'
          opacity='.23'
        >
          {Array.from({ length: 30 }, (_, i) => (
            <path key={i} d={`M-142 ${top + i * 7} q142 32 284 0`} />
          ))}
        </g>
        <ellipse
          cy={top}
          rx={rim}
          ry={rim * 0.15}
          stroke='var(--color-ba-rust)'
          strokeWidth='9'
          fill='var(--color-ba-navy-deep)'
        />
        <ellipse
          cy={top - 2}
          rx={rim}
          ry={rim * 0.15}
          stroke='var(--color-ba-warm)'
          strokeOpacity='.5'
          strokeWidth='3'
          fill='none'
        />
      </svg>
    </section>
  );
}
