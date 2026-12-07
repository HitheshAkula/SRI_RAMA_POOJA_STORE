import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

export const WishlistDrawer: React.FC = () => {
  const {
    wishlist,
    wishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    setQuickViewProduct,
  } = useStore();

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <AnimatePresence>
      {wishlistOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#29271F]/45 backdrop-blur-xs">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="w-full max-w-md h-full bg-[var(--color-background)] text-[var(--color-text)] border-l border-[var(--color-border)] flex flex-col shadow-2xl"
          >
            <div className="px-6 py-4 border-b border-[var(--color-border)] flex items-center justify-between bg-[var(--color-surface)]">
              <div className="flex items-center gap-2.5">
                <Heart className="w-5 h-5 text-[var(--color-accent)] fill-[var(--color-accent)]" />
                <h2 className="font-brand text-lg text-[var(--color-heading)] tracking-[0.04em]">
                  Saved Essentials ({savedProducts.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                aria-label="Close wishlist"
                className="p-1.5 rounded-[4px] border border-[var(--color-border)] text-[var(--color-heading)] hover:border-[var(--color-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3.5">
              {savedProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <Heart className="w-10 h-10 text-[var(--color-ornament)] mb-3" strokeWidth={1.4} />
                  <p className="font-heading text-lg text-[var(--color-heading)]">
                    No Saved Items Yet
                  </p>
                  <p className="text-[13px] text-[var(--color-text-muted)] mt-2 max-w-xs">
                    Tap the heart icon on any idol, brass lamp, or Vratam kit to save it for your next pooja.
                  </p>
                </div>
              ) : (
                savedProducts.map((product) => {
                  const defaultVariant = product.variants[0];
                  return (
                    <div
                      key={product.id}
                      className="rounded-[4px] bg-[var(--color-surface)] border border-[var(--color-border)] p-3.5 flex gap-3.5"
                    >
                      <div
                        onClick={() => {
                          setWishlistOpen(false);
                          setQuickViewProduct(product);
                        }}
                        className="w-16 h-16 rounded-[3px] bg-[var(--color-white)] border border-[var(--color-border)]/75 overflow-hidden shrink-0 cursor-pointer"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-heading text-[14px] text-[var(--color-heading)] leading-snug">
                            {product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(product.id)}
                            aria-label="Remove from wishlist"
                            className="text-[var(--color-text-muted)] hover:text-[var(--color-accent)] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[12.5px] text-[var(--color-primary-dark)] mt-1 font-medium">
                          ₹{defaultVariant.price.toLocaleString('en-IN')} • {defaultVariant.label}
                        </p>
                        <div className="mt-3 flex gap-2">
                          <button
                            type="button"
                            onClick={() => addToCart(product, defaultVariant, 1)}
                            className="btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px]"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Move to Cart</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setWishlistOpen(false);
                              setQuickViewProduct(product);
                            }}
                            className="btn-secondary px-3 py-1.5 text-[12px]"
                          >
                            Variants
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
