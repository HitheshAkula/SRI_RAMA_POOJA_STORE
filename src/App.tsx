import React, { Suspense, lazy, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { HeroSanctum } from './components/HeroSanctum';
import { CategoryArchGrid } from './components/CategoryArchGrid';
import { ProductCatalog } from './components/ProductCatalog';
import { ThaliBuilder } from './components/ThaliBuilder';
import { StoreLocationFooter } from './components/StoreLocationFooter';
import { BotanicalMargins } from './components/HeritageGraphics';

const QuickViewModal = lazy(() =>
  import('./components/QuickViewModal').then((m) => ({ default: m.QuickViewModal }))
);
const CartDrawer = lazy(() =>
  import('./components/CartDrawer').then((m) => ({ default: m.CartDrawer }))
);
const WishlistDrawer = lazy(() =>
  import('./components/WishlistDrawer').then((m) => ({ default: m.WishlistDrawer }))
);
const CheckoutModal = lazy(() =>
  import('./components/CheckoutModal').then((m) => ({ default: m.CheckoutModal }))
);

const ToastBanner: React.FC = () => {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-[4px] bg-[var(--color-surface)] border border-[var(--color-primary)] text-[var(--color-heading)] text-xs font-medium shadow-lg flex items-center gap-2 max-w-[90vw] transition-opacity duration-200"
    >
      <CheckCircle2 className="w-4 h-4 text-[var(--color-accent)] shrink-0" />
      <span className="truncate">{toastMessage}</span>
    </div>
  );
};

const DeferredOverlays: React.FC = () => {
  const { quickViewProduct, cartOpen, wishlistOpen, checkoutOpen } = useStore();
  const [mountCart, setMountCart] = useState(false);
  const [mountWishlist, setMountWishlist] = useState(false);

  useEffect(() => {
    if (cartOpen) setMountCart(true);
  }, [cartOpen]);

  useEffect(() => {
    if (wishlistOpen) setMountWishlist(true);
  }, [wishlistOpen]);

  return (
    <Suspense fallback={null}>
      {quickViewProduct && <QuickViewModal />}
      {mountCart && <CartDrawer />}
      {mountWishlist && <WishlistDrawer />}
      {checkoutOpen && <CheckoutModal />}
    </Suspense>
  );
};

export function App() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-[var(--color-background)] text-[var(--color-text)] relative">
        <BotanicalMargins />
        <Header />
        <main className="flex-1">
          <HeroSanctum />
          <CategoryArchGrid />
          <ProductCatalog />
          <ThaliBuilder />
          <StoreLocationFooter />
        </main>
        <DeferredOverlays />
        <ToastBanner />
      </div>
    </StoreProvider>
  );
}

export default App;
