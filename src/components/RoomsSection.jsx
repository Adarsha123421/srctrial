import React from 'react';
import Reveal from './Reveal';
import { ROOMS } from '../data/hotelData';

export default function RoomsSection({ onSelectRoomDetail, onReserveRoom }) {
  const featuredRoom = ROOMS.find((r) => r.featured) || ROOMS[0];
  const secondaryRooms = ROOMS.filter((r) => r.id !== featuredRoom.id);

  return (
    <section id="rooms" className="bg-stone py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-hairline pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
              Accommodations
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.02em] text-espresso">
              Rooms &amp; Veranda Suites
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            All stays include morning breakfast at The Laterite Kitchen and high-speed Wi-Fi.
          </p>
        </div>

        {/* 60 / 40 Editorial Feature for Signature Suite */}
        <Reveal>
        <article className="grid grid-cols-1 items-center gap-10 border-b border-hairline pb-16 lg:grid-cols-12 lg:gap-14">
          <div className="overflow-hidden border border-hairline bg-linen p-2 lg:col-span-7">
            <img
              src={featuredRoom.image}
              alt={featuredRoom.name}
              className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="font-serif text-xl italic text-terracotta">01</span>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                {featuredRoom.category} · {featuredRoom.area}
              </p>
            </div>
            <h3 className="mt-2 font-serif text-3xl font-normal text-espresso md:text-4xl">
              {featuredRoom.name}
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              {featuredRoom.summary}
            </p>

            <div className="mt-6 flex items-baseline gap-2 border-t border-hairline pt-6">
              <span className="font-serif text-3xl font-medium text-espresso">
                &#8377;{featuredRoom.rate.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-muted">/ night · excl. taxes</span>
            </div>

            <div className="mt-6 flex items-center gap-6">
              <button
                type="button"
                onClick={() => onReserveRoom(featuredRoom.id)}
                className="bg-espresso px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-linen transition-colors hover:bg-terracotta"
              >
                Reserve Suite
              </button>
              <button
                type="button"
                onClick={() => onSelectRoomDetail(featuredRoom)}
                className="border-b border-espresso/40 pb-0.5 text-xs font-medium uppercase tracking-[0.12em] text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
              >
                Room Details
              </button>
            </div>
          </div>
        </article>
        </Reveal>

        {/* Two-Column Asymmetric Pair Below */}
        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-14">
          {secondaryRooms.map((room, index) => (
            <Reveal key={room.id} delay={index * 120}>
            <article
              className={index === 1 ? 'md:mt-12' : ''}
            >
              <div className="overflow-hidden border border-hairline bg-linen p-2">
                <img
                  src={room.image}
                  alt={room.name}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-2.5">
                  <span className="font-serif text-lg italic text-terracotta">
                    0{index + 2}
                  </span>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    {room.category} · {room.area} · {room.occupancy}
                  </p>
                </div>
                <div className="mt-2 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl font-normal text-espresso md:text-[1.75rem]">
                    {room.name}
                  </h3>
                  <span className="shrink-0 font-serif text-2xl font-medium text-espresso">
                    &#8377;{room.rate.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{room.summary}</p>

                <div className="mt-5 flex items-center gap-6">
                  <button
                    type="button"
                    onClick={() => onReserveRoom(room.id)}
                    className="bg-espresso px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-linen transition-colors hover:bg-terracotta"
                  >
                    Reserve
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectRoomDetail(room)}
                    className="border-b border-espresso/40 pb-0.5 text-xs font-medium uppercase tracking-[0.12em] text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
                  >
                    Room Details
                  </button>
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
