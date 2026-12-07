import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  QrCode,
  ShieldCheck,
  Store,
  Truck,
  X,
} from 'lucide-react';
import { STORE_INFO } from '../data/products';
import { useStore } from '../context/StoreContext';

type FulfillmentMode = 'vijayawada-cod' | 'store-pickup' | 'upi';

export const CheckoutModal: React.FC = () => {
  const { cart, cartSubtotal, checkoutOpen, setCheckoutOpen, clearCart } = useStore();

  const [mode, setMode] = useState<FulfillmentMode>('vijayawada-cod');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [upiId, setUpiId] = useState('');
  const [orderRef, setOrderRef] = useState<string | null>(null);
  const [confirmedSummary, setConfirmedSummary] = useState<{
    total: number;
    mode: FulfillmentMode;
    name: string;
  } | null>(null);

  if (!checkoutOpen) return null;

  const deliveryFee =
    mode === 'store-pickup' || cartSubtotal >= STORE_INFO.freeShippingThreshold ? 0 : 49;
  const grandTotal = cartSubtotal + deliveryFee;

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedRef = `SRP-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedSummary({
      total: grandTotal,
      mode,
      name: customerName || 'Devotee',
    });
    setOrderRef(generatedRef);
    clearCart();
  };

  const handleClose = () => {
    setOrderRef(null);
    setConfirmedSummary(null);
    setCheckoutOpen(false);
  };

  const whatsappText = encodeURIComponent(
    `Namaste Sri Rama Pooja Store! I just placed order ${orderRef ?? ''} for ₹${(
      confirmedSummary?.total ?? grandTotal
    ).toLocaleString('en-IN')} (${mode === 'store-pickup' ? 'Store Pickup at Satyanarayanapuram' : mode === 'upi' ? 'UPI Payment' : 'Cash on Delivery'}).`
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#29271F]/55 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-[4px] bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-primary)] p-6 sm:p-8 shadow-2xl"
        >
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close checkout"
            className="absolute top-4 right-4 w-8 h-8 rounded-[4px] bg-[var(--color-background)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-heading)] hover:border-[var(--color-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {orderRef && confirmedSummary ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 mx-auto rounded-[4px] bg-[#5E6D4E]/15 border border-[#5E6D4E]/40 flex items-center justify-center text-[#5E6D4E]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-primary-dark)]">
                Subham Bhavatu • Order Confirmed
              </p>
              <h3 className="font-heading text-2xl sm:text-3xl text-[var(--color-heading)]">
                Thank You, {confirmedSummary.name}
              </h3>
              <p className="text-sm text-[var(--color-text)] max-w-md mx-auto">
                Your order reference is <strong className="text-[var(--color-heading)]">{orderRef}</strong> for{' '}
                <strong>₹{confirmedSummary.total.toLocaleString('en-IN')}</strong>.
                {confirmedSummary.mode === 'store-pickup'
                  ? ' Your pooja kit will be ready for pickup at our Satyanarayanapuram store within 45 minutes.'
                  : ' Our Vijayawada dispatch team will coordinate delivery shortly.'}
              </p>

              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={`https://wa.me/${STORE_INFO.phoneRaw}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2 text-[13px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Order Receipt to WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleClose}
                  className="btn-secondary text-[13px]"
                >
                  Return to Store
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleConfirmOrder} className="space-y-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-primary-dark)]">
                  Sri Rama Pooja Store • Vijayawada
                </p>
                <h2 className="font-heading text-2xl text-[var(--color-heading)] mt-1">
                  Sacred Order Checkout
                </h2>
              </div>

              {/* Payment & Fulfillment Options */}
              <div>
                <p className="text-xs uppercase tracking-[0.08em] text-[var(--color-heading)] font-medium mb-2.5">
                  Choose Delivery / Payment Method
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setMode('vijayawada-cod')}
                    className={`text-left p-3.5 rounded-[4px] border transition-colors cursor-pointer ${
                      mode === 'vijayawada-cod'
                        ? 'bg-[var(--color-background)] border-[var(--color-primary-dark)]'
                        : 'bg-[var(--color-white)] border-[var(--color-border)]'
                    }`}
                  >
                    <Truck className="w-4 h-4 text-[var(--color-accent)] mb-1.5" />
                    <div className="text-xs font-bold text-[var(--color-heading)]">Cash on Delivery</div>
                    <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">
                      Same-Day Vijayawada
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMode('store-pickup')}
                    className={`text-left p-3.5 rounded-[4px] border transition-colors cursor-pointer ${
                      mode === 'store-pickup'
                        ? 'bg-[var(--color-background)] border-[var(--color-primary-dark)]'
                        : 'bg-[var(--color-white)] border-[var(--color-border)]'
                    }`}
                  >
                    <Store className="w-4 h-4 text-[var(--color-accent)] mb-1.5" />
                    <div className="text-xs font-bold text-[var(--color-heading)]">Store Pickup</div>
                    <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">
                      Satyanarayanapuram • Free
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMode('upi')}
                    className={`text-left p-3.5 rounded-[4px] border transition-colors cursor-pointer ${
                      mode === 'upi'
                        ? 'bg-[var(--color-background)] border-[var(--color-primary-dark)]'
                        : 'bg-[var(--color-white)] border-[var(--color-border)]'
                    }`}
                  >
                    <QrCode className="w-4 h-4 text-[var(--color-accent)] mb-1.5" />
                    <div className="text-xs font-bold text-[var(--color-heading)]">UPI Instant Pay</div>
                    <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">
                      GPay / PhonePe / Paytm
                    </div>
                  </button>
                </div>
              </div>

              {/* Customer Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[var(--color-heading)] mb-1 font-medium">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g., Srinivas Rao"
                    className="w-full bg-[var(--color-white)] border border-[var(--color-border)] rounded-[4px] px-3.5 py-2 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[var(--color-heading)] mb-1 font-medium">
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98480 XXXXX"
                    className="w-full bg-[var(--color-white)] border border-[var(--color-border)] rounded-[4px] px-3.5 py-2 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]"
                  />
                </div>
              </div>

              {mode === 'store-pickup' ? (
                <div className="rounded-[4px] bg-[var(--color-background)] border border-[var(--color-border)] p-4 flex items-start gap-3 text-xs">
                  <MapPin className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[var(--color-heading)]">Pickup Counter Address:</p>
                    <p className="text-[var(--color-text)] mt-0.5">{STORE_INFO.address}</p>
                    <p className="text-[var(--color-text-muted)] mt-1">{STORE_INFO.hoursWeekday}</p>
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs text-[var(--color-heading)] mb-1 font-medium">
                    Delivery Address (Vijayawada / Andhra Pradesh) *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House No., Street, Landmark, Pin Code..."
                    className="w-full bg-[var(--color-white)] border border-[var(--color-border)] rounded-[4px] px-3.5 py-2 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]"
                  />
                </div>
              )}

              {mode === 'upi' && (
                <div className="rounded-[4px] bg-[var(--color-background)] border border-[var(--color-border)] p-4 flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-20 h-20 rounded-[3px] bg-[var(--color-white)] border border-[var(--color-border)] p-1.5 flex items-center justify-center shrink-0">
                    <QrCode className="w-16 h-16 text-[var(--color-heading)]" />
                  </div>
                  <div className="flex-1 space-y-2 text-xs">
                    <p className="font-medium text-[var(--color-heading)]">
                      Simulated UPI Verification — Merchant: sriramapoojastore@okaxis
                    </p>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="Enter your UPI ID (e.g., devotee@ybl)"
                      className="w-full bg-[var(--color-white)] border border-[var(--color-border)] rounded-[4px] px-3 py-2 text-xs text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]"
                    />
                  </div>
                </div>
              )}

              {/* Order Summary */}
              <div className="rounded-[4px] bg-[var(--color-background)] border border-[var(--color-border)] p-4 space-y-2 text-xs">
                <div className="flex justify-between text-[var(--color-text-muted)]">
                  <span>Items ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
                  <span>₹{cartSubtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[var(--color-text-muted)]">
                  <span>Delivery Charge</span>
                  <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
                </div>
                <div className="pt-2 border-t border-[var(--color-border)]/70 flex justify-between items-baseline">
                  <span className="font-brand text-sm text-[var(--color-heading)] uppercase tracking-[0.06em]">
                    Payable Amount
                  </span>
                  <span className="text-xl font-bold text-[var(--color-heading)]">
                    ₹{grandTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={cart.length === 0}
                className="btn-primary w-full inline-flex items-center justify-center gap-2 uppercase text-[13px] disabled:opacity-50"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>
                  {mode === 'upi'
                    ? `Verify UPI & Complete Order (₹${grandTotal.toLocaleString('en-IN')})`
                    : `Confirm Order (₹${grandTotal.toLocaleString('en-IN')})`}
                </span>
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
