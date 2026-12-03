import React from 'react';
import TheHouse from '../components/TheHouse';
import GalleryCarousel from '../components/GalleryCarousel';
import ExperiencesSection from '../components/ExperiencesSection';

const CRAFTS = [
  {
    title: 'Dressed Laterite Stone',
    detail: 'Quarried locally in Mayurbhanj, porous laterite walls absorb midday heat and give the courtyard its warm terracotta tone.'
  },
  {
    title: 'Reclaimed Sal Timber',
    detail: 'Door frames, veranda louvers, and bedposts are milled from seasoned sal wood by Baripada carpenters.'
  },
  {
    title: 'Odisha Handloom',
    detail: 'Every drape, throw, and cushion cover is woven by master weavers across Sambalpur and Mayurbhanj.'
  }
];

export default function HousePage() {
  return (
    <div className="pt-[72px]">
      <section className="border-b border-hairline bg-linen py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
            Architecture &amp; Story · Est. 1988
          </p>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h1 className="max-w-2xl font-serif text-[clamp(2.5rem,4.8vw,4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-espresso">
              The House in Takhatpur
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              A restored family residence transformed into a 28-room sanctuary for Simlipal explorers and slow travelers.
            </p>
          </div>
        </div>
      </section>

      <TheHouse />
      <GalleryCarousel />

      <section className="border-t border-hairline bg-linen py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
              Materials
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-normal text-espresso">
              Built With Regional Craft
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-10 border-t border-hairline pt-10 md:grid-cols-3">
            {CRAFTS.map((item) => (
              <div key={item.title}>
                <h3 className="font-serif text-2xl font-normal text-espresso">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ExperiencesSection />
    </div>
  );
}
