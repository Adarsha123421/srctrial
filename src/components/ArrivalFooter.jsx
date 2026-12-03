import React, { useState } from 'react';
import Reveal from './Reveal';
import { HOTEL_INFO } from '../data/hotelData';

export default function ArrivalFooter({ onOpenBooking, onNavigate }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      <section id="location" className="bg-linen py-24 md:py-28">
        <Reveal className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 border border-hairline bg-stone p-8 md:p-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                Arrival &amp; Directions
              </p>
              <h2 className="font-serif text-[clamp(1.85rem,3.2vw,2.75rem)] font-normal leading-[1.12] text-espresso">
                {HOTEL_INFO.address}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                18 km from Simlipal’s Pithabata entry gate · 58 km from Balasore Junction railhead (90 minutes by private car) · 3.5 hours from Bhubaneswar Airport via NH-16.
              </p>

              <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-hairline pt-6 sm:grid-cols-3">
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Reservations
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-espresso">
                    <a href={`mailto:${HOTEL_INFO.email}`} className="hover:text-terracotta">
                      {HOTEL_INFO.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Front Desk
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-espresso">
                    <a href={`tel:${HOTEL_INFO.phone}`} className="hover:text-terracotta">
                      {HOTEL_INFO.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Check-In / Out
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-espresso">
                    {HOTEL_INFO.checkInTime} · {HOTEL_INFO.checkOutTime}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="border border-hairline bg-linen p-8 lg:col-span-5">
              <p className="text-sm leading-relaxed text-muted">
                Direct bookings include morning breakfast, courtyard tea, and complimentary assistance with Simlipal Reserve entry permits.
              </p>
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="mt-6 w-full bg-espresso py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-linen transition-colors hover:bg-terracotta"
              >
                Plan Your Stay
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="bg-espresso py-16 text-linen/80">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 border-b border-linen/15 pb-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <span className="font-serif text-2xl text-linen">{HOTEL_INFO.name}</span>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-linen/65">
                A 28-room laterite and sal-wood house in Baripada, Mayurbhanj, Odisha.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 md:col-span-3">
              <h4 className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                Explore
              </h4>
              <a href="/house" onClick={(e) => { e.preventDefault(); onNavigate('/house'); }} className="text-sm hover:text-linen">The House</a>
              <a href="/rooms" onClick={(e) => { e.preventDefault(); onNavigate('/rooms'); }} className="text-sm hover:text-linen">Rooms &amp; Suites</a>
              <a href="/dining" onClick={(e) => { e.preventDefault(); onNavigate('/dining'); }} className="text-sm hover:text-linen">The Laterite Kitchen</a>
              <a href="/location" onClick={(e) => { e.preventDefault(); onNavigate('/location'); }} className="text-sm hover:text-linen">Arrival &amp; Directions</a>
            </div>

            <div className="md:col-span-4">
              <h4 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                Seasonal Notes
              </h4>
              <p className="text-sm text-linen/65">
                Occasional dispatches on Simlipal season openings and courtyard dinners.
              </p>
              <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  required
                  aria-label="Email address"
                  className="w-full border border-linen/25 bg-transparent px-3.5 py-2.5 text-sm text-linen placeholder:text-linen/45 focus:border-linen focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 border border-linen/40 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-linen transition-colors hover:bg-linen hover:text-espresso"
                >
                  Join
                </button>
              </form>
              {subscribed && (
                <p className="mt-2 text-xs text-terracotta">
                  Thank you. You are on our seasonal dispatch list.
                </p>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-3 text-xs text-linen/45 sm:flex-row">
            <span>&copy; 2026 {HOTEL_INFO.name}, Baripada. All rights reserved.</span>
            <span>{HOTEL_INFO.location} · {HOTEL_INFO.region}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
