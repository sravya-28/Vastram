import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Info,
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../config/siteConfig';
import { CheckoutFormData, PreviewOrderSummary } from '../types';
import { Reveal } from '../components/common/Reveal';

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

const initialForm: CheckoutFormData = {
  customerName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: 'Maharashtra',
  pinCode: '',
};

export function CheckoutPage() {
  const { cart, subtotal, shippingCost, orderTotal, clearCart } = useStore();
  const [form, setForm] = useState<CheckoutFormData>(initialForm);
  const [errors, setErrors] = useState<Partial<CheckoutFormData>>({});
  const [summary, setSummary] = useState<PreviewOrderSummary | null>(null);

  const validate = (): boolean => {
    const next: Partial<CheckoutFormData> = {};
    if (!form.customerName.trim() || form.customerName.trim().length < 2) {
      next.customerName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.phone = 'Please enter a valid 10-digit Indian phone number.';
    }
    if (!form.address.trim() || form.address.trim().length < 8) {
      next.address = 'Please enter your complete street/building address.';
    }
    if (!form.city.trim()) {
      next.city = 'Please enter your city.';
    }
    if (!form.state.trim()) {
      next.state = 'Please select your state.';
    }
    if (!/^[1-9][0-9]{5}$/.test(form.pinCode.trim())) {
      next.pinCode = 'Please enter a valid 6-digit Indian PIN code.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || !validate()) return;

    const orderRef = `VSTR-${Date.now().toString().slice(-6)}`;
    setSummary({
      orderReference: orderRef,
      createdAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      customer: { ...form },
      items: cart.map((item) => ({ ...item })),
      subtotal,
      shippingCost,
      total: orderTotal,
      isPreviewCheckout: true,
    });
    clearCart();
  };

  if (summary) {
    return (
      <div className="pt-16 sm:pt-24 pb-24 bg-[#F5EFE5] min-h-[75vh]">
        <div className="mx-auto max-w-3xl px-6 sm:px-8">
          <Reveal className="bg-[#EAE1D3]/55 border border-[#C5A36B]/55 p-8 sm:p-12">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-6 w-6 text-[#291817]" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#C5A36B] font-medium">
                Preview Checkout Summary Recorded
              </span>
            </div>

            <h1 className="mt-3 font-serif text-4xl sm:text-5xl text-[#291817]">
              Thank You, {summary.customer.customerName}
            </h1>
            <p className="mt-3 text-sm text-[#291817]/80 leading-relaxed">
              Preview Reference:{' '}
              <strong className="font-medium text-[#291817]">
                {summary.orderReference}
              </strong>{' '}
              &middot; {summary.createdAt}
            </p>

            <div className="mt-6 flex items-start gap-3 border border-[#C5A36B]/60 bg-[#F5EFE5] p-4 text-xs text-[#291817]/85">
              <Info className="h-4 w-4 text-[#C5A36B] shrink-0 mt-0.5" />
              <p>
                <strong>Static Demo Checkout:</strong> No payment gateway or
                fulfillment service is connected. No charge was processed.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#291817]/15 text-sm">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#9C8677]">
                  Delivery Address
                </p>
                <p className="mt-2 font-medium text-[#291817]">
                  {summary.customer.customerName}
                </p>
                <p className="text-[#291817]/80">{summary.customer.address}</p>
                <p className="text-[#291817]/80">
                  {summary.customer.city}, {summary.customer.state} —{' '}
                  {summary.customer.pinCode}
                </p>
                <p className="mt-1 text-xs text-[#9C8677]">
                  {summary.customer.email} &middot; {summary.customer.phone}
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#9C8677]">
                  Summary
                </p>
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatINR(summary.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>
                    {summary.shippingCost === 0
                      ? 'Complimentary'
                      : formatINR(summary.shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#291817]/15 font-medium text-base">
                  <span>Preview Total</span>
                  <span>{formatINR(summary.total)}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#291817]/15 space-y-2">
              {summary.items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex justify-between text-sm text-[#291817]"
                >
                  <span>
                    {product.name} &times; {quantity}
                  </span>
                  <span>{formatINR(product.price * quantity)}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-[#291817] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F5EFE5]"
              >
                <span>Return to Shop</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/"
                className="inline-flex items-center border border-[#291817]/35 px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#291817]"
              >
                Home
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 sm:pt-24 pb-24 bg-[#F5EFE5] min-h-[75vh]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-3 mb-3">
            <span className="h-px w-6 bg-[#C5A36B]" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#C5A36B] font-medium">
              Preview Checkout
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#291817]/15 pb-6">
            <h1 className="font-serif text-4xl sm:text-5xl text-[#291817]">
              Delivery &amp; Order Review
            </h1>
            <Link
              to="/cart"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#291817] hover:text-[#C5A36B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Return to Bag</span>
            </Link>
          </div>
        </Reveal>

        <div className="mt-6 flex items-start gap-3 border border-[#C5A36B]/55 bg-[#EAE1D3]/65 px-5 py-4 text-xs sm:text-sm text-[#291817]">
          <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#291817]" />
          <p>
            <strong>Demo Storefront Notice:</strong> This form validates delivery
            details cleanly on the client and creates a sample confirmation
            summary without processing live payments.
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="py-20 text-center max-w-md mx-auto">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#EAE1D3]">
              <ShoppingBag className="h-6 w-6" strokeWidth={1.4} />
            </div>
            <h2 className="font-serif text-3xl text-[#291817]">
              Nothing Selected Yet
            </h2>
            <p className="mt-3 text-sm text-[#291817]/75">
              Add a saree to your shopping bag before reviewing delivery details.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 bg-[#291817] px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#F5EFE5]"
            >
              <span>Browse Sarees</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
          >
            <div className="lg:col-span-7 space-y-6 bg-[#EAE1D3]/45 border border-[#291817]/15 p-6 sm:p-10">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#291817] pb-4 border-b border-[#291817]/15">
                Recipient Details
              </h2>

              <div>
                <label
                  htmlFor="vastram-checkout-name"
                  className="block text-[11px] uppercase tracking-[0.2em] mb-2"
                >
                  Customer Name *
                </label>
                <input
                  id="vastram-checkout-name"
                  type="text"
                  value={form.customerName}
                  onChange={(e) =>
                    setForm({ ...form, customerName: e.target.value })
                  }
                  placeholder="Nandini Deshmukh"
                  className="w-full border border-[#291817]/25 bg-[#F5EFE5] px-4 py-3 text-sm focus:border-[#291817] focus:outline-none"
                />
                {errors.customerName && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs">
                    <AlertCircle className="h-3.5 w-3.5 text-[#9C8677]" />
                    {errors.customerName}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="vastram-checkout-email"
                    className="block text-[11px] uppercase tracking-[0.2em] mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="vastram-checkout-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="nandini@example.com"
                    className="w-full border border-[#291817]/25 bg-[#F5EFE5] px-4 py-3 text-sm focus:border-[#291817] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs">
                      <AlertCircle className="h-3.5 w-3.5 text-[#9C8677]" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="vastram-checkout-phone"
                    className="block text-[11px] uppercase tracking-[0.2em] mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="vastram-checkout-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="98200 00000"
                    className="w-full border border-[#291817]/25 bg-[#F5EFE5] px-4 py-3 text-sm focus:border-[#291817] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs">
                      <AlertCircle className="h-3.5 w-3.5 text-[#9C8677]" />
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="vastram-checkout-address"
                  className="block text-[11px] uppercase tracking-[0.2em] mb-2"
                >
                  Delivery Address *
                </label>
                <textarea
                  id="vastram-checkout-address"
                  rows={3}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="House/Apartment No., Street, Locality"
                  className="w-full border border-[#291817]/25 bg-[#F5EFE5] px-4 py-3 text-sm focus:border-[#291817] focus:outline-none"
                />
                {errors.address && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs">
                    <AlertCircle className="h-3.5 w-3.5 text-[#9C8677]" />
                    {errors.address}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label
                    htmlFor="vastram-checkout-city"
                    className="block text-[11px] uppercase tracking-[0.2em] mb-2"
                  >
                    City *
                  </label>
                  <input
                    id="vastram-checkout-city"
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Mumbai"
                    className="w-full border border-[#291817]/25 bg-[#F5EFE5] px-4 py-3 text-sm focus:border-[#291817] focus:outline-none"
                  />
                  {errors.city && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs">
                      <AlertCircle className="h-3.5 w-3.5 text-[#9C8677]" />
                      {errors.city}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="vastram-checkout-state"
                    className="block text-[11px] uppercase tracking-[0.2em] mb-2"
                  >
                    State *
                  </label>
                  <select
                    id="vastram-checkout-state"
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    className="w-full border border-[#291817]/25 bg-[#F5EFE5] px-4 py-3 text-sm focus:border-[#291817] focus:outline-none"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="vastram-checkout-pin"
                    className="block text-[11px] uppercase tracking-[0.2em] mb-2"
                  >
                    PIN Code *
                  </label>
                  <input
                    id="vastram-checkout-pin"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={form.pinCode}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        pinCode: e.target.value.replace(/\D/g, '').slice(0, 6),
                      })
                    }
                    placeholder="400001"
                    className="w-full border border-[#291817]/25 bg-[#F5EFE5] px-4 py-3 text-sm focus:border-[#291817] focus:outline-none"
                  />
                  {errors.pinCode && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs">
                      <AlertCircle className="h-3.5 w-3.5 text-[#9C8677]" />
                      {errors.pinCode}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <aside className="lg:col-span-5 bg-[#291817] text-[#F5EFE5] p-6 sm:p-10 space-y-6">
              <h2 className="font-serif text-3xl text-[#F5EFE5] pb-4 border-b border-[#C5A36B]/25">
                Order Summary
              </h2>
              <ul className="space-y-4 max-h-72 overflow-y-auto pr-1">
                {cart.map(({ product, quantity }) => (
                  <li key={product.id} className="flex items-center gap-4">
                    <img
                      src={product.images[0].src}
                      alt={product.images[0].alt}
                      className="h-18 w-14 object-cover object-top bg-[#1E1918] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-lg text-[#F5EFE5] truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#DFD4C2]/70">
                        Qty: {quantity} &middot; {product.fabric}
                      </p>
                    </div>
                    <p className="text-sm font-medium text-[#F5EFE5]">
                      {formatINR(product.price * quantity)}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 pt-4 border-t border-[#C5A36B]/25 text-sm text-[#DFD4C2]/85">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>
                    {shippingCost === 0
                      ? 'Complimentary'
                      : formatINR(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#C5A36B]/25 text-lg font-medium text-[#F5EFE5]">
                  <span>Total</span>
                  <span className="text-[#C5A36B]">{formatINR(orderTotal)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#C5A36B] text-[#291817] py-4 text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#F5EFE5] transition-colors cursor-pointer"
              >
                Place Demo Order
              </button>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}
