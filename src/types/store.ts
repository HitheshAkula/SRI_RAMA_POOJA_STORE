export type CategoryId =
  | 'all'
  | 'brass-idols'
  | 'brassware'
  | 'idols'
  | 'incense'
  | 'powders-oils'
  | 'festival-kits'
  | 'threads-vastra';

export type MaterialType =
  | 'Pure Brass'
  | 'Panchaloha'
  | 'Organic Herbal'
  | 'Pure Camphor & Resin'
  | 'Handloom Silk & Cotton'
  | 'Curated Pooja Set';

export type FestivalTag =
  | 'Daily Pooja'
  | 'Sri Rama Navami'
  | 'Satyanarayana Vratam'
  | 'Varalakshmi Vratham'
  | 'Vinayaka Chavithi'
  | 'Diwali & Karthika Masam';

export type StockStatus = 'In Stock' | 'Low Stock' | 'Handcrafted to Order';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  compareAtPrice?: number;
  sku: string;
  stockCount: number;
}

export type ArtworkId =
  | 'rama-parivar-idol'
  | 'kuthuvilakku-lamp'
  | 'panchapatra-set'
  | 'nandi-brass-bell'
  | 'lotus-urli'
  | 'ganesha-idol'
  | 'lakshmi-idol'
  | 'bhimseni-camphor'
  | 'sambrani-cups'
  | 'dasangam-dhoop'
  | 'pasupu-kumkum-set'
  | 'cow-ghee-jar'
  | 'sesame-oil-bottle'
  | 'satyanarayana-kit'
  | 'varalakshmi-kit'
  | 'silk-vastra-rudraksha';

export interface Product {
  id: string;
  name: string;
  teluguSubtitle: string;
  category: Exclude<CategoryId, 'all'>;
  material: MaterialType;
  festivals: FestivalTag[];
  shortDescription: string;
  ritualUsage: string;
  originNote: string;
  artwork: ArtworkId;
  image: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  isFeatured?: boolean;
  stockStatus: StockStatus;
  variants: ProductVariant[];
}

export interface CategoryMeta {
  id: Exclude<CategoryId, 'all'>;
  name: string;
  subtitle: string;
  examples: string;
  image: string;
  motif: 'diya' | 'kalash' | 'om' | 'lotus' | 'bell' | 'arch';
}

export interface ThaliBase {
  id: string;
  name: string;
  diameter: string;
  material: string;
  price: number;
  description: string;
}

export interface ThaliAddon {
  id: string;
  name: string;
  quantityNote: string;
  price: number;
  categoryLabel: string;
}

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  variantLabel: string;
  price: number;
  quantity: number;
  artwork: ArtworkId | 'custom-thali';
  image?: string;
  isCustomThali?: boolean;
  customThaliDetails?: string[];
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';
