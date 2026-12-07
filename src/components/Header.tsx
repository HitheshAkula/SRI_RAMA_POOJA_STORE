import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Heart, Menu, Search, ShoppingCart, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

export const Header: React.FC = memo(() => {
  const {
    cartCount,
    wishlist,
    setCartOpen,
    setWishlistOpen,
    setQuickViewProduct,
    searchQuery,
    setSearchQuery,
    navigateToCatalogWithCategory,
    selectedCategory,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>('Home');
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!searchOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside, { passive: true });
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [searchOpen]);

  const predictiveResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.festivals.some((f) => f.toLowerCase().includes(q))
    ).slice(0, 5);
  }, [searchQuery]);

  const scrollToSection = useCallback((id: string, navLabel: string) => {
    setActiveNav(navLabel);
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const navItems = useMemo(
    () => [
      { label: 'Home', action: () => scrollToSection('hero', 'Home') },
      {
        label: 'Pooja Kits',
        action: () => {
          setActiveNav('Pooja Kits');
          navigateToCatalogWithCategory('festival-kits');
        },
      },
      {
        label: 'Vedic Fragrances',
        action: () => {
          setActiveNav('Vedic Fragrances');
          navigateToCatalogWithCategory('incense');
        },
      },
      {
        label: 'Idols & Brass',
        action: () => {
          setActiveNav('Idols & Brass');
          navigateToCatalogWithCategory('brass-idols');
        },
      },
      {
        label: 'Ritual Essentials',
        action: () => {
          setActiveNav('Ritual Essentials');
          navigateToCatalogWithCategory('powders-oils');
        },
      },
      {
        label: 'Build Your Thali',
        action: () => scrollToSection('thali-builder', 'Build Your Thali'),
      },
      {
        label: 'Visit Store',
        action: () => scrollToSection('visit-store', 'Visit Store'),
      },
    ],
    [navigateToCatalogWithCategory, scrollToSection]
  );

  const isNavItemActive = (label: string) => {
    if (label === 'Pooja Kits' && selectedCategory === 'festival-kits') return true;
    if (label === 'Vedic Fragrances' && selectedCategory === 'incense') return true;
    if (
      label === 'Idols & Brass' &&
      (selectedCategory === 'brass-idols' ||
        selectedCategory === 'brassware' ||
        selectedCategory === 'idols')
    ) {
      return true;
    }
    if (label === 'Ritual Essentials' && selectedCategory === 'powders-oils') return true;
    return activeNav === label;
  };

  return (
    <header className="sticky top-0 z-40 bg-[var(--color-background)] border-b border-[var(--color-border)]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-16 lg:h-[80px] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => scrollToSection('hero', 'Home')}
          className="text-left shrink-0 cursor-pointer group"
        >
          <span className="brand-logo block text-[19px] sm:text-[24px] lg:text-[28px] tracking-[0.06em] uppercase text-[var(--color-primary)] group-hover:text-[var(--color-primary-dark)] transition-colors leading-none">
            SRI RAMA POOJA
          </span>
        </button>

        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-5">
          {navItems.map((item) => {
            const active = isNavItemActive(item.label);
            return (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className={`relative py-1.5 text-[14px] font-normal tracking-[0.01em] transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'text-[var(--color-heading)] font-medium'
                    : 'text-[var(--color-text)] hover:text-[var(--color-heading)]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[var(--color-primary)]" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3.5 sm:gap-4 shrink-0">
          <div ref={searchBoxRef} className="relative">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search pooja essentials"
              className="p-1.5 text-[var(--color-text)] hover:text-[var(--color-heading)] transition-colors cursor-pointer"
            >
              <Search className="w-[19px] h-[19px]" strokeWidth={1.5} />
            </button>

            {searchOpen && (
              <div className="absolute right-0 mt-3 w-72 sm:w-80 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[4px] shadow-[0_12px_28px_-8px_rgba(82,62,32,0.18)] overflow-hidden z-50">
                <div className="p-2.5 border-b border-[var(--color-border)]/60 flex items-center gap-2 bg-[var(--color-white)]">
                  <Search
                    className="w-4 h-4 text-[var(--color-primary)] shrink-0"
                    strokeWidth={1.5}
                  />
                  <input
                    autoFocus
                    type="text"
                    aria-label="Search pooja products"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search idols, camphor, kits..."
                    className="w-full bg-transparent text-[13px] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      aria-label="Clear search query"
                      onClick={() => setSearchQuery('')}
                      className="text-[var(--color-text-muted)] hover:text-[var(--color-heading)] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {searchQuery.trim().length > 0 && (
                  <div className="divide-y divide-[var(--color-border)]/50 max-h-72 overflow-y-auto">
                    {predictiveResults.length > 0 ? (
                      <>
                        {predictiveResults.map((prod) => (
                          <button
                            key={prod.id}
                            type="button"
                            onClick={() => {
                              setQuickViewProduct(prod);
                              setSearchOpen(false);
                            }}
                            className="w-full flex items-center gap-3 p-2.5 hover:bg-[var(--color-background)] transition-colors text-left cursor-pointer"
                          >
                            <img
                              src={prod.image}
                              alt={prod.name}
                              width={44}
                              height={44}
                              loading="lazy"
                              decoding="async"
                              className="w-11 h-11 rounded-[3px] object-cover border border-[var(--color-border)] shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="text-[13px] font-medium text-[var(--color-heading)] truncate">
                                {prod.name}
                              </p>
                              <p className="text-[12px] text-[var(--color-text-muted)]">
                                ₹{prod.variants[0].price.toLocaleString('en-IN')} • {prod.material}
                              </p>
                            </div>
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            scrollToSection('catalog', 'Home');
                          }}
                          className="w-full py-2 text-[12px] text-[var(--color-accent)] font-medium hover:bg-[var(--color-background)] cursor-pointer"
                        >
                          View all matches in catalog →
                        </button>
                      </>
                    ) : (
                      <div className="p-4 text-xs text-[var(--color-text-muted)] text-center">
                        No offerings matched "{searchQuery}".
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Open shopping cart"
            className="relative p-1.5 text-[var(--color-text)] hover:text-[var(--color-heading)] transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-[20px] h-[20px]" strokeWidth={1.5} />
            <span className="absolute -top-0.5 -right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[var(--color-accent)] text-[var(--color-white)] text-[10px] font-bold flex items-center justify-center leading-none">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            aria-label="Open saved wishlist"
            className="relative p-1.5 text-[var(--color-text)] hover:text-[var(--color-heading)] transition-colors cursor-pointer"
          >
            <Heart className="w-[19px] h-[19px]" strokeWidth={1.5} />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[var(--color-accent)]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="xl:hidden p-1.5 text-[var(--color-heading)] border border-[var(--color-border)] rounded-[4px] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="px-4 py-4 space-y-2 max-w-[1160px] mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    item.action();
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left px-3 py-2.5 rounded-[4px] border text-[13px] transition-colors cursor-pointer ${
                    isNavItemActive(item.label)
                      ? 'bg-[var(--color-background)] border-[var(--color-primary)] text-[var(--color-heading)] font-medium'
                      : 'bg-[var(--color-white)] border-[var(--color-border)]/70 text-[var(--color-text)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
});
