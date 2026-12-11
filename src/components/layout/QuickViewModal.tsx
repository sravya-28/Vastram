import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, ShoppingBag, Heart, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../config/siteConfig';

export function QuickViewModal() {
  const {
    quickViewProduct,
    closeQuickView,
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useStore();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProduct, closeQuickView]);

  const saved = quickViewProduct ? isInWishlist(quickViewProduct.id) : false;

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view: ${quickViewProduct.name}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={closeQuickView}
            className="fixed inset-0 bg-[#291817]/65 backdrop-blur-[2px]"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            className="relative z-10 w-full max-w-4xl bg-[#F5EFE5] text-[#291817] border border-[#C5A36B]/40 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={closeQuickView}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center bg-[#F5EFE5]/90 border border-[#291817]/20 text-[#291817] hover:bg-[#291817] hover:text-[#F5EFE5] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-6 aspect-[3/4] bg-[#EAE1D3]">
                <img
                  src={quickViewProduct.images[0].src}
                  alt={quickViewProduct.images[0].alt}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <p className="text-[10.5px] uppercase tracking-[0.26em] text-[#C5A36B] font-medium">
                    {quickViewProduct.collectionName}
                  </p>
                  <h2 className="font-serif text-3xl text-[#291817] leading-tight">
                    {quickViewProduct.name}
                  </h2>
                  <p className="text-xl font-medium text-[#291817]">
                    {formatINR(quickViewProduct.price)}
                  </p>
                  <p className="text-sm text-[#291817]/80 leading-relaxed pt-3 border-t border-[#291817]/12">
                    {quickViewProduct.shortDescription}
                  </p>

                  <dl className="space-y-2 text-xs pt-2">
                    <div className="flex justify-between gap-4 border-b border-[#291817]/10 pb-1.5">
                      <dt className="uppercase tracking-[0.18em] text-[#9C8677]">
                        Fabric
                      </dt>
                      <dd className="text-right text-[#291817]">
                        {quickViewProduct.fabric}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-[#291817]/10 pb-1.5">
                      <dt className="uppercase tracking-[0.18em] text-[#9C8677]">
                        Weave
                      </dt>
                      <dd className="text-right text-[#291817]">
                        {quickViewProduct.weavingDetails}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-[#291817]/10 pb-1.5">
                      <dt className="uppercase tracking-[0.18em] text-[#9C8677]">
                        Length
                      </dt>
                      <dd className="text-right text-[#291817]">
                        {quickViewProduct.sareeLength}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="space-y-3">
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(quickViewProduct, 1, true);
                        closeQuickView();
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-[#291817] px-5 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F5EFE5] hover:bg-[#1E1918] transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      <span>Add to Bag</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(quickViewProduct)}
                      aria-label={
                        saved ? 'Remove from wishlist' : 'Add to wishlist'
                      }
                      className={`inline-flex items-center justify-center border px-4 py-3.5 transition-colors cursor-pointer ${
                        saved
                          ? 'bg-[#291817] border-[#291817] text-[#C5A36B]'
                          : 'border-[#291817]/35 text-[#291817] hover:border-[#291817]'
                      }`}
                    >
                      <Heart
                        className="h-4 w-4"
                        fill={saved ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  <Link
                    to={`/product/${quickViewProduct.slug}`}
                    onClick={closeQuickView}
                    className="inline-flex w-full items-center justify-center gap-2 border border-[#291817]/25 px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-[#291817] hover:bg-[#EAE1D3] transition-colors"
                  >
                    <span>View Full Details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
