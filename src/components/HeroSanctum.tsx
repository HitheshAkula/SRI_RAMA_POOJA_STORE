import React, { memo, useCallback, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const HERO_SLIDES = [
  {
    id: 'vedic-sanctum',
    image: '/images/hero-sanctum-2.webp',
    alt: 'Brass Sri Rama and Ganesha idols with glowing diya, marigolds, and incense smoke in warm sunlight',
    headlineLine1: 'Elevate Your',
    headlineLine2: 'Daily Rituals',
    subtext:
      'Handcrafted Panchaloha & brass idols, pure sambrani, organic kumkum, and complete festival pooja kits from Vijayawada.',
    ctaLabel: 'DISCOVER THE VEDIC COLLECTION',
    ctaAction: 'catalog' as const,
  },
  {
    id: 'festival-heritage',
    image: '/images/hero-sanctum.webp',
    alt: 'Sacred Sri Rama altar with marigold garlands, tulsi leaves, and clay incense holder',
    headlineLine1: 'Sacred Essentials',
    headlineLine2: 'For Your Sanctum',
    subtext:
      'Ethically sourced Satyanarayana Vratam boxes, Kumbakonam brass lamps, and pure Bhimseni camphor delivered same-day in Vijayawada.',
    ctaLabel: 'BUILD YOUR CUSTOM POOJA THALI',
    ctaAction: 'thali' as const,
  },
];

export const HeroSanctum: React.FC = memo(() => {
  const { navigateToCatalogWithCategory } = useStore();
  const [slideIdx, setSlideIdx] = useState(0);

  const slide = HERO_SLIDES[slideIdx];

  const handlePrev = useCallback(() => {
    setSlideIdx((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const handlePrimaryAction = useCallback(() => {
    if (slide.ctaAction === 'thali') {
      const el = document.getElementById('thali-builder');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigateToCatalogWithCategory('all');
    }
  }, [slide.ctaAction, navigateToCatalogWithCategory]);

  return (
    <section id="hero" className="relative z-10 pt-0 pb-8 sm:pb-10">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden border border-[var(--color-border)] border-t-0 rounded-b-[4px] h-[340px] sm:h-[360px] lg:h-[380px] shadow-[0_12px_30px_-14px_rgba(82,62,32,0.18)] bg-[#8A7B68]">
          {/* Primary above-the-fold hero image: eager + high fetchPriority */}
          <img
            src={slide.image}
            alt={slide.alt}
            width={1200}
            height={670}
            fetchPriority={slideIdx === 0 ? 'high' : 'auto'}
            decoding={slideIdx === 0 ? 'sync' : 'async'}
            className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300"
          />

          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(104, 91, 74, 0.88) 0%, rgba(104, 91, 74, 0.58) 38%, rgba(104, 91, 74, 0.12) 64%, rgba(104, 91, 74, 0) 100%)',
            }}
          />

          <div className="relative z-10 h-full flex items-center px-10 sm:px-14 lg:px-16">
            <div className="max-w-md lg:max-w-lg">
              <h1 className="font-heading text-[30px] sm:text-[42px] lg:text-[48px] font-normal leading-[1.15] text-[var(--color-white)] drop-shadow-[0_1px_6px_rgba(41,39,31,0.22)]">
                {slide.headlineLine1}
                <br />
                {slide.headlineLine2}
              </h1>

              <p className="mt-3 sm:mt-4 text-[14px] sm:text-[15.5px] leading-[1.55] text-[var(--color-white)]/92 max-w-[390px]">
                {slide.subtext}
              </p>

              <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrimaryAction}
                  className="btn-primary uppercase tracking-[0.07em] text-[12.5px] sm:text-[13px] px-5 py-2.5 sm:py-3"
                >
                  {slide.ctaLabel}
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous sanctum banner"
            className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-20 p-1.5 text-[var(--color-white)]/75 hover:text-[var(--color-white)] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next sanctum banner"
            className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-20 p-1.5 text-[var(--color-white)]/75 hover:text-[var(--color-white)] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-2.5 text-center">
          {[
            '100% Pure & Authentic Offerings',
            'Temple-Grade Kumbakonam Brass',
            'Same-Day Vijayawada Delivery',
            'Satyanarayanapuram Heritage Store',
          ].map((item) => (
            <div
              key={item}
              className="py-2 px-3 bg-[var(--color-surface)] border border-[var(--color-border)]/80 rounded-[4px] text-[12px] text-[var(--color-heading)] tracking-[0.02em]"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});
