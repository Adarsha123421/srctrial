import React, { useState } from 'react';
import Reveal from '../components/Reveal';
import { ROOMS } from '../data/hotelData';

const CATEGORIES = ['All', 'Signature Suite', 'Garden Room', 'Pavilion'];

export default function RoomsPage({ onSelectRoomDetail, onReserveRoom }) {
  const [filter, setFilter] = useState('All');

  const visibleRooms =
    filter === 'All' ? ROOMS : ROOMS.filter((r) => r.category === filter);

  return (
    <div className="pt-[72px]">
      <section className="border-b border-hairline bg-linen py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
            Accommodations · Baripada
          </p>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h1 className="max-w-2xl font-serif text-[clamp(2.5rem,4.8vw,4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-espresso">
              Rooms &amp; Veranda Suites
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Twenty-eight cross-ventilated rooms built with dressed laterite stone, sal timber, and handloom Odisha textiles.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-2 border-t border-hairline pt-6">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                  filter === cat
                    ? 'bg-espresso text-linen'
                    : 'border border-hairline bg-linen text-muted hover:border-espresso hover:text-espresso'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone py-16 md:py-24">
        <div className="mx-auto max-w-6xl space-y-16 px-6">
          {visibleRooms.map((room, idx) => (
            <Reveal key={room.id} delay={idx * 80}>
            <article
              className="grid grid-cols-1 items-center gap-10 border-b border-hairline pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-14"
            >
              <div
                className={`overflow-hidden border border-hairline bg-linen p-2 lg:col-span-6 ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={room.image}
                  alt={room.name}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div className="lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span className="font-serif text-xl italic text-terracotta">
                    0{idx + 1}
                  </span>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    {room.category} · {room.area} · {room.occupancy}
                  </p>
                </div>

                <h2 className="mt-2 font-serif text-3xl font-normal text-espresso md:text-4xl">
                  {room.name}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">
                  {room.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2 border-t border-hairline pt-5 text-xs text-espresso sm:grid-cols-2">
                  {room.amenities.map((a) => (
                    <li key={a} className="flex items-start gap-2">
                      <span className="text-terracotta">—</span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
                  <div>
                    <span className="font-serif text-3xl font-medium text-espresso">
                      &#8377;{room.rate.toLocaleString('en-IN')}
                    </span>
                    <span className="ml-1 text-xs text-muted">/ night · incl. breakfast</span>
                  </div>

                  <div className="flex items-center gap-5">
                    <button
                      type="button"
                      onClick={() => onSelectRoomDetail(room)}
                      className="border-b border-espresso/40 pb-0.5 text-xs font-medium uppercase tracking-[0.12em] text-espresso hover:border-terracotta hover:text-terracotta"
                    >
                      Specs
                    </button>
                    <button
                      type="button"
                      onClick={() => onReserveRoom(room.id)}
                      className="bg-espresso px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-linen transition-colors hover:bg-terracotta"
                    >
                      Reserve Room
                    </button>
                  </div>
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-hairline bg-linen py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 sm:grid-cols-3">
          <div>
            <h3 className="font-serif text-xl text-espresso">Check-In &amp; Out</h3>
            <p className="mt-2 text-sm text-muted">
              Check-in from 14:00 · Check-out until 11:00. Early arrival for Simlipal morning trains arranged on request.
            </p>
          </div>
          <div>
            <h3 className="font-serif text-xl text-espresso">Included With Every Stay</h3>
            <p className="mt-2 text-sm text-muted">
              Morning breakfast at The Laterite Kitchen, courtyard afternoon tea, and access to the lap pool.
            </p>
          </div>
          <div>
            <h3 className="font-serif text-xl text-espresso">Flexible Cancellation</h3>
            <p className="mt-2 text-sm text-muted">
              Complimentary date changes or cancellation up to 48 hours prior to arrival.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
