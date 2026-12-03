import React, { useEffect, useState } from 'react';

const HERO_SLIDES = [
  {
    src: '/images/hero-hotel.jpg',
    alt: 'Hotel Mayurvan limestone facade and shaded courtyard pool in Baripada',
    caption: '01 · Laterite Courtyard & Pool'
  },
  {
    src: '/images/suite-ocean.jpg',
    alt: 'Sunlit veranda suite with hand-loomed linen bedding',
    caption: '02 · The Salgrove Veranda Suite'
  },
  {
    src: '/images/dining-terrace.jpg',
    alt: 'Candlelit courtyard dining terrace under neem trees',
    caption: '03 · The Laterite Kitchen'
  },
  {
    src: '/images/spa-sanctuary.jpg',
    alt: 'Stone thermal bath sanctuary at Hotel Mayurvan',
    caption: '04 · Stone & Herbal Bath'
  }
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const goPrev = () =>
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () =>
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      id="top"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-espresso text-linen"
    >
      {/* Full-bleed Architectural Carousel with subtle scale */}
      {HERO_SLIDES.map((slide, idx) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          aria-hidden={idx !== activeSlide}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1400ms] ease-out ${
            idx === activeSlide ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
          }`}
        />
      ))}

      {/* Purposeful scrim for crisp text legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/35 to-espresso/45"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-12 pt-32 md:pb-20">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div className="max-w-2xl animate-fade-up">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-terracotta" />
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-linen/85">
                Baripada · Mayurbhanj · Odisha
              </p>
            </div>
            <h1 className="font-serif text-[clamp(2.85rem,5.8vw,5rem)] font-normal leading-[1.04] tracking-[-0.02em]">
              A quiet laterite house at the edge of the{' '}
              <em className="italic text-linen/95">sal forest.</em>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-linen/85">
              Twenty-eight rooms, shaded verandas, and slow regional cooking—eighteen kilometers from the gates of Simlipal.
            </p>
          </div>

          {/* Minimal Editorial Carousel Controls */}
          <div className="flex flex-col items-start gap-3.5 md:items-end">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-linen/80">
              {HERO_SLIDES[activeSlide].caption}
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous hero photograph"
                className="flex h-10 w-10 items-center justify-center border border-linen/35 text-sm text-linen transition-colors hover:border-linen hover:bg-linen hover:text-espresso"
              >
                &larr;
              </button>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero slides">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Show slide ${idx + 1}`}
                    aria-selected={idx === activeSlide}
                    className={`h-[2px] transition-all duration-300 ${
                      idx === activeSlide ? 'w-8 bg-linen' : 'w-3 bg-linen/35 hover:bg-linen/70'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next hero photograph"
                className="flex h-10 w-10 items-center justify-center border border-linen/35 text-sm text-linen transition-colors hover:border-linen hover:bg-linen hover:text-espresso"
              >
                &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* Quiet Scroll Indicator */}
        <div className="mt-12 hidden items-center gap-3 border-t border-linen/15 pt-6 md:flex">
          <a
            href="#house"
            className="text-[10px] font-medium uppercase tracking-[0.22em] text-linen/70 transition-colors hover:text-linen"
          >
            Scroll to explore the house &darr;
          </a>
        </div>
      </div>
    </section>
  );
}
