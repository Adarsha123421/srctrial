import React from 'react';
import Reveal from './Reveal';
import { DINING_SCHEDULE } from '../data/hotelData';

export default function DiningSection({ onOpenBooking }) {
  return (
    <section id="dining" className="bg-linen py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
            Culinary
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.02em] text-espresso">
            The Laterite Kitchen
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
            Our kitchen works with Mayurbhanj grain growers, forest honey collectors, and coastal fishermen from Balasore—serving unhurried meals beneath neem and frangipani trees.
          </p>

          <div className="mt-10 divide-y divide-hairline border-y border-hairline">
            {DINING_SCHEDULE.map((item) => (
              <div key={item.service} className="py-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-xl font-medium text-espresso">
                    {item.service}
                  </h3>
                  <span className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
                    {item.hours}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.note}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="mt-8 border-b border-espresso pb-1 text-xs font-medium uppercase tracking-[0.14em] text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
          >
            Reserve a Table With Your Stay
          </button>
        </Reveal>

        <Reveal delay={140} className="overflow-hidden lg:col-span-6">
          <img
            src="/images/dining-terrace.jpg"
            alt="Candlelit courtyard dining table at The Laterite Kitchen in Baripada"
            className="aspect-[4/5] w-full object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}
