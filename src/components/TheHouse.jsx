import React from 'react';
import Reveal from './Reveal';

const HOUSE_FACTS = [
  { value: '28', label: 'Rooms & Veranda Suites' },
  { value: '18 km', label: 'To Simlipal Reserve Gate' },
  { value: '1988', label: 'Built · Restored 2025' }
];

export default function TheHouse() {
  return (
    <section id="house" className="paper-grain bg-linen py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                The House
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.02em] text-espresso">
                Laterite stone, sal timber, and the unhurried pace of Mayurbhanj.
              </h2>
            </div>

            {/* Architectural Seal & Season Status */}
            <div className="mt-10 flex items-center gap-5">
              <div className="hotel-seal shrink-0 bg-stone/60">
                <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-muted">
                  Baripada
                </span>
                <span className="font-serif text-lg font-medium leading-tight text-espresso">
                  M · V
                </span>
                <span className="text-[8px] uppercase tracking-[0.16em] text-terracotta">
                  Est. 1988
                </span>
              </div>
              <div className="text-xs leading-relaxed text-muted">
                <span className="block font-medium uppercase tracking-[0.14em] text-espresso">
                  Simlipal Safari Season Open
                </span>
                <span>24°C · Clear forest mornings · Private 4×4 dispatch daily at 05:30</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <p className="text-base leading-[1.8] text-muted md:text-[17px]">
              Set along a quiet tree-lined lane in Takhatpur, Hotel Mayurvan reimagines a
              late-eighties Baripada residence for travelers heading into the Simlipal
              biosphere or exploring the region’s living Dokra and Chhau traditions. Thick
              laterite walls keep rooms naturally cool; mornings begin on the veranda with
              filter coffee and end beside neem-shaded courtyards.
            </p>

            <dl className="mt-12 grid grid-cols-1 gap-8 border-t border-hairline pt-8 sm:grid-cols-3">
              {HOUSE_FACTS.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-serif text-3xl font-medium text-espresso">
                    {fact.value}
                  </dt>
                  <dd className="mt-1 text-xs tracking-wide text-muted">{fact.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
