import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { products } from '../../data/products';
import { formatINR } from '../../config/siteConfig';

export function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isSearchOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 70);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isSearchOpen, closeSearch]);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(trimmed) ||
            p.collectionName.toLowerCase().includes(trimmed) ||
            p.fabric.toLowerCase().includes(trimmed) ||
            p.colour.toLowerCase().includes(trimmed) ||
            p.weavingDetails.toLowerCase().includes(trimmed) ||
            p.shortDescription.toLowerCase().includes(trimmed)
        )
        .slice(0, 4)
    : products.filter((p) => p.isSignature).slice(0, 4);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = trimmed
      ? `/shop?q=${encodeURIComponent(query.trim())}`
      : '/shop';
    closeSearch();
    navigate(target);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Search VASTRAM catalog"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={closeSearch}
            className="fixed inset-0 bg-[#291817]/60 backdrop-blur-[2px]"
          />

          <motion.div
            initial={prefersReducedMotion ? { y: 0 } : { y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReducedMotion ? { y: 0 } : { y: -20, opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 bg-[#F5EFE5] border-b border-[#291817]/15 shadow-2xl"
          >
            <div className="mx-auto max-w-6xl px-6 py-8">
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-4 border-b border-[#291817]/30 pb-3"
              >
                <Search className="h-5 w-5 text-[#291817] shrink-0" strokeWidth={1.5} />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Kanjivaram, Banarasi, Paithani, Chanderi, Cotton, Organza..."
                  className="w-full bg-transparent font-serif text-xl sm:text-2xl text-[#291817] placeholder:text-[#291817]/40 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-xs uppercase tracking-[0.18em] text-[#291817]/75 hover:text-[#291817] cursor-pointer"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="p-1.5 text-[#291817]/75 hover:text-[#291817] cursor-pointer"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </form>

              <div className="mt-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#9C8677] font-medium">
                    {trimmed ? 'Matching Weaves' : 'Signature Sarees'}
                  </p>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#291817] hover:text-[#C5A36B] transition-colors cursor-pointer"
                  >
                    <span>
                      {trimmed
                        ? `Explore all "${query.trim()}"`
                        : 'Browse Full Catalog'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {matches.length === 0 ? (
                  <p className="py-5 text-sm text-[#291817]/75">
                    No sarees matched &ldquo;{query.trim()}&rdquo;. Try
                    searching for Kanjivaram, Banarasi, Chanderi, Cotton, or
                    Bridal.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {matches.map((item) => (
                      <Link
                        key={item.id}
                        to={`/product/${item.slug}`}
                        onClick={closeSearch}
                        className="group flex items-center gap-3 p-2 hover:bg-[#EAE1D3] transition-colors"
                      >
                        <img
                          src={item.images[0].src}
                          alt={item.images[0].alt}
                          className="h-18 w-14 object-cover object-top bg-[#EAE1D3] shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-serif text-base text-[#291817] truncate group-hover:underline">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-[#9C8677] truncate">
                            {item.collectionName}
                          </p>
                          <p className="mt-0.5 text-xs font-medium text-[#291817]">
                            {formatINR(item.price)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
