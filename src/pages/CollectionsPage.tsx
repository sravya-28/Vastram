import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { catalogService } from '../services/catalogService';
import { FilterState } from '../types';
import { formatINR } from '../config/siteConfig';
import { ProductCard } from '../components/common/ProductCard';
import { Reveal } from '../components/common/Reveal';

export function CollectionsPage() {
  const { slug } = useParams<{ slug?: string }>();
  const allCollections = catalogService.getCollections();
  const occasions = catalogService.getOccasions();

  const collection = slug ? catalogService.getCollectionBySlug(slug) : undefined;

  const { fabrics, colours, maxProductPrice } = useMemo(
    () => catalogService.getFilterOptions(),
    []
  );

  const [colFilter, setColFilter] = useState<{
    fabric: string;
    colour: string;
    occasion: string;
    maxPrice: number;
    sortBy: FilterState['sortBy'];
  }>({
    fabric: '',
    colour: '',
    occasion: '',
    maxPrice: maxProductPrice,
    sortBy: 'featured',
  });

  if (slug && !collection) {
    return (
      <div className="pt-28 pb-24 text-center px-6 bg-[#F5EFE5] min-h-[70vh]">
        <h1 className="font-serif text-4xl text-[#291817]">
          Collection Not Found
        </h1>
        <p className="mt-3 text-sm text-[#291817]/75">
          Explore all eight regional saree collections from VASTRAM.
        </p>
        <Link
          to="/collections"
          className="mt-6 inline-flex items-center gap-2 bg-[#291817] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F5EFE5]"
        >
          View All Collections
        </Link>
      </div>
    );
  }

  // Individual Collection Landing View (/collections/:slug)
  if (collection) {
    const baseProducts = catalogService.getProductsByCollection(collection.slug);
    const colFabrics = Array.from(
      new Set(
        baseProducts
          .map((p) =>
            fabrics.find((f) => p.fabric.toLowerCase().includes(f.toLowerCase()))
          )
          .filter(Boolean) as string[]
      )
    );
    const colColours = Array.from(
      new Set(
        baseProducts
          .map((p) =>
            colours.find((c) => p.colour.toLowerCase().includes(c.toLowerCase()))
          )
          .filter(Boolean) as string[]
      )
    );

    const visibleProducts = catalogService.filterProducts({
      search: '',
      collection: collection.slug,
      fabric: colFilter.fabric,
      colour: colFilter.colour,
      occasion: colFilter.occasion,
      maxPrice: colFilter.maxPrice,
      sortBy: colFilter.sortBy,
    });

    const hasColFilters = Boolean(
      colFilter.fabric ||
        colFilter.colour ||
        colFilter.occasion ||
        colFilter.maxPrice < maxProductPrice
    );

    const resetColFilters = () =>
      setColFilter({
        fabric: '',
        colour: '',
        occasion: '',
        maxPrice: maxProductPrice,
        sortBy: 'featured',
      });

    return (
      <div className="pt-12 sm:pt-16 pb-24 bg-[#F5EFE5] text-[#291817]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#9C8677] mb-8"
          >
            <Link to="/" className="hover:text-[#291817]">
              Home
            </Link>
            <span>/</span>
            <Link to="/collections" className="hover:text-[#291817]">
              Collections
            </Link>
            <span>/</span>
            <span className="text-[#291817] font-medium">{collection.name}</span>
          </nav>

          {/* Unique Collection Hero Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-14 border-b border-[#291817]/15">
            <Reveal className="lg:col-span-5">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE1D3] border border-[#291817]/12">
                <img
                  src={collection.heroImage}
                  alt={collection.heroAlt}
                  className="h-full w-full object-cover object-top"
                />
                <span className="absolute top-4 left-4 bg-[#291817]/90 px-3 py-1 text-[10px] tracking-[0.22em] text-[#C5A36B]">
                  {collection.indexCode}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#C5A36B]" aria-hidden="true" />
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#C5A36B] font-medium">
                  {collection.heritageRegion}
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#291817]">
                {collection.name}
              </h1>
              <p className="font-serif italic text-xl text-[#9C8677]">
                {collection.tagline}
              </p>
              <p className="text-sm sm:text-base text-[#291817]/80 leading-relaxed max-w-xl">
                {collection.shortDescription}
              </p>

              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  to={`/shop?collection=${collection.slug}`}
                  className="inline-flex items-center gap-2 bg-[#291817] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F5EFE5] hover:bg-[#1E1918] transition-colors"
                >
                  <span>View in Shop All</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Collection Filters & Sorting Bar */}
          <div className="mt-10 pb-6 border-b border-[#291817]/12 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-[#9C8677] mr-1">
                Filter:
              </span>

              {colFabrics.map((fab) => {
                const active = colFilter.fabric === fab;
                return (
                  <button
                    key={fab}
                    type="button"
                    onClick={() =>
                      setColFilter((p) => ({
                        ...p,
                        fabric: active ? '' : fab,
                      }))
                    }
                    className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#291817] text-[#F5EFE5] border-[#291817]'
                        : 'border-[#291817]/25 text-[#291817] hover:border-[#291817]'
                    }`}
                  >
                    {fab}
                  </button>
                );
              })}

              {colColours.map((col) => {
                const active = colFilter.colour === col;
                return (
                  <button
                    key={col}
                    type="button"
                    onClick={() =>
                      setColFilter((p) => ({
                        ...p,
                        colour: active ? '' : col,
                      }))
                    }
                    className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#291817] text-[#F5EFE5] border-[#291817]'
                        : 'border-[#291817]/25 text-[#291817] hover:border-[#291817]'
                    }`}
                  >
                    {col}
                  </button>
                );
              })}

              <select
                value={colFilter.occasion}
                onChange={(e) =>
                  setColFilter((p) => ({ ...p, occasion: e.target.value }))
                }
                aria-label="Filter collection by occasion"
                className="border border-[#291817]/25 bg-[#F5EFE5] px-3 py-1.5 text-xs text-[#291817]"
              >
                <option value="">All Occasions</option>
                {occasions.map((occ) => (
                  <option key={occ.slug} value={occ.slug}>
                    {occ.name}
                  </option>
                ))}
              </select>

              {hasColFilters && (
                <button
                  type="button"
                  onClick={resetColFilters}
                  className="inline-flex items-center gap-1.5 text-xs text-[#9C8677] hover:text-[#291817] px-2 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <div className="flex items-center justify-between lg:justify-end gap-4">
              <div className="flex items-center gap-2 text-xs text-[#291817]/75">
                <span>Max: {formatINR(colFilter.maxPrice)}</span>
                <input
                  type="range"
                  min={12000}
                  max={maxProductPrice}
                  step={1000}
                  value={colFilter.maxPrice}
                  onChange={(e) =>
                    setColFilter((p) => ({
                      ...p,
                      maxPrice: Number(e.target.value),
                    }))
                  }
                  aria-label="Collection maximum price"
                  className="w-28 vastram-slider"
                />
              </div>

              <select
                value={colFilter.sortBy}
                onChange={(e) =>
                  setColFilter((p) => ({
                    ...p,
                    sortBy: e.target.value as FilterState['sortBy'],
                  }))
                }
                aria-label="Sort collection sarees"
                className="border border-[#291817]/25 bg-[#F5EFE5] px-3 py-2 text-xs text-[#291817]"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Collection Product Grid */}
          <div className="mt-10">
            {visibleProducts.length === 0 ? (
              <div className="py-16 text-center border border-[#291817]/15 bg-[#EAE1D3]/35">
                <p className="font-serif text-2xl text-[#291817]">
                  No pieces matched the active filters.
                </p>
                <button
                  type="button"
                  onClick={resetColFilters}
                  className="mt-4 inline-flex items-center gap-2 bg-[#291817] px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#F5EFE5] cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>

          {/* Switch Between All 8 Collections */}
          <div className="mt-20 pt-10 border-t border-[#291817]/15">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#9C8677] mb-5">
              Other VASTRAM Collections
            </p>
            <div className="flex flex-wrap gap-2.5">
              {allCollections
                .filter((c) => c.slug !== collection.slug)
                .map((other) => (
                  <Link
                    key={other.slug}
                    to={`/collections/${other.slug}`}
                    className="border border-[#291817]/25 px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#291817] hover:bg-[#291817] hover:text-[#F5EFE5] transition-colors"
                  >
                    {other.name}
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Collections Directory (/collections) - All 8 Houses
  return (
    <div className="pt-16 sm:pt-24 pb-24 bg-[#F5EFE5] text-[#291817]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal className="max-w-2xl">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-px w-6 bg-[#C5A36B]" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#C5A36B] font-medium">
              All Textile Houses
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#291817]">
            Eight Heritage Collections
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#291817]/80 leading-relaxed">
            Explore every regional weave curated by VASTRAM—spanning Kanjivaram,
            Banarasi, Paithani, Soft Silk, Organza, Chanderi, Fine Cotton, and
            Contemporary Designer textiles.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-12">
          {allCollections.map((col, idx) => (
            <Reveal key={col.slug} delay={(idx % 4) * 0.06}>
              <Link
                to={`/collections/${col.slug}`}
                className="group block focus:outline-none"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE1D3] border border-[#291817]/12">
                  <img
                    src={col.heroImage}
                    alt={col.heroAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 bg-[#291817]/88 px-2 py-0.5 text-[10px] tracking-[0.2em] text-[#C5A36B]">
                    {col.indexCode}
                  </span>
                </div>
                <div className="pt-4 pb-4 border-b border-[#291817]/14">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#9C8677]">
                    {col.heritageRegion}
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <h2 className="font-serif text-2xl text-[#291817]">
                      {col.name}
                    </h2>
                    <ArrowRight className="h-4 w-4 text-[#C5A36B] shrink-0 transition-transform group-hover:translate-x-1" />
                  </div>
                  <p className="mt-2 text-xs text-[#291817]/75 leading-relaxed">
                    {col.shortDescription}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
