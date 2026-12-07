import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Minus, Plus, ShieldCheck, ShoppingBag, Star, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [variantIdx, setVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setVariantIdx(0);
    setQuantity(1);
  }, [quickViewProduct?.id]);

  if (!quickViewProduct) return null;

  const activeVariant =
    quickViewProduct.variants[variantIdx] ?? quickViewProduct.variants[0];
  const wishlisted = isWishlisted(quickViewProduct.id);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#29271F]/55 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 8 }}
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[4px] bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-primary)] shadow-[0_20px_48px_-12px_rgba(41,39,31,0.3)]"
        >
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            aria-label="Close quick view"
            className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-[4px] bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-heading)] hover:border-[var(--color-primary)] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Photo */}
            <div className="md:col-span-5 bg-[var(--color-background)] p-5 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[var(--color-border)]">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[3px] border border-[var(--color-border)]">
                <img
                  src={quickViewProduct.image}
                  alt={quickViewProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {quickViewProduct.festivals.map((f) => (
                  <span
                    key={f}
                    className="px-2.5 py-0.5 rounded-[3px] bg-[var(--color-surface)] border border-[var(--color-border)] text-[11px] text-[var(--color-heading)]"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Details */}
            <div className="md:col-span-7 p-6 space-y-4">
              <div>
                <div className="flex items-center gap-2 text-[12px] text-[var(--color-primary-dark)]">
                  <span className="uppercase tracking-[0.08em] font-medium">
                    {quickViewProduct.material}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-[var(--color-heading)]">
                    <Star className="w-3.5 h-3.5 fill-[var(--color-primary)] text-[var(--color-primary)]" />
                    {quickViewProduct.rating.toFixed(1)} ({quickViewProduct.reviewCount} reviews)
                  </span>
                </div>
                <h3 className="font-heading text-2xl text-[var(--color-heading)] mt-1">
                  {quickViewProduct.name}
                </h3>
                <p className="text-[12px] text-[var(--color-primary-dark)] mt-0.5">
                  {quickViewProduct.teluguSubtitle}
                </p>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold text-[var(--color-heading)]">
                  ₹{activeVariant.price.toLocaleString('en-IN')}
                </span>
                {activeVariant.compareAtPrice ? (
                  <span className="text-sm text-[var(--color-text-muted)] line-through">
                    ₹{activeVariant.compareAtPrice.toLocaleString('en-IN')}
                  </span>
                ) : null}
                <span className="text-[12px] text-[#5E6D4E] font-medium">
                  {activeVariant.stockCount <= 4
                    ? `Only ${activeVariant.stockCount} left in Vijayawada store`
                    : 'In Stock • Ready for Dispatch'}
                </span>
              </div>

              <p className="text-[14px] text-[var(--color-text)] leading-relaxed">
                {quickViewProduct.shortDescription}
              </p>

              {/* Variant Selection */}
              <div>
                <p className="text-[11px] uppercase tracking-[0.08em] text-[var(--color-heading)] font-semibold mb-2">
                  Select Weight / Size (SKU: {activeVariant.sku})
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.variants.map((v, idx) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVariantIdx(idx)}
                      className={`px-3 py-1.5 rounded-[4px] text-[12.5px] border transition-colors cursor-pointer ${
                        idx === variantIdx
                          ? 'bg-[var(--color-background)] border-[var(--color-primary-dark)] text-[var(--color-heading)] font-medium'
                          : 'bg-[var(--color-white)] border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-primary)]'
                      }`}
                    >
                      {v.label} — ₹{v.price.toLocaleString('en-IN')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ritual Usage & Origin */}
              <div className="rounded-[4px] bg-[var(--color-background)] border border-[var(--color-border)] p-3.5 space-y-1.5 text-[12.5px]">
                <p className="text-[var(--color-text)]">
                  <strong className="text-[var(--color-heading)]">Ritual Usage:</strong>{' '}
                  {quickViewProduct.ritualUsage}
                </p>
                <p className="text-[var(--color-text-muted)] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[var(--color-primary)] shrink-0" />
                  <span>{quickViewProduct.originNote}</span>
                </p>
              </div>

              {/* Quantity & Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-[4px] border border-[var(--color-border)] bg-[var(--color-white)]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-2.5 text-[var(--color-heading)] hover:bg-[var(--color-background)] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-sm font-medium">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-2.5 text-[var(--color-heading)] hover:bg-[var(--color-background)] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(quickViewProduct, activeVariant, quantity);
                    setQuickViewProduct(null);
                  }}
                  className="btn-primary flex-1 inline-flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    Add to Cart • ₹{(activeVariant.price * quantity).toLocaleString('en-IN')}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  aria-label="Toggle wishlist"
                  className={`p-2.5 rounded-[4px] border transition-colors cursor-pointer ${
                    wishlisted
                      ? 'bg-[var(--color-accent)] border-[var(--color-primary)] text-[var(--color-white)]'
                      : 'border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-heading)] hover:border-[var(--color-primary)]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
