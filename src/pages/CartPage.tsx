import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR, siteConfig } from '../config/siteConfig';
import { Reveal } from '../components/common/Reveal';

export function CartPage() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    subtotal,
    shippingCost,
    orderTotal,
    cartCount,
  } = useStore();

  return (
    <div className="pt-16 sm:pt-24 pb-24 bg-[#F5EFE5] min-h-[75vh]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-3 mb-3">
            <span className="h-px w-6 bg-[#C5A36B]" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#C5A36B] font-medium">
              VASTRAM Boutique
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#291817]/15 pb-8">
            <div>
              <h1 className="font-serif text-4xl sm:text-5xl text-[#291817]">
                Shopping Bag
              </h1>
              <p className="mt-2 text-sm text-[#291817]/75">
                {cartCount === 0
                  ? 'Your shopping bag currently has no items.'
                  : `${cartCount} ${cartCount === 1 ? 'saree' : 'sarees'} ready for checkout preview.`}
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#291817] hover:text-[#C5A36B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Continue Shopping</span>
            </Link>
          </div>
        </Reveal>

        {cart.length === 0 ? (
          <Reveal className="py-20 text-center max-w-md mx-auto">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#EAE1D3] text-[#291817]">
              <ShoppingBag className="h-6 w-6" strokeWidth={1.4} />
            </div>
            <h2 className="font-serif text-3xl text-[#291817]">
              Your Bag Is Empty
            </h2>
            <p className="mt-3 text-sm text-[#291817]/75 leading-relaxed">
              Explore heirloom Kanjivaram, Banarasi, Paithani, Chanderi, and
              Cotton weaves across our catalog.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 bg-[#291817] px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#F5EFE5]"
            >
              <span>Explore Sarees</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        ) : (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 divide-y divide-[#291817]/15 border-b border-[#291817]/15">
              {cart.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="py-7 flex flex-col sm:flex-row gap-6"
                >
                  <Link
                    to={`/product/${product.slug}`}
                    className="h-44 w-33 shrink-0 overflow-hidden bg-[#EAE1D3]"
                  >
                    <img
                      src={product.images[0].src}
                      alt={product.images[0].alt}
                      className="h-full w-full object-cover object-top"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-4">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.22em] text-[#9C8677]">
                          {product.collectionName}
                        </p>
                        <Link
                          to={`/product/${product.slug}`}
                          className="mt-1 block font-serif text-2xl text-[#291817] hover:underline"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-1 text-xs text-[#291817]/75">
                          {product.fabric} &middot; {product.colour}
                        </p>
                      </div>

                      <p className="text-base font-medium text-[#291817] sm:text-right">
                        {formatINR(product.price * quantity)}
                        {quantity > 1 && (
                          <span className="block text-xs text-[#291817]/60 font-normal">
                            {formatINR(product.price)} each
                          </span>
                        )}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center border border-[#291817]/25">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="h-9 w-9 flex items-center justify-center hover:bg-[#EAE1D3] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-10 text-center text-sm font-medium">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="h-9 w-9 flex items-center justify-center hover:bg-[#EAE1D3] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#291817]/70 hover:text-[#291817] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="lg:col-span-4 bg-[#EAE1D3]/60 border border-[#291817]/15 p-8 space-y-6">
              <h2 className="font-serif text-3xl text-[#291817]">
                Order Summary
              </h2>
              <div className="space-y-3 text-sm text-[#291817]/80 border-b border-[#291817]/15 pb-5">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#291817]">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>
                    {shippingCost === 0
                      ? 'Complimentary'
                      : formatINR(shippingCost)}
                  </span>
                </div>
                <p className="text-xs text-[#9C8677]">
                  Complimentary shipping on selections valued{' '}
                  {formatINR(siteConfig.shipping.freeThreshold)} and above.
                </p>
              </div>
              <div className="flex justify-between items-baseline text-lg font-medium text-[#291817]">
                <span>Estimated Total</span>
                <span>{formatINR(orderTotal)}</span>
              </div>
              <div className="space-y-3 pt-2">
                <Link
                  to="/checkout"
                  className="flex w-full items-center justify-center gap-2 bg-[#291817] px-6 py-4 text-xs uppercase tracking-[0.22em] text-[#F5EFE5] hover:bg-[#1E1918] transition-colors"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/shop"
                  className="flex w-full items-center justify-center border border-[#291817]/35 px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-[#291817] hover:bg-[#EAE1D3]"
                >
                  Continue Shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
