import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Heart,
  ShoppingBag,
  Minus,
  Plus,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { catalogService } from '../services/catalogService';
import { formatINR } from '../config/siteConfig';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/common/ProductCard';
import { Reveal } from '../components/common/Reveal';
import { VastramLogo } from '../components/common/VastramLogo';

export function ProductDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? catalogService.getProductBySlug(slug) : undefined;
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [isZooming, setIsZooming] = useState(false);

  useEffect(() => {
    setSelectedIdx(0);
    setQuantity(1);
  }, [slug]);

  if (!product) {
    return (
      <div className="pt-28 pb-24 text-center px-6 bg-[#F5EFE5] min-h-[70vh]">
        <h1 className="font-serif text-4xl text-[#291817]">Saree Not Found</h1>
        <p className="mt-3 text-sm text-[#291817]/75">
          This piece could not be located in the current archive.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 bg-[#291817] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F5EFE5]"
        >
          Explore Shop All
        </Link>
      </div>
    );
  }

  const activeImage = product.images[selectedIdx] ?? product.images[0];
  const saved = isInWishlist(product.id);
  const related = catalogService.getRelatedProducts(product, 3);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setZoomOrigin({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div className="pt-12 sm:pt-16 pb-24 bg-[#F5EFE5] text-[#291817]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#9C8677] mb-8"
        >
          <Link to="/" className="hover:text-[#291817]">
            Home
          </Link>
          <span>/</span>
          <Link
            to={`/collections/${product.collectionSlug}`}
            className="hover:text-[#291817]"
          >
            {product.collectionName}
          </Link>
          <span>/</span>
          <span className="text-[#291817] font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Large Interactive Image Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            <div className="flex sm:flex-col gap-3 sm:w-22 shrink-0">
              {product.images.map((img, idx) => (
                <button
                  key={`${img.src}-${idx}`}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  aria-label={`View gallery photo ${idx + 1}`}
                  className={`aspect-[3/4] w-20 sm:w-full overflow-hidden bg-[#EAE1D3] border transition-all cursor-pointer ${
                    selectedIdx === idx
                      ? 'border-[#291817] ring-1 ring-[#C5A36B]'
                      : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full object-cover object-top"
                  />
                </button>
              ))}
            </div>

            <div className="flex-1">
              <div
                onMouseEnter={() => setIsZooming(true)}
                onMouseLeave={() => setIsZooming(false)}
                onMouseMove={handleMouseMove}
                className="relative aspect-[3/4] overflow-hidden bg-[#EAE1D3] border border-[#291817]/12 cursor-zoom-in"
              >
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  style={
                    isZooming
                      ? {
                          transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                        }
                      : undefined
                  }
                  className={`h-full w-full object-cover object-top transition-transform duration-300 ease-out ${
                    isZooming ? 'scale-150' : 'scale-100'
                  }`}
                />
                {activeImage.caption && (
                  <span className="pointer-events-none absolute bottom-4 left-4 bg-[#291817]/88 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[#F5EFE5]">
                    {activeImage.caption}
                  </span>
                )}
              </div>
              <p className="mt-2.5 text-[11px] text-[#9C8677]">
                Hover over the frame to inspect weave, zari texture, and selvedge
                craftsmanship.
              </p>
            </div>
          </div>

          {/* Right Specifications & Purchase Controls */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div>
              <Link
                to={`/collections/${product.collectionSlug}`}
                className="inline-block text-[11px] uppercase tracking-[0.26em] text-[#C5A36B] font-medium hover:underline"
              >
                {product.collectionName}
              </Link>
              <h1 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-tight text-[#291817]">
                {product.name}
              </h1>
              <p className="mt-3 text-2xl font-medium text-[#291817]">
                {formatINR(product.price)}
              </p>
              <p className="mt-1 text-xs text-[#9C8677]">
                Illustrative boutique price (preview)
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#291817]/85 leading-relaxed pt-4 border-t border-[#291817]/14">
              {product.description}
            </p>

            {/* Colour & Quantity */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#9C8677] w-24">
                  Colour
                </span>
                <span className="inline-flex items-center gap-2 font-medium text-[#291817]">
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-[#291817]/30"
                    style={{ backgroundColor: product.colourHex }}
                  />
                  {product.colour}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#9C8677] w-24">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-[#291817]/30">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="h-10 w-10 flex items-center justify-center hover:bg-[#EAE1D3] cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="h-10 w-10 flex items-center justify-center hover:bg-[#EAE1D3] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Purchase Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => addToCart(product, quantity, true)}
                className="flex-1 inline-flex items-center justify-center gap-2.5 bg-[#291817] px-6 py-4 text-xs uppercase tracking-[0.22em] text-[#F5EFE5] hover:bg-[#1E1918] transition-colors cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                <span>Add to Bag</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-pressed={saved}
                className={`inline-flex items-center justify-center gap-2 border px-6 py-4 text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                  saved
                    ? 'border-[#291817] bg-[#EAE1D3] text-[#291817]'
                    : 'border-[#291817]/35 text-[#291817] hover:border-[#291817]'
                }`}
              >
                <Heart
                  className="h-4 w-4"
                  strokeWidth={1.6}
                  fill={saved ? 'currentColor' : 'none'}
                />
                <span>{saved ? 'Saved' : 'Save'}</span>
              </button>
            </div>

            {/* Fabric, Weaving & Design Details */}
            <div className="pt-6 border-t border-[#291817]/14 space-y-4 text-sm">
              <div>
                <h2 className="text-[11px] uppercase tracking-[0.24em] text-[#C5A36B] font-medium mb-1">
                  Fabric &amp; Weaving Details
                </h2>
                <p className="font-medium text-[#291817]">{product.fabric}</p>
                <p className="text-[#291817]/80 mt-0.5">
                  {product.weavingDetails}
                </p>
                <p className="text-xs text-[#291817]/75 mt-1.5 leading-relaxed">
                  {product.craftNote}
                </p>
              </div>

              <div className="pt-3 border-t border-[#291817]/10 grid grid-cols-1 gap-3">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#9C8677] block">
                    Saree Length
                  </span>
                  <span className="text-[#291817]">{product.sareeLength}</span>
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#9C8677] block">
                    Blouse Piece
                  </span>
                  <span className="text-[#291817]">{product.blouseDetails}</span>
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#9C8677] block">
                    Care Notes
                  </span>
                  <span className="text-[#291817]/80 text-xs leading-relaxed">
                    {product.careInstructions}
                  </span>
                </div>
              </div>
            </div>

            {/* Woven Packaging Mark Strip */}
            <div className="bg-[#EAE1D3]/60 border border-[#291817]/12 p-4 flex items-center justify-between gap-4">
              <div className="space-y-1.5 text-xs text-[#291817]/85">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-[#C5A36B]" />
                  <span>Archival unbleached cotton keepsake wrap</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C5A36B]" />
                  <span>Complimentary shipping above ₹25,000</span>
                </div>
              </div>
              <div className="shrink-0 text-[#291817] border border-[#291817]/25 px-3 py-2 hidden sm:block">
                <VastramLogo variant="mono" size="sm" showTagline={false} />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Related Sarees */}
        {related.length > 0 && (
          <section className="mt-24 pt-14 border-t border-[#291817]/15">
            <div className="flex items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#C5A36B] font-medium">
                  Continue Exploring
                </p>
                <h2 className="mt-1 font-serif text-3xl sm:text-4xl text-[#291817]">
                  Complementary Weaves
                </h2>
              </div>
              <Link
                to="/shop"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#291817] hover:text-[#C5A36B]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All Sarees</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {related.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
