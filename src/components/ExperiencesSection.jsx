import React from 'react';
import Reveal from './Reveal';
import { EXPERIENCES } from '../data/hotelData';

const PRESS_MENTIONS = [
  'Condé Nast Traveller India',
  'Architectural Digest',
  'Outlook Traveller'
];

export default function ExperiencesSection() {
  return (
    <>
      <section className="paper-grain border-t border-hairline bg-stone py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                Surroundings
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-normal leading-[1.1] tracking-[-0.02em] text-espresso">
                Beyond the Courtyard Walls
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-muted">
              Curated daily by our Baripada house team with local naturalists and artisans.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 border-t border-hairline pt-10 md:grid-cols-3 md:gap-12">
            {EXPERIENCES.map((exp, idx) => (
              <Reveal key={exp.number} delay={idx * 100}>
              <div className="group border-l border-hairline pl-6 transition-colors hover:border-terracotta">
                <span className="font-serif text-3xl italic text-terracotta/85">
                  {exp.number}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-normal text-espresso">
                  {exp.title}
                </h3>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                  {exp.timing}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{exp.detail}</p>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Restrained Pull-Quote & Press Band */}
      <section className="bg-espresso py-20 text-linen md:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <span className="mb-4 block font-serif text-4xl text-terracotta">&ldquo;</span>
          <blockquote className="font-serif text-[clamp(1.65rem,3.2vw,2.5rem)] font-normal italic leading-[1.35]">
            Baripada’s quietest address—where mornings smell of damp sal leaves and evenings settle in warm lantern light.
          </blockquote>
          <cite className="mt-6 block text-[11px] font-medium not-italic uppercase tracking-[0.2em] text-terracotta">
            Featured in Eastern Heritage &amp; Forest Stays
          </cite>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 border-t border-linen/15 pt-8">
            {PRESS_MENTIONS.map((pub) => (
              <span
                key={pub}
                className="font-serif text-sm tracking-wider text-linen/55"
              >
                {pub}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
