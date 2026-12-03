import React from 'react';
import Reveal from '../components/Reveal';
import DiningSection from '../components/DiningSection';

const MENU_HIGHLIGHTS = [
  {
    course: 'Morning Veranda',
    items: [
      { name: 'Wood-Fired Millet Flatbreads', desc: 'Served with spiced tomato chutney and cultured butter' },
      { name: 'Warm Chhena Poda Tart', desc: 'Caramelized cottage cheese tart with wild forest honey' },
      { name: 'Single-Estate Filter Coffee', desc: 'Slow-dripped Koraput roast with cardamom milk' }
    ]
  },
  {
    course: 'Courtyard Afternoon',
    items: [
      { name: 'Mayurbhanj Spiced Chai', desc: 'Assam leaf brewed with fresh ginger and crushed peppercorns' },
      { name: 'Roasted Local Cashews', desc: 'Tossed in sea salt and toasted curry leaf' },
      { name: 'Seasonal Rice Pithas', desc: 'Steamed jaggery and coconut parcels' }
    ]
  },
  {
    course: 'Evening Table',
    items: [
      { name: 'Clay-Pot Budhabalanga River Fish', desc: 'Mustard, turmeric, and green chili slow-simmered in earthen pots' },
      { name: 'Wild Forest Mushroom & Bamboo Shoot', desc: 'Foraged seasonal mushrooms with heirloom Mayurbhanj rice' },
      { name: 'Slow-Braised Coastal Mutton', desc: 'Whole-spice gravy paired with crisp flaky parotta' }
    ]
  }
];

export default function DiningPage({ onOpenBooking }) {
  return (
    <div className="pt-[72px]">
      <section className="border-b border-hairline bg-linen py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
            Culinary · Hotel Mayurvan
          </p>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h1 className="max-w-2xl font-serif text-[clamp(2.5rem,4.8vw,4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-espresso">
              The Laterite Kitchen
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Regional Odia and forest-edge cooking shaped by Mayurbhanj harvests, earthen-pot techniques, and coastal catch from Balasore.
            </p>
          </div>
        </div>
      </section>

      <DiningSection onOpenBooking={onOpenBooking} />

      <section className="border-t border-hairline bg-stone py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
              Seasonal Table
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-normal text-espresso">
              Sample Menu Notes
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-12 border-t border-hairline pt-10 md:grid-cols-3">
            {MENU_HIGHLIGHTS.map((section, idx) => (
              <Reveal key={section.course} delay={idx * 100}>
              <div>
                <h3 className="border-b border-hairline pb-3 font-serif text-2xl font-normal text-espresso">
                  {section.course}
                </h3>
                <ul className="mt-5 space-y-5">
                  {section.items.map((dish) => (
                    <li key={dish.name}>
                      <p className="text-sm font-medium text-espresso">{dish.name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{dish.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
