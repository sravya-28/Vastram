export type CollectionSlug =
  | 'kanjivaram-silk'
  | 'banarasi-sarees'
  | 'paithani-sarees'
  | 'soft-silk-sarees'
  | 'organza-sarees'
  | 'chanderi-sarees'
  | 'cotton-sarees'
  | 'designer-sarees';

export type OccasionSlug =
  | 'wedding'
  | 'festive-celebrations'
  | 'grand-occasions'
  | 'everyday-elegance';

export interface ProductImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  collectionSlug: CollectionSlug;
  collectionName: string;
  occasions: OccasionSlug[];
  price: number;
  fabric: string;
  weavingDetails: string;
  colour: string;
  colourHex: string;
  sareeLength: string;
  blouseDetails: string;
  careInstructions: string;
  shortDescription: string;
  description: string;
  craftNote: string;
  isSignature: boolean;
  isBridal?: boolean;
  createdAt: string;
  images: ProductImage[];
}

export interface Collection {
  slug: CollectionSlug;
  indexCode: string;
  name: string;
  homeTitle: string;
  featuredOnHome: boolean;
  tagline: string;
  heritageRegion: string;
  shortDescription: string;
  heroImage: string;
  heroAlt: string;
}

export interface Occasion {
  slug: OccasionSlug;
  indexCode: string;
  name: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface FilterState {
  search: string;
  collection: string;
  fabric: string;
  colour: string;
  occasion: string;
  maxPrice: number;
  sortBy: 'featured' | 'newest' | 'price-asc' | 'price-desc';
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CheckoutFormData {
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
}

export interface PreviewOrderSummary {
  orderReference: string;
  createdAt: string;
  customer: CheckoutFormData;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  total: number;
  isPreviewCheckout: true;
}
