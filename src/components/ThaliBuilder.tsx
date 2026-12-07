import React, { memo, useMemo } from 'react';
import { Check, ShoppingBag, Sparkles } from 'lucide-react';
import { THALI_ADDONS, THALI_BASES } from '../data/products';
import { useStore } from '../context/StoreContext';
import { HeritageSectionHeading, OrnamentalCardFrame } from './HeritageGraphics';
import { DiyaLampIcon, LotusEmblem } from './SacredMotifs';

export const ThaliBuilder: React.FC = memo(() => {
  const { thaliState, setThaliBase, toggleThaliAddon, addCustomThaliToCart } = useStore();

  const selectedBase = useMemo(
    () => THALI_BASES.find((b) => b.id === thaliState.baseId) ?? THALI_BASES[0],
    [thaliState.baseId]
  );

  const selectedAddons = useMemo(
    () => THALI_ADDONS.filter((a) => thaliState.addonIds.includes(a.id)),
    [thaliState.addonIds]
  );

  const rawTotal =
    selectedBase.price + selectedAddons.reduce((sum, item) => sum + item.price, 0);
  const qualifiesForBlessing = selectedAddons.length >= 5;
  const discountAmount = qualifiesForBlessing ? Math.round(rawTotal * 0.1) : 0;
  const finalTotal = rawTotal - discountAmount;

  return (
    <section id="thali-builder" className="relative z-10 py-10 sm:py-14">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <HeritageSectionHeading
          title="Build Your Pooja Thali"
          subtitle="Select a handcrafted solid brass thali and customize your auspicious offerings. Choose 5+ items for a 10% Samarpana Kit Blessing."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Configuration Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1 */}
            <OrnamentalCardFrame className="hover:transform-none">
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="font-heading text-lg text-[var(--color-heading)]">
                    1. Choose Your Brass Pooja Thali
                  </h3>
                  <span className="text-[11px] uppercase tracking-[0.08em] text-[var(--color-primary-dark)] font-medium">
                    Solid Virgin Brass
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {THALI_BASES.map((base) => {
                    const active = base.id === selectedBase.id;
                    return (
                      <button
                        key={base.id}
                        type="button"
                        onClick={() => setThaliBase(base.id)}
                        className={`text-left p-3.5 rounded-[4px] border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[var(--color-background)] border-[var(--color-primary-dark)] shadow-xs'
                            : 'bg-[var(--color-white)] border-[var(--color-border)]/75 hover:border-[var(--color-primary)]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10.5px] uppercase tracking-[0.08em] text-[var(--color-primary-dark)] font-semibold">
                            {base.diameter}
                          </span>
                          {active && (
                            <Check className="w-4 h-4 text-[var(--color-accent)]" />
                          )}
                        </div>
                        <p className="font-heading text-[14px] text-[var(--color-heading)] mt-1 leading-snug">
                          {base.name}
                        </p>
                        <p className="text-[12px] text-[var(--color-text-muted)] mt-1.5 leading-relaxed">
                          {base.description}
                        </p>
                        <p className="mt-2.5 text-[14px] font-bold text-[var(--color-accent)]">
                          ₹{base.price.toLocaleString('en-IN')}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </OrnamentalCardFrame>

            {/* Step 2 */}
            <OrnamentalCardFrame className="hover:transform-none">
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
                  <h3 className="font-heading text-lg text-[var(--color-heading)]">
                    2. Check Off Essential Pooja Items
                  </h3>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[3px] bg-[var(--color-background)] border border-[var(--color-border)] text-[11.5px] font-medium text-[var(--color-heading)]">
                    <Sparkles className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                    {qualifiesForBlessing
                      ? '10% Samarpana Discount Active'
                      : `Select ${Math.max(0, 5 - selectedAddons.length)} more for 10% off`}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {THALI_ADDONS.map((addon) => {
                    const checked = thaliState.addonIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleThaliAddon(addon.id)}
                        className={`flex items-start gap-3 text-left p-3 rounded-[4px] border transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[var(--color-background)] border-[var(--color-primary-dark)]'
                            : 'bg-[var(--color-white)] border-[var(--color-border)]/75 hover:border-[var(--color-primary)]'
                        }`}
                      >
                        <div
                          className={`mt-0.5 w-4 h-4 rounded-[2px] border flex items-center justify-center shrink-0 transition-colors ${
                            checked
                              ? 'bg-[var(--color-accent)] border-[var(--color-accent)] text-[var(--color-white)]'
                              : 'bg-[var(--color-white)] border-[var(--color-border)]'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] uppercase tracking-[0.08em] text-[var(--color-primary-dark)] font-semibold">
                              {addon.categoryLabel}
                            </span>
                            <span className="text-[12.5px] font-bold text-[var(--color-heading)]">
                              +₹{addon.price}
                            </span>
                          </div>
                          <p className="text-[13.5px] font-medium text-[var(--color-text)] leading-snug mt-0.5">
                            {addon.name}
                          </p>
                          <p className="text-[11.5px] text-[var(--color-text-muted)] mt-0.5">
                            {addon.quantityNote}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </OrnamentalCardFrame>
          </div>

          {/* Right Live Thali Visualizer & Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <OrnamentalCardFrame className="hover:transform-none">
              <div className="p-5 sm:p-6">
                <div className="text-center mb-3">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--color-primary-dark)]">
                    Live Thali Sanctum Preview
                  </p>
                  <h3 className="font-heading text-lg text-[var(--color-heading)] mt-1">
                    {selectedBase.name}
                  </h3>
                </div>

                {/* Circular Brass Thali Preview */}
                <div className="relative mx-auto w-56 h-56 my-4 flex items-center justify-center">
                  <div className="relative w-52 h-52 rounded-full bg-gradient-to-br from-[#DFC583] via-[#B8974F] to-[#8C7034] p-2.5 shadow-[0_12px_24px_-8px_rgba(82,62,32,0.3)] flex items-center justify-center">
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-[#EAD499] via-[#C6A762] to-[#9E7F3D] border border-[#795638]/35 flex flex-col items-center justify-center relative overflow-hidden">
                      <LotusEmblem className="w-16 h-16 text-[#795638]/20 absolute" />
                      <DiyaLampIcon className="w-9 h-9 text-[#795638] relative z-10" flickering={false} />
                      <span className="text-[10px] font-brand uppercase tracking-widest text-[#29271F] mt-1 relative z-10">
                        {selectedBase.diameter}
                      </span>

                      {selectedAddons.slice(0, 8).map((item, idx) => {
                        const angle =
                          (idx / Math.max(selectedAddons.length, 1)) * 2 * Math.PI -
                          Math.PI / 2;
                        const radius = 62;
                        const x = Math.cos(angle) * radius;
                        const y = Math.sin(angle) * radius;
                        return (
                          <div
                            key={item.id}
                            style={{ transform: `translate(${x}px, ${y}px)` }}
                            title={item.name}
                            className="absolute w-7 h-7 rounded-full bg-[var(--color-surface)] border border-[var(--color-primary-dark)] text-[var(--color-heading)] text-[9px] font-bold flex items-center justify-center shadow-xs"
                          >
                            {item.categoryLabel.slice(0, 2).toUpperCase()}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="mt-4 pt-4 border-t border-[var(--color-border)]/70 space-y-2 text-[13px]">
                  <div className="flex justify-between text-[var(--color-text)]">
                    <span>{selectedBase.name}</span>
                    <span className="font-medium">
                      ₹{selectedBase.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between text-[var(--color-text-muted)]">
                    <span>Selected Offerings ({selectedAddons.length})</span>
                    <span className="font-medium text-[var(--color-text)]">
                      ₹
                      {selectedAddons
                        .reduce((s, a) => s + a.price, 0)
                        .toLocaleString('en-IN')}
                    </span>
                  </div>
                  {qualifiesForBlessing && (
                    <div className="flex justify-between text-[#5E6D4E] font-medium">
                      <span>Samarpana Bundle Blessing (10% Off)</span>
                      <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="pt-3 border-t border-[var(--color-border)]/70 flex items-baseline justify-between">
                    <span className="font-brand text-sm uppercase tracking-[0.06em] text-[var(--color-heading)]">
                      Complete Kit Total
                    </span>
                    <span className="text-2xl font-bold text-[var(--color-heading)]">
                      ₹{finalTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={addCustomThaliToCart}
                  className="btn-primary mt-5 w-full inline-flex items-center justify-center gap-2 uppercase text-[13px]"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add Complete Kit to Cart</span>
                </button>
                <p className="text-[11.5px] text-center text-[var(--color-text-muted)] mt-2.5">
                  Packed in a traditional linen-textured gift box with printed Aarti guide.
                </p>
              </div>
            </OrnamentalCardFrame>
          </div>
        </div>
      </div>
    </section>
  );
});
