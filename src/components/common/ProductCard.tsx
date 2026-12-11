import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { Product } from '../../types';
import { formatINR } from '../../config/siteConfig';
import { useStore } from '../../context/StoreContext';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist, openQuickView } = useStore();
  const saved = isInWishlist(product.id);
  const primaryImage = product.images[0];
  const hoverImage = product.images[1] ?? primaryImage;

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE1D3] border border-[#291817]/10">
        <Link
          to={`/product/${product.slug}`}
          className="block h-full w-full focus:outline-none"
          aria-label={`View ${product.name}`}
        >
          <img
            src={primaryImage.src}
            alt={primaryImage.alt}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-0"
          />
          <img
            src={hoverImage.src}
            alt={hoverImage.alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-105"
          />
        </Link>

        {/* Top-Right Wishlist Control */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={
            saved
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={saved}
          className={`absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
            saved
              ? 'bg-[#291817] border-[#291817] text-[#C5A36B]'
              : 'bg-[#F5EFE5]/90 border-[#291817]/15 text-[#291817] hover:bg-[#291817] hover:text-[#F5EFE5]'
          } cursor-pointer`}
        >
          <Heart
            className="h-4 w-4"
            strokeWidth={1.6}
            fill={saved ? 'currentColor' : 'none'}
          />
        </button>

        {/* Quick View Bar */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex gap-2 opacity-95 sm:opacity-0 sm:translate-y-1.5 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#F5EFE5]/95 backdrop-blur-xs border border-[#291817]/20 px-3 py-2.5 text-[10.5px] uppercase tracking-[0.18em] text-[#291817] hover:bg-[#EAE1D3] transition-colors cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Quick View</span>
          </button>
          <button
            type="button"
            onClick={() => addToCart(product, 1, true)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#291817] px-3 py-2.5 text-[10.5px] uppercase tracking-[0.18em] text-[#F5EFE5] hover:bg-[#1E1918] transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Add to Bag</span>
          </button>
        </div>
      </div>

      {/* Editorial Metadata */}
      <div className="pt-4 pb-2 flex-1 flex flex-col justify-between border-b border-[#291817]/12">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.22em] text-[#9C8677]">
            <span>{product.collectionName}</span>
            <span>{product.colour}</span>
          </div>

          <Link
            to={`/product/${product.slug}`}
            className="mt-1.5 block font-serif text-xl sm:text-[1.35rem] leading-snug text-[#291817] hover:underline decoration-[#C5A36B] underline-offset-4"
          >
            {product.name}
          </Link>
        </div>

        <div className="mt-3 pt-2.5 flex items-baseline justify-between gap-2">
          <p className="text-xs text-[#291817]/70 truncate">{product.fabric}</p>
          <p className="font-sans text-sm sm:text-base font-medium text-[#291817] shrink-0">
            {formatINR(product.price)}
          </p>
        </div>
      </div>
    </article>
  );
}
