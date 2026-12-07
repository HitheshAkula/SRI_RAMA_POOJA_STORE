import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { PRODUCTS, THALI_ADDONS, THALI_BASES } from '../data/products';
import {
  CartItem,
  CategoryId,
  FestivalTag,
  MaterialType,
  Product,
  ProductVariant,
  SortOption,
} from '../types/store';

interface ThaliState {
  baseId: string;
  addonIds: string[];
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  thaliState: ThaliState;
  cartCount: number;
  cartSubtotal: number;
  cartOpen: boolean;
  wishlistOpen: boolean;
  checkoutOpen: boolean;
  quickViewProduct: Product | null;
  toastMessage: string | null;
  selectedCategory: CategoryId;
  selectedFestival: FestivalTag | 'All';
  selectedMaterial: MaterialType | 'All';
  maxPrice: number;
  sortBy: SortOption;
  searchQuery: string;
  setCartOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setCheckoutOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  setSelectedCategory: (cat: CategoryId) => void;
  setSelectedFestival: (fest: FestivalTag | 'All') => void;
  setSelectedMaterial: (mat: MaterialType | 'All') => void;
  setMaxPrice: (price: number) => void;
  setSortBy: (sort: SortOption) => void;
  setSearchQuery: (q: string) => void;
  resetFilters: () => void;
  addToCart: (product: Product, variant: ProductVariant, quantity?: number) => void;
  addCustomThaliToCart: () => void;
  updateCartQuantity: (cartKey: string, delta: number) => void;
  removeFromCart: (cartKey: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  setThaliBase: (baseId: string) => void;
  toggleThaliAddon: (addonId: string) => void;
  showToast: (msg: string) => void;
  navigateToCatalogWithCategory: (category: CategoryId) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_STORAGE_KEY = 'srps_cart_v1';
const WISHLIST_STORAGE_KEY = 'srps_wishlist_v1';
const THALI_STORAGE_KEY = 'srps_thali_v1';

const DEFAULT_THALI: ThaliState = {
  baseId: THALI_BASES[0].id,
  addonIds: ['addon-agarbatti', 'addon-camphor', 'addon-kumkum-haldi', 'addon-cotton-wicks'],
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => loadFromStorage(CART_STORAGE_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    loadFromStorage(WISHLIST_STORAGE_KEY, ['sri-rama-parivar-panchaloha', 'pure-bhimseni-camphor'])
  );
  const [thaliState, setThaliState] = useState<ThaliState>(() =>
    loadFromStorage(THALI_STORAGE_KEY, DEFAULT_THALI)
  );

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [selectedFestival, setSelectedFestival] = useState<FestivalTag | 'All'>('All');
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialType | 'All'>('All');
  const [maxPrice, setMaxPrice] = useState<number>(12000);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(THALI_STORAGE_KEY, JSON.stringify(thaliState));
    } catch {
      // Ignore storage quota errors
    }
  }, [thaliState]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const addToCart = useCallback(
    (product: Product, variant: ProductVariant, quantity = 1) => {
      const cartKey = `${product.id}__${variant.id}`;
      setCart((prev) => {
        const existing = prev.find((i) => i.cartKey === cartKey);
        if (existing) {
          return prev.map((i) =>
            i.cartKey === cartKey ? { ...i, quantity: i.quantity + quantity } : i
          );
        }
        return [
          ...prev,
          {
            cartKey,
            productId: product.id,
            name: product.name,
            variantLabel: variant.label,
            price: variant.price,
            quantity,
            artwork: product.artwork,
            image: product.image,
          },
        ];
      });
      showToast(`Added "${product.name}" (${variant.label}) to your Pooja Cart`);
    },
    [showToast]
  );

  const addCustomThaliToCart = useCallback(() => {
    const base = THALI_BASES.find((b) => b.id === thaliState.baseId) ?? THALI_BASES[0];
    const selectedAddons = THALI_ADDONS.filter((a) => thaliState.addonIds.includes(a.id));
    const rawTotal =
      base.price + selectedAddons.reduce((sum, item) => sum + item.price, 0);
    const hasBlessingDiscount = selectedAddons.length >= 5;
    const discountAmount = hasBlessingDiscount ? Math.round(rawTotal * 0.1) : 0;
    const finalPrice = rawTotal - discountAmount;
    const addonKeyPart = [...thaliState.addonIds].sort().join('-') || 'base-only';
    const cartKey = `custom-thali__${base.id}__${addonKeyPart}`;

    const details = [
      base.name,
      ...selectedAddons.map((a) => `${a.name} (${a.quantityNote})`),
    ];

    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          cartKey,
          productId: 'custom-pooja-thali',
          name: `Custom Pooja Thali Kit (${base.diameter})`,
          variantLabel: `${selectedAddons.length} Sacred Offerings${
            hasBlessingDiscount ? ' • 10% Samarpana Savings' : ''
          }`,
          price: finalPrice,
          quantity: 1,
          artwork: 'custom-thali',
          isCustomThali: true,
          customThaliDetails: details,
        },
      ];
    });
    setCartOpen(true);
    showToast('Complete Custom Pooja Thali Kit added to Cart');
  }, [thaliState, showToast]);

  const updateCartQuantity = useCallback((cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (product) {
          showToast(
            exists
              ? `Removed "${product.name}" from Saved Essentials`
              : `Saved "${product.name}" to your Wishlist`
          );
        }
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const setThaliBase = useCallback((baseId: string) => {
    setThaliState((prev) => ({ ...prev, baseId }));
  }, []);

  const toggleThaliAddon = useCallback((addonId: string) => {
    setThaliState((prev) => {
      const exists = prev.addonIds.includes(addonId);
      return {
        ...prev,
        addonIds: exists
          ? prev.addonIds.filter((id) => id !== addonId)
          : [...prev.addonIds, addonId],
      };
    });
  }, []);

  const resetFilters = useCallback(() => {
    setSelectedCategory('all');
    setSelectedFestival('All');
    setSelectedMaterial('All');
    setMaxPrice(12000);
    setSortBy('featured');
    setSearchQuery('');
  }, []);

  const navigateToCatalogWithCategory = useCallback((category: CategoryId) => {
    setSelectedCategory(category);
    setSelectedFestival('All');
    setSelectedMaterial('All');
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      thaliState,
      cartCount,
      cartSubtotal,
      cartOpen,
      wishlistOpen,
      checkoutOpen,
      quickViewProduct,
      toastMessage,
      selectedCategory,
      selectedFestival,
      selectedMaterial,
      maxPrice,
      sortBy,
      searchQuery,
      setCartOpen,
      setWishlistOpen,
      setCheckoutOpen,
      setQuickViewProduct,
      setSelectedCategory,
      setSelectedFestival,
      setSelectedMaterial,
      setMaxPrice,
      setSortBy,
      setSearchQuery,
      resetFilters,
      addToCart,
      addCustomThaliToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      setThaliBase,
      toggleThaliAddon,
      showToast,
      navigateToCatalogWithCategory,
    }),
    [
      cart,
      wishlist,
      thaliState,
      cartCount,
      cartSubtotal,
      cartOpen,
      wishlistOpen,
      checkoutOpen,
      quickViewProduct,
      toastMessage,
      selectedCategory,
      selectedFestival,
      selectedMaterial,
      maxPrice,
      sortBy,
      searchQuery,
      resetFilters,
      addToCart,
      addCustomThaliToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      setThaliBase,
      toggleThaliAddon,
      showToast,
      navigateToCatalogWithCategory,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
