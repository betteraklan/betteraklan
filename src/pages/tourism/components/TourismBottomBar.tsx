import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { BedDoubleIcon, MapIcon, RouteIcon } from 'lucide-react';

import { useSavedTrip } from '@/lib/tourism/tripStore';

import { LAYER_ICON } from './layerMeta';
import { KNOWN_IDS } from './tourismData';
import {
  activeBottom,
  BOTTOM_ITEMS,
  type BottomId,
  OPEN_TRIP_EVENT,
  showBottomBar,
  STAY_LINKS,
} from './tourismNav';

const ICON: Record<BottomId, typeof MapIcon> = {
  explore: MapIcon,
  places: LAYER_ICON.place,
  stay: BedDoubleIcon,
  trip: RouteIcon,
};

const ITEM =
  'type-meta flex min-h-16 w-full flex-col items-center justify-center gap-1 px-1 text-center font-semibold transition-colors duration-(--dur-fast) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-kapwa-border-brand';

/**
 * The phone's only tourism navigation (the tab row hides below md): Explore,
 * Places, Stay (the Where to stay links) and My trip (the trip tray). Fixed to
 * the bottom above the safe-area inset; hidden from md up.
 */
export default function TourismBottomBar() {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const shown = showBottomBar(pathname);
  const current = activeBottom(pathname, search);
  const trip = useSavedTrip(KNOWN_IDS);
  const [stayOpen, setStayOpen] = useState(false);
  const stayButton = useRef<HTMLButtonElement>(null);
  const stayMenu = useRef<HTMLDivElement>(null);

  // Pads the page (on phones only, see index.css) so the bar never hides it.
  useEffect(() => {
    if (!shown) return;
    document.body.classList.add('tourism-bottom-bar');
    return () => document.body.classList.remove('tourism-bottom-bar');
  }, [shown]);

  // Navigating closes the Stay menu.
  useEffect(() => setStayOpen(false), [pathname, search]);
  useEffect(() => {
    if (!stayOpen) return;
    stayMenu.current?.querySelector('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setStayOpen(false);
      stayButton.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!stayMenu.current?.contains(t) && !stayButton.current?.contains(t))
        setStayOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [stayOpen]);

  const openTrip = () => {
    // Explore owns the trip tray; from elsewhere, go there and open it.
    if (pathname.replace(/\/+$/, '').endsWith('/tourism/explore'))
      window.dispatchEvent(new Event(OPEN_TRIP_EVENT));
    else navigate('/tourism/explore?view=map', { state: { openTrip: true } });
  };

  if (!shown) return null;
  return (
    <nav
      aria-label='Visit Aklan shortcuts'
      className='bg-kapwa-bg-surface border-kapwa-border-weak fixed inset-x-0 bottom-0 z-40 border-t pb-[env(safe-area-inset-bottom)] md:hidden'
    >
      {stayOpen && (
        <div
          ref={stayMenu}
          id='bottom-stay-menu'
          className='bg-kapwa-bg-surface border-kapwa-border-weak absolute right-2 bottom-full left-2 mb-2 rounded-card border p-2 shadow-elev-3'
        >
          <ul>
            {STAY_LINKS.map(l => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className='text-kapwa-text-strong type-body hover:bg-kapwa-bg-hover flex min-h-11 items-center rounded-control px-3 font-semibold'
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <ul className='grid grid-cols-4'>
        {BOTTOM_ITEMS.map(item => {
          const Icon = ICON[item.id];
          const on = current === item.id;
          const tone = on ? 'text-kapwa-text-brand' : 'text-kapwa-text-support';
          return (
            <li key={item.id}>
              {item.to ? (
                <Link
                  to={item.to}
                  aria-current={on ? 'page' : undefined}
                  className={`${ITEM} ${tone}`}
                >
                  <Icon aria-hidden='true' className='h-6 w-6' />
                  {item.label}
                </Link>
              ) : item.id === 'stay' ? (
                <button
                  ref={stayButton}
                  type='button'
                  aria-expanded={stayOpen}
                  aria-controls='bottom-stay-menu'
                  aria-current={on ? 'page' : undefined}
                  onClick={() => setStayOpen(o => !o)}
                  className={`${ITEM} ${stayOpen ? 'text-kapwa-text-brand' : tone}`}
                >
                  <Icon aria-hidden='true' className='h-6 w-6' />
                  {item.label}
                </button>
              ) : (
                <button
                  type='button'
                  aria-haspopup='dialog'
                  aria-label={`My trip, ${trip.ids.length} stop${trip.ids.length === 1 ? '' : 's'}`}
                  onClick={openTrip}
                  className={`${ITEM} ${tone}`}
                >
                  <span className='relative'>
                    <Icon aria-hidden='true' className='h-6 w-6' />
                    {trip.ids.length > 0 && (
                      <span
                        aria-hidden='true'
                        className='bg-kapwa-bg-brand-default text-kapwa-text-inverse absolute -top-1.5 -right-2.5 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs'
                      >
                        {trip.ids.length}
                      </span>
                    )}
                  </span>
                  {item.label}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
