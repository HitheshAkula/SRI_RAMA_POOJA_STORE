import React, { memo } from 'react';
import { CATEGORIES } from '../data/products';
import { useStore } from '../context/StoreContext';
import {
  HeritageSectionHeading,
  MandalaCorner,
  OrnamentalCardFrame,
} from './HeritageGraphics';

export const CategoryArchGrid: React.FC = memo(() => {
  const { navigateToCatalogWithCategory, selectedCategory } = useStore();

  return (
    <section id="categories" className="relative z-10 py-10 sm:py-14">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 relative">
        <MandalaCorner className="w-52 h-52 -top-6 -right-8 absolute opacity-30 hidden lg:block" />

        <HeritageSectionHeading
          title="The Sacred Elements"
          subtitle="Authentic South Indian pooja offerings curated from traditional temple craft lineages."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 relative z-10">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigateToCatalogWithCategory(cat.id)}
                className="text-left cursor-pointer group focus:outline-none"
              >
                <OrnamentalCardFrame
                  className={`h-full ${
                    isActive ? 'ring-1 ring-[var(--color-primary-dark)]' : ''
                  }`}
                >
                  <div className="p-2.5 pb-0">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-[var(--color-border)]/70 bg-[var(--color-sage)]/20">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        width={720}
                        height={538}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                  </div>

                  <div className="px-4 py-4 text-center flex-1 flex flex-col justify-center">
                    <h3 className="font-brand text-[15px] sm:text-[16px] uppercase tracking-[0.06em] text-[var(--color-heading)] group-hover:text-[var(--color-accent)] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="mt-1 text-[13px] text-[var(--color-text-muted)] leading-snug">
                      {cat.examples}
                    </p>
                  </div>
                </OrnamentalCardFrame>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
});
