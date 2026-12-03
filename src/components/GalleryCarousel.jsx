import React, { useState } from 'react';
import Reveal from './Reveal';

const GALLERY_SLIDES = [
  {
    src: '/images/hero-hotel.jpg',
    tag: 'Architecture',
    title: 'The Central Neem Courtyard',
    subtitle: 'Hand-dressed laterite arches and a lap pool shaded through the afternoon.'
  },
  {
    src: '/images/suite-ocean.jpg',
    tag: 'Interiors',
    title: 'Salgrove Veranda Interiors',
    subtitle: 'Unbleached Odisha handloom linen, sal timber, and private morning balconies.'
  },
  {
    src: '/images/dining-terrace.jpg',
    tag: 'Evening Dining',
    title: 'Dusk at The Laterite Kitchen',
    subtitle: 'Lantern-lit regional tasting dinners sourced from Mayurbhanj farms.'
  },
  {
    src: '/images/spa-sanctuary.jpg',
    tag: 'Sanctuary',
    title: 'The Stone Thermal Bath',
    subtitle: 'Quiet mineral soak and herbal steam after returning from Simlipal trails.'
  },
  {
    src: '/images/urban-room.jpg',
    tag: 'Guestrooms',
    title: 'Takhatpur Study & Guestrooms',
    subtitle: 'Natural daylight, teak writing desks, and quiet garden aspects.'
  }
];

export default function GalleryCarousel() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i - 1 + GALLERY_SLIDES.length) % GALLERY_SLIDES.length);
  const next = () =>
    setIndex((i) => (i + 1) % GALLERY_SLIDES.length);

  return (
    <section className="border-t border-hairline bg-linen py-20 md:py-28">
      <Reveal className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
              Spaces &amp; Atmosphere
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-normal leading-[1.08] text-espresso">
              Inside Hotel Mayurvan
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs font-medium tracking-[0.16em] text-muted">
              0{index + 1} / 0{GALLERY_SLIDES.length}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous space"
                className="flex h-10 w-10 items-center justify-center border border-hairline text-espresso transition-colors hover:border-espresso hover:bg-stone"
              >
                &larr;
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next space"
                className="flex h-10 w-10 items-center justify-center border border-hairline text-espresso transition-colors hover:border-espresso hover:bg-stone"
              >
                &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* Sliding Track */}
        <div className="overflow-hidden border border-hairline bg-stone">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {GALLERY_SLIDES.map((slide) => (
              <div key={slide.title} className="w-full shrink-0">
                <div className="aspect-[16/9] max-h-[540px] w-full overflow-hidden">
                  <img
                    src={slide.src}
                    alt={slide.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between gap-3 border-t border-hairline bg-linen px-6 py-6 sm:flex-row sm:items-center sm:px-8">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                      {slide.tag}
                    </span>
                    <h3 className="mt-0.5 font-serif text-2xl font-normal text-espresso md:text-[1.7rem]">
                      {slide.title}
                    </h3>
                  </div>
                  <p className="max-w-md text-sm leading-relaxed text-muted">{slide.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clickable Space Strip */}
        <div className="mt-4 grid grid-cols-5 gap-2">
          {GALLERY_SLIDES.map((slide, i) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setIndex(i)}
              className={`border-t-2 pt-2.5 text-left transition-colors ${
                i === index
                  ? 'border-terracotta text-espresso'
                  : 'border-hairline text-muted hover:text-espresso'
              }`}
            >
              <span className="block text-[10px] font-medium uppercase tracking-[0.14em]">
                0{i + 1}
              </span>
              <span className="mt-0.5 hidden truncate text-xs font-medium sm:block">
                {slide.tag}
              </span>
            </button>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
