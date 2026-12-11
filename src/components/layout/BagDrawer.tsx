import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatINR, siteConfig } from '../../config/siteConfig';

export function BagDrawer() {
  const {
    cart,
    isBagOpen,
    closeBag,
    updateQuantity,
    removeFromCart,
    subtotal,
    shippingCost,
    orderTotal,
    cartCount,
  } = useStore();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isBagOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBag();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isBagOpen, closeBag]);

  const remainingForFreeShipping = Math.max(
    0,
    siteConfig.shipping.freeThreshold - subtotal
  );

  return (
    <AnimatePresence>
      {isBagOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            onClick={closeBag}
            className="fixed inset-0 bg-[#291817]/55 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={prefersReducedMotion ? { x: 0 } : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? { x: 0 } : { x: '100%' }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.34,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F5EFE5] text-[#291817] shadow-2xl border-l border-[#291817]/15"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#291817]/15">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#C5A36B] font-medium">
                  {siteConfig.brandName} Selection
                </p>
                <h2 className="font-serif text-2xl text-[#291817]">
                  Shopping Bag ({cartCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeBag}
                aria-label="Close shopping bag"
                className="p-2 text-[#291817]/75 hover:text-[#291817] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {cart.length > 0 && (
              <div className="bg-[#EAE1D3] px-6 py-2.5 text-xs text-[#291817]/85 border-b border-[#291817]/10">
                {remainingForFreeShipping === 0
                  ? 'Complimentary insured shipping unlocked on your selection.'
                  : `Add ${formatINR(remainingForFreeShipping)} more for complimentary insured shipping.`}
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="h-14 w-14 rounded-full bg-[#EAE1D3] flex items-center justify-center mb-4 text-[#291817]">
                    <ShoppingBag className="h-6 w-6" strokeWidth={1.4} />
                  </div>
                  <h3 className="font-serif text-2xl text-[#291817]">
                    Your Bag Is Empty
                  </h3>
                  <p className="mt-2 text-sm text-[#291817]/75 max-w-xs">
                    Explore timeless handwoven Kanjivaram, Banarasi, Chanderi,
                    and Cotton sarees crafted across India.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeBag}
                    className="mt-6 inline-flex items-center gap-2 bg-[#291817] px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#F5EFE5] hover:bg-[#1E1918] transition-colors"
                  >
                    <span>Explore Sarees</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-6">
                  {cart.map(({ product, quantity }) => (
                    <li
                      key={product.id}
                      className="flex gap-4 pb-6 border-b border-[#291817]/12 last:border-b-0"
                    >
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={closeBag}
                        className="h-28 w-21 shrink-0 overflow-hidden bg-[#EAE1D3]"
                      >
                        <img
                          src={product.images[0].src}
                          alt={product.images[0].alt}
                          className="h-full w-full object-cover object-top"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${product.slug}`}
                              onClick={closeBag}
                              className="font-serif text-lg leading-tight text-[#291817] hover:underline truncate"
                            >
                              {product.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(product.id)}
                              aria-label={`Remove ${product.name}`}
                              className="text-[#291817]/55 hover:text-[#291817] transition-colors p-0.5 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                            </button>
                          </div>
                          <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-[#9C8677]">
                            {product.collectionName}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#291817]/25">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(product.id, quantity - 1)
                              }
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="h-8 w-8 flex items-center justify-center hover:bg-[#EAE1D3] transition-colors cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-8 text-center text-xs font-medium">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(product.id, quantity + 1)
                              }
                              aria-label={`Increase quantity of ${product.name}`}
                              className="h-8 w-8 flex items-center justify-center hover:bg-[#EAE1D3] transition-colors cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <p className="text-sm font-medium text-[#291817]">
                            {formatINR(product.price * quantity)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[#291817]/15 bg-[#EAE1D3]/60 px-6 py-5 space-y-3">
                <div className="flex justify-between text-xs text-[#291817]/80">
                  <span>Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-xs text-[#291817]/80">
                  <span>Estimated Shipping</span>
                  <span>
                    {shippingCost === 0
                      ? 'Complimentary'
                      : formatINR(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#291817]/12 text-base font-medium text-[#291817]">
                  <span>Total</span>
                  <span>{formatINR(orderTotal)}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Link
                    to="/cart"
                    onClick={closeBag}
                    className="inline-flex items-center justify-center border border-[#291817] px-4 py-3 text-[11px] uppercase tracking-[0.18em] text-[#291817] hover:bg-[#EAE1D3] transition-colors"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={closeBag}
                    className="inline-flex items-center justify-center bg-[#291817] px-4 py-3 text-[11px] uppercase tracking-[0.18em] text-[#F5EFE5] hover:bg-[#1E1918] transition-colors"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
