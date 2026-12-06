import { SegmentedSwitch } from '@/components/data-display/DataBlocks';

import { Hazard, hazards } from './hazards';

export function HazardControls({
  value,
  onChange,
}: {
  value: Hazard;
  onChange: (next: Hazard) => void;
}) {
  const layer = value === 'off' ? null : hazards[value];

  return (
    <section
      aria-labelledby='hazard-title'
      className='flex flex-col gap-2 text-[13px] leading-5 text-ba-body'
    >
      <h2 id='hazard-title' className='text-[14px] font-bold text-ba-ink'>
        Hazard susceptibility
      </h2>
      <SegmentedSwitch<Hazard>
        label='Hazard susceptibility'
        className='[&>button]:flex-1'
        value={value}
        onChange={onChange}
        options={[
          { value: 'off', label: 'Off' },
          { value: 'flood', label: 'Flood' },
          { value: 'landslide', label: 'Landslide' },
        ]}
      />
      {layer && (
        <div className='space-y-2 rounded-xl border border-ba-line p-3'>
          <h3 className='font-semibold text-ba-ink'>
            {layer.label} susceptibility
          </h3>
          <ul className='flex flex-wrap gap-x-3 gap-y-1'>
            {Object.entries(layer.legend).map(([label, color]) => (
              <li key={label} className='flex items-start gap-1.5'>
                <span
                  className='mt-1 size-3 shrink-0 rounded-sm ring-1 ring-ba-line'
                  style={{ backgroundColor: color }}
                  aria-hidden
                />
                {label}
              </li>
            ))}
          </ul>
          <p>
            The dark line marks Aklan’s approximate land boundary. For planning
            only. This map does not show current conditions. Blank areas may
            lack data. A low rating does not guarantee safety.
          </p>
          <a
            className='font-semibold text-ba-blue hover:underline'
            href={layer.source + '/0'}
            target='_blank'
            rel='noopener noreferrer'
          >
            DENR–MGB layer details
          </a>
        </div>
      )}
    </section>
  );
}
