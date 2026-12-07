import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingCart,
  Sparkles,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { STORE_INFO } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductArtwork } from './ProductArtwork';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartOpen,
    setCartOpen,
    setCheckoutOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  const threshold = STORE_INFO.freeShippingThreshold;
  const remaining = Math.max(0, threshold - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / threshold) * 100);

  return (
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#29271F]/45 backdrop-blur-xs">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="w-full max-w-md h-full bg-[var(--color-background)] text-[var(--color-text)] border-l border-[var(--color-border)] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-[var(--color-border)] flex items-center justify-between bg-[var(--color-surface)]">
              <div className="flex items-center gap-2.5">
                <ShoppingCart className="w-5 h-5 text-[var(--color-primary-dark)]" strokeWidth={1.6} />
                <h2 className="font-brand text-lg text-[var(--color-heading)] tracking-[0.04em]">
                  Your Pooja Cart ({cartCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="p-1.5 rounded-[4px] border border-[var(--color-border)] text-[var(--color-heading)] hover:border-[var(--color-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free Shipping Progress Bar */}
            <div className="px-6 py-3 bg-[var(--color-surface)] border-b border-[var(--color-border)]/70">
              <div className="flex items-center gap-2 text-[12.5px] text-[var(--color-text)] mb-1.5">
                <Truck className="w-4 h-4 text-[var(--color-primary-dark)] shrink-0" />
                {remaining === 0 ? (
                  <span className="font-medium text-[#5E6D4E]">
                    You unlocked FREE Same-Day Vijayawada / AP Delivery
                  </span>
                ) : (
                  <span>
                    Add <strong className="text-[var(--color-heading)]">₹{remaining.toLocaleString('en-IN')}</strong> more for{' '}
                    <strong>Free Local Delivery</strong>
                  </span>
                )}
              </div>
              <div className="w-full h-1.5 rounded-[2px] bg-[var(--color-background)] border border-[var(--color-border)] overflow-hidden">
                <div
                  className="h-full bg-[var(--color-accent)] transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3.5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-[4px] bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-primary)] mb-4">
                    <Sparkles className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <p className="font-heading text-lg text-[var(--color-heading)]">
                    Your Sacred Cart is Empty
                  </p>
                  <p className="text-[13px] text-[var(--color-text-muted)] mt-2 max-w-xs">
                    Explore our Panchaloha idols, Kuthuvilakku lamps, or build your custom Pooja Thali.
                  </p>
                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    className="btn-primary mt-5"
                  >
                    Browse Sacred Offerings
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.cartKey}
                    className="rounded-[4px] bg-[var(--color-surface)] border border-[var(--color-border)] p-3.5 flex gap-3.5"
                  >
                    <div className="w-16 h-16 rounded-[3px] bg-[var(--color-white)] border border-[var(--color-border)]/75 overflow-hidden shrink-0 flex items-center justify-center">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ProductArtwork artwork={item.artwork} className="w-14 h-14" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-heading text-[14px] text-[var(--color-heading)] leading-snug">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.cartKey)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-[12px] text-[var(--color-primary-dark)] mt-0.5">
                        {item.variantLabel}
                      </p>

                      {item.customThaliDetails && item.customThaliDetails.length > 0 && (
                        <ul className="mt-2 pl-2.5 border-l border-[var(--color-border)] space-y-0.5 text-[11px] text-[var(--color-text-muted)]">
                          {item.customThaliDetails.map((d, idx) => (
                            <li key={idx}>• {d}</li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-[4px] border border-[var(--color-border)] bg-[var(--color-white)]">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.cartKey, -1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-[var(--color-heading)] hover:bg-[var(--color-background)] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-medium">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.cartKey, 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-[var(--color-heading)] hover:bg-[var(--color-background)] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-[14px] font-bold text-[var(--color-heading)]">
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-[var(--color-border)] bg-[var(--color-surface)] space-y-4">
                <div className="space-y-1.5 text-[13px]">
                  <div className="flex justify-between text-[var(--color-text-muted)]">
                    <span>Subtotal</span>
                    <span>₹{cartSubtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-[var(--color-text-muted)]">
                    <span>Local Vijayawada Delivery</span>
                    <span>{remaining === 0 ? 'FREE' : '₹49 (or Free Store Pickup)'}</span>
                  </div>
                  <div className="pt-2 border-t border-[var(--color-border)]/70 flex justify-between items-baseline">
                    <span className="font-brand text-sm uppercase tracking-[0.06em] text-[var(--color-heading)]">
                      Estimated Total
                    </span>
                    <span className="text-xl font-bold text-[var(--color-heading)]">
                      ₹{cartSubtotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    setCheckoutOpen(true);
                  }}
                  className="btn-primary w-full inline-flex items-center justify-center gap-2 uppercase text-[13px]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
