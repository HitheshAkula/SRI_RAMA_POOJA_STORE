import React, { memo, useEffect, useMemo, useState } from 'react';
import {
  Eye,
  Heart,
  RotateCcw,
  ShoppingBag,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import {
  CategoryId,
  FestivalTag,
  MaterialType,
  Product,
  SortOption,
} from '../types/store';
import { HeritageSectionHeading, OrnamentalCardFrame } from './HeritageGraphics';

const FESTIVALS: Array<FestivalTag | 'All'> = [
  'All',
  'Daily Pooja',
  'Sri Rama Navami',
  'Satyanarayana Vratam',
  'Varalakshmi Vratham',
  'Vinayaka Chavithi',
  'Diwali & Karthika Masam',
];

const MATERIALS: Array<MaterialType | 'All'> = [
  'All',
  'Pure Brass',
  'Panchaloha',
  'Organic Herbal',
  'Pure Camphor & Resin',
  'Handloom Silk & Cotton',
  'Curated Pooja Set',
];

const ProductCard: React.FC<{ product: Product }> = memo(({ product }) => {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const variant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const wishlisted = isWishlisted(product.id);

  return (
    <OrnamentalCardFrame className="group h-full">
      {/* Photo Container */}
      <div className="p-2 pb-0 relative">
        <div
          onClick={() => setQuickViewProduct(product)}
          className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-[var(--color-border)]/70 bg-[var(--color-sage)]/15 cursor-pointer"
        >
          <img
            src={product.image}
            alt={product.name}
            width={720}
            height={538}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />

          {/* Top-left subtle badge */}
          {product.badge ? (
            <span className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 max-w-[calc(100%-42px)] truncate px-1.5 sm:px-2 py-0.5 rounded-[2px] bg-[var(--color-surface)]/95 border border-[var(--color-border)] text-[9px] sm:text-[10px] uppercase tracking-[0.06em] text-[var(--color-heading)] font-medium">
              {product.badge}
            </span>
          ) : null}

          {/* Top-right wishlist button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            className={`absolute top-2 right-2 w-7 h-7 rounded-[3px] border flex items-center justify-center transition-colors cursor-pointer ${
              wishlisted
                ? 'bg-[var(--color-accent)] border-[var(--color-primary)] text-[var(--color-white)]'
                : 'bg-[var(--color-surface)]/92 border-[var(--color-border)] text-[var(--color-heading)] hover:border-[var(--color-primary)]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${wishlisted ? 'fill-current' : ''}`} strokeWidth={1.6} />
          </button>

          {/* Subtle Quick View button on hover */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-[3px] bg-[var(--color-surface)]/95 border border-[var(--color-primary)] text-[11px] uppercase tracking-[0.06em] text-[var(--color-heading)] cursor-pointer whitespace-nowrap"
          >
            <Eye className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--color-text-muted)] mb-1">
          <span className="flex items-center gap-1 text-[var(--color-heading)]">
            <Star className="w-3 h-3 fill-[var(--color-primary)] text-[var(--color-primary)]" />
            <span>{product.rating.toFixed(1)}</span>
            <span className="text-[var(--color-text-muted)]">({product.reviewCount})</span>
          </span>
          <span
            className={`text-[10px] uppercase tracking-[0.06em] font-medium ${
              product.stockStatus === 'Low Stock'
                ? 'text-[var(--color-accent)]'
                : 'text-[#5E6D4E]'
            }`}
          >
            {product.stockStatus}
          </span>
        </div>

        <h3
          onClick={() => setQuickViewProduct(product)}
          className="font-heading text-[15px] sm:text-[16px] text-[var(--color-heading)] leading-snug text-center hover:text-[var(--color-accent)] transition-colors cursor-pointer"
        >
          {product.name}
        </h3>

        <p className="text-[11px] text-[var(--color-primary-dark)] text-center mt-0.5">
          {product.teluguSubtitle}
        </p>

        <p className="text-[12.5px] sm:text-[13px] text-[var(--color-text-muted)] text-center mt-2 line-clamp-2 leading-relaxed">
          {product.shortDescription}
        </p>

        {/* Variants */}
        <div className="mt-3 flex flex-wrap justify-center gap-1.5">
          {product.variants.map((v, idx) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setSelectedVariantIdx(idx)}
              className={`px-2 py-0.5 rounded-[3px] text-[10.5px] border transition-colors cursor-pointer ${
                idx === selectedVariantIdx
                  ? 'bg-[var(--color-background)] border-[var(--color-primary)] text-[var(--color-heading)] font-medium'
                  : 'bg-[var(--color-white)] border-[var(--color-border)]/70 text-[var(--color-text-muted)] hover:border-[var(--color-primary)]'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>

        {/* Price + Terracotta Add Button */}
        <div className="mt-auto pt-3 sm:pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-[var(--color-border)]/50">
          <div className="min-w-0">
            <div className="flex items-baseline flex-wrap gap-1.5">
              <span className="text-[15px] sm:text-[16px] font-bold text-[var(--color-heading)]">
                ₹{variant.price.toLocaleString('en-IN')}
              </span>
              {variant.compareAtPrice ? (
                <span className="text-[11px] text-[var(--color-text-muted)] line-through">
                  ₹{variant.compareAtPrice.toLocaleString('en-IN')}
                </span>
              ) : null}
            </div>
          </div>

          <button
            type="button"
            onClick={() => addToCart(product, variant, 1)}
            className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3 py-1.5 sm:py-2 text-[12px] shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.7} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </OrnamentalCardFrame>
  );
});

export const ProductCatalog: React.FC = memo(() => {
  const {
    selectedCategory,
    setSelectedCategory,
    selectedFestival,
    setSelectedFestival,
    selectedMaterial,
    setSelectedMaterial,
    maxPrice,
    setMaxPrice,
    sortBy,
    setSortBy,
    searchQuery,
    setSearchQuery,
    resetFilters,
  } = useStore();

  const [debouncedQuery, setDebouncedQuery] = useState(searchQuery);

  useEffect(() => {
    const t = window.setTimeout(() => setDebouncedQuery(searchQuery), 150);
    return () => window.clearTimeout(t);
  }, [searchQuery]);

  const filteredProducts = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory === 'brass-idols') {
        if (p.category !== 'brassware' && p.category !== 'idols') return false;
      } else if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }
      if (selectedFestival !== 'All' && !p.festivals.includes(selectedFestival)) return false;
      if (selectedMaterial !== 'All' && p.material !== selectedMaterial) return false;
      const basePrice = p.variants[0].price;
      if (basePrice > maxPrice) return false;
      if (q) {
        const matches =
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.festivals.some((f) => f.toLowerCase().includes(q));
        if (!matches) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.variants[0].price - b.variants[0].price;
      if (sortBy === 'price-desc') return b.variants[0].price - a.variants[0].price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [selectedCategory, selectedFestival, selectedMaterial, maxPrice, sortBy, debouncedQuery]);

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedFestival !== 'All' ||
    selectedMaterial !== 'All' ||
    maxPrice < 12000 ||
    searchQuery.trim() !== '';

  return (
    <section id="catalog" className="relative z-10 py-10 sm:py-14">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <HeritageSectionHeading
          title="Sacred Offerings"
          subtitle="Handpicked Panchaloha idols, Kumbakonam brassware, natural resins, and complete Vratam kits."
        />

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-1.5 rounded-[4px] text-[12.5px] border transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[var(--color-accent)] text-[var(--color-white)] border-[var(--color-primary)] font-medium'
                : 'bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-primary)]'
            }`}
          >
            All Offerings ({PRODUCTS.length})
          </button>
          <button
            type="button"
            onClick={() => setSelectedCategory('brass-idols')}
            className={`px-3.5 py-1.5 rounded-[4px] text-[12.5px] border transition-colors cursor-pointer ${
              selectedCategory === 'brass-idols'
                ? 'bg-[var(--color-accent)] text-[var(--color-white)] border-[var(--color-primary)] font-medium'
                : 'bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-primary)]'
            }`}
          >
            Brass &amp; Idols
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id as CategoryId)}
              className={`px-3.5 py-1.5 rounded-[4px] text-[12.5px] border transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[var(--color-accent)] text-[var(--color-white)] border-[var(--color-primary)] font-medium'
                  : 'bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-primary)]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Filter & Sort Bar */}
        <div className="rounded-[4px] bg-[var(--color-surface)] border border-[var(--color-border)] p-4 mb-8 shadow-[0_4px_16px_-6px_var(--color-shadow)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            <div>
              <label
                htmlFor="filter-festival"
                className="block text-[11px] uppercase tracking-[0.08em] text-[var(--color-heading)] mb-1 font-medium"
              >
                Festival / Occasion
              </label>
              <select
                id="filter-festival"
                value={selectedFestival}
                onChange={(e) => setSelectedFestival(e.target.value as FestivalTag | 'All')}
                className="w-full bg-[var(--color-white)] border border-[var(--color-border)] rounded-[4px] px-3 py-2 text-[13px] text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]"
              >
                {FESTIVALS.map((fest) => (
                  <option key={fest} value={fest}>
                    {fest}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-material"
                className="block text-[11px] uppercase tracking-[0.08em] text-[var(--color-heading)] mb-1 font-medium"
              >
                Material / Purity
              </label>
              <select
                id="filter-material"
                value={selectedMaterial}
                onChange={(e) => setSelectedMaterial(e.target.value as MaterialType | 'All')}
                className="w-full bg-[var(--color-white)] border border-[var(--color-border)] rounded-[4px] px-3 py-2 text-[13px] text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]"
              >
                {MATERIALS.map((mat) => (
                  <option key={mat} value={mat}>
                    {mat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-price"
                className="block text-[11px] uppercase tracking-[0.08em] text-[var(--color-heading)] mb-1 font-medium"
              >
                Max Price: ₹{maxPrice.toLocaleString('en-IN')}
              </label>
              <input
                id="filter-price"
                type="range"
                min={250}
                max={12000}
                step={250}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[var(--color-accent)] cursor-pointer"
              />
            </div>

            <div>
              <label
                htmlFor="filter-sort"
                className="block text-[11px] uppercase tracking-[0.08em] text-[var(--color-heading)] mb-1 font-medium"
              >
                Sort Offerings
              </label>
              <select
                id="filter-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full bg-[var(--color-white)] border border-[var(--color-border)] rounded-[4px] px-3 py-2 text-[13px] text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]"
              >
                <option value="featured">Sanctum Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Devotee Rating</option>
              </select>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              <div className="text-[12.5px] text-[var(--color-text-muted)] flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                <span>{filteredProducts.length} items</span>
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {searchQuery.trim() ? (
            <div className="mt-3 pt-3 border-t border-[var(--color-border)]/50 flex items-center justify-between text-[13px] text-[var(--color-text-muted)]">
              <span>
                Showing results for{' '}
                <strong className="text-[var(--color-heading)]">"{searchQuery}"</strong>
              </span>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-[var(--color-accent)] hover:underline cursor-pointer"
              >
                Clear Search
              </button>
            </div>
          ) : null}
        </div>

        {/* 4-Col Desktop / 2-Col Mobile Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] p-12 text-center">
            <p className="font-heading text-xl text-[var(--color-heading)]">
              No Sacred Items Match Current Filters
            </p>
            <p className="text-sm text-[var(--color-text-muted)] mt-2">
              Try widening your price range or clearing category/festival filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn-primary mt-5"
            >
              Show All 16 Offerings
            </button>
          </div>
        )}
      </div>
    </section>
  );
});
