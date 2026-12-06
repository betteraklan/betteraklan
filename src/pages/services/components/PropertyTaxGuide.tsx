import { useState } from 'react';

import { ExternalLinkIcon, GlobeIcon } from 'lucide-react';

import { buttonPrimary } from '@/components/site';
import { cn } from '@/lib/utils';

import { DetailCard } from './DetailCard';

const checklist = [
  'Access to your email for a six-digit verification code',
  'Tax declaration number exactly as shown on your latest AF 56 receipt or tax declaration',
  'Full name and address of the payee',
];

/** Guide existing ledger holders to provincial billing without collecting their details. */
export function PropertyTaxGuide() {
  const [ready, setReady] = useState(() => checklist.map(() => false));
  return (
    <DetailCard title='Pay online through the province' icon={GlobeIcon}>
      <div
        role='region'
        aria-label='Online property tax payment'
        className='flex flex-col gap-4 text-[15px] leading-[22px] text-ba-body'
      >
        <p>
          Online billing is for property owners with an{' '}
          <strong>existing ledger</strong> at the Aklan Provincial Treasurer’s
          Office. If you’re unsure, check with the office first.
        </p>
        <fieldset className='min-w-0 rounded-xl bg-ba-surface px-4 pb-2'>
          <legend className='float-left flex w-full flex-wrap items-center justify-between gap-1 py-3'>
            <span className='font-bold text-ba-ink'>What to have ready</span>
            <output className='text-sm font-semibold text-ba-blue'>
              {ready.filter(Boolean).length} of {checklist.length} ready
            </output>
          </legend>
          {checklist.map((item, index) => (
            <label
              key={item}
              className='clear-both flex min-h-11 cursor-pointer items-start gap-3 border-t border-ba-line py-3'
            >
              <input
                type='checkbox'
                className='mt-0.5 size-[18px] shrink-0 accent-ba-blue'
                checked={ready[index]}
                onChange={() =>
                  setReady(prev =>
                    prev.map((value, i) => (i === index ? !value : value))
                  )
                }
              />
              {item}
            </label>
          ))}
        </fieldset>
        <details>
          <summary className='cursor-pointer font-semibold text-ba-ink'>
            What happens on the provincial site?
          </summary>
          <ol className='mt-2 list-decimal space-y-2 pl-5'>
            <li>
              Read the instructions before proceeding. Verify your email using
              the code and enter your tax declaration number.
            </li>
            <li>
              Check the tax status and year. Billing defaults to all four
              quarters. Use the payment option to change the year or quarter
              before confirming.
            </li>
            <li>
              Enter the payee’s details, review the terms and choose a payment
              channel. Check the partner’s service fee and total before paying.
            </li>
            <li>
              After payment, check your email for the electronic official
              receipt. Keep it as proof of payment.
            </li>
          </ol>
        </details>
        <details>
          <summary className='cursor-pointer font-semibold text-ba-ink'>
            Trouble with online billing?
          </summary>
          <div className='mt-2 space-y-2'>
            <p>
              If the code hasn’t arrived, select <strong>Resend OTP</strong> on
              the provincial site. For an invalid declaration number, check the
              format and digits against your documents.
            </p>
            <p>
              If the number is still rejected or your receipt is missing,
              contact the Provincial Treasurer’s Office at{' '}
              <a
                className='text-ba-blue underline'
                href='tel:+63362727000;ext=3307'
              >
                (036) 272-7000 local 3307
              </a>{' '}
              or{' '}
              <a
                className='text-ba-blue underline [overflow-wrap:anywhere]'
                href='mailto:ptoaklan.onlineassessment@gmail.com'
              >
                ptoaklan.onlineassessment@gmail.com
              </a>
              .
            </p>
          </div>
        </details>
        <div className='flex flex-col items-start gap-3 border-t border-ba-line pt-4'>
          <p className='text-sm text-ba-muted'>
            Enter your details only on the official site. This checklist resets
            when you reload the page.
          </p>
          <a
            href='https://aklan.gov.ph/online-payment/real-property/'
            target='_blank'
            rel='noopener noreferrer'
            className={cn(
              buttonPrimary,
              'max-w-full text-center whitespace-normal'
            )}
          >
            Open provincial instructions
            <ExternalLinkIcon className='size-4 shrink-0' aria-hidden='true' />
          </a>
        </div>
      </div>
    </DetailCard>
  );
}
