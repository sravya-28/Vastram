import { collections } from '../data/collections';
import { occasions } from '../data/occasions';
import { products } from '../data/products';
import {
  Collection,
  FilterState,
  Occasion,
  Product,
} from '../types';

export const catalogService = {
  getCollections(): Collection[] {
    return collections;
  },

  getCollectionBySlug(slug: string): Collection | undefined {
    return collections.find((c) => c.slug === slug);
  },

  getOccasions(): Occasion[] {
    return occasions;
  },

  getOccasionBySlug(slug: string): Occasion | undefined {
    return occasions.find((o) => o.slug === slug);
  },

  getAllProducts(): Product[] {
    return products;
  },

  getSignatureProducts(): Product[] {
    return products.filter((p) => p.isSignature);
  },

  getProductBySlug(slug: string): Product | undefined {
    return products.find((p) => p.slug === slug);
  },

  getProductsByCollection(collectionSlug: string): Product[] {
    return products.filter((p) => p.collectionSlug === collectionSlug);
  },

  getRelatedProducts(product: Product, limit = 3): Product[] {
    const sameCol = products.filter(
      (p) => p.id !== product.id && p.collectionSlug === product.collectionSlug
    );
    const sharedOcc = products.filter(
      (p) =>
        p.id !== product.id &&
        p.collectionSlug !== product.collectionSlug &&
        p.occasions.some((o) => product.occasions.includes(o))
    );
    return [...sameCol, ...sharedOcc].slice(0, limit);
  },

  filterProducts(filters: FilterState): Product[] {
    const query = filters.search.trim().toLowerCase();

    const filtered = products.filter((product) => {
      if (query) {
        const haystack = [
          product.name,
          product.collectionName,
          product.fabric,
          product.colour,
          product.weavingDetails,
          product.shortDescription,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      if (
        filters.collection &&
        product.collectionSlug !== filters.collection
      ) {
        return false;
      }

      if (
        filters.fabric &&
        !product.fabric.toLowerCase().includes(filters.fabric.toLowerCase())
      ) {
        return false;
      }

      if (
        filters.colour &&
        !product.colour.toLowerCase().includes(filters.colour.toLowerCase())
      ) {
        return false;
      }

      if (
        filters.occasion &&
        !product.occasions.includes(
          filters.occasion as Product['occasions'][number]
        )
      ) {
        return false;
      }

      if (product.price > filters.maxPrice) {
        return false;
      }

      return true;
    });

    const sorted = [...filtered];
    switch (filters.sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sorted.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => Number(b.isSignature) - Number(a.isSignature));
        break;
    }

    return sorted;
  },

  getFilterOptions() {
    const fabrics = [
      'Mulberry Silk',
      'Katan Silk',
      'Paithani',
      'Soft Silk',
      'Organza',
      'Chanderi',
      'Handloom Cotton',
      'Silk Crepe',
    ];
    const colours = [
      'Wine',
      'Crimson',
      'Ivory',
      'Gold',
      'Emerald',
      'Rose',
      'Magenta',
      'Charcoal',
      'Amber',
      'Indigo',
    ];
    const maxProductPrice = Math.max(...products.map((p) => p.price));
    return { fabrics, colours, maxProductPrice };
  },
};
