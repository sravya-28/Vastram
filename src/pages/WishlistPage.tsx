import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { products } from '../data/products';
import { ProductCard } from '../components/common/ProductCard';
import { Reveal } from '../components/common/Reveal';

export function WishlistPage() {
  const { wishlistIds } = useStore();
  const saved = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="pt-16 sm:pt-24 pb-24 bg-[#F5EFE5] min-h-[75vh]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-3 mb-3">
            <span className="h-px w-6 bg-[#C5A36B]" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#C5A36B] font-medium">
              Curated Keepsakes
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#291817]/15 pb-8">
            <div>
              <h1 className="font-serif text-4xl sm:text-5xl text-[#291817]">
                Wishlist
              </h1>
              <p className="mt-2 text-sm text-[#291817]/75">
                {saved.length === 0
                  ? 'Save sarees while browsing to compare textures and shades.'
                  : `${saved.length} saved ${
                      saved.length === 1 ? 'saree' : 'sarees'
                    } preserved in your browser.`}
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#291817] hover:text-[#C5A36B]"
            >
              <span>Explore Shop All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        {saved.length === 0 ? (
          <Reveal className="py-20 text-center max-w-md mx-auto">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#EAE1D3] text-[#291817]">
              <Heart className="h-6 w-6" strokeWidth={1.4} />
            </div>
            <h2 className="font-serif text-3xl text-[#291817]">
              No Sarees Saved Yet
            </h2>
            <p className="mt-3 text-sm text-[#291817]/75">
              Tap the heart icon on any VASTRAM saree to keep a curated selection
              close at hand.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 bg-[#291817] px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#F5EFE5]"
            >
              <span>Browse Sarees</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        ) : (
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {saved.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
