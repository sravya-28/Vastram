import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, RotateCcw } from 'lucide-react';
import { catalogService } from '../services/catalogService';
import { FilterState } from '../types';
import { formatINR } from '../config/siteConfig';
import { ProductCard } from '../components/common/ProductCard';
import { Reveal } from '../components/common/Reveal';

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const collections = catalogService.getCollections();
  const occasions = catalogService.getOccasions();
  const { fabrics, colours, maxProductPrice } = useMemo(
    () => catalogService.getFilterOptions(),
    []
  );

  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const [filters, setFilters] = useState<FilterState>(() => ({
    search: searchParams.get('q') ?? '',
    collection: searchParams.get('collection') ?? '',
    fabric: searchParams.get('fabric') ?? '',
    colour: searchParams.get('colour') ?? '',
    occasion: searchParams.get('occasion') ?? '',
    maxPrice: maxProductPrice,
    sortBy:
      (searchParams.get('sort') as FilterState['sortBy']) || 'featured',
  }));

  useEffect(() => {
    const q = searchParams.get('q') ?? '';
    const collection = searchParams.get('collection') ?? '';
    const fabric = searchParams.get('fabric') ?? '';
    const colour = searchParams.get('colour') ?? '';
    const occasion = searchParams.get('occasion') ?? '';
    const sortBy =
      (searchParams.get('sort') as FilterState['sortBy']) || 'featured';

    setFilters((prev) => ({
      ...prev,
      search: prev.search.trim() === q ? prev.search : q,
      collection,
      fabric,
      colour,
      occasion,
      sortBy,
    }));
  }, [searchParams]);

  const updateFilter = <K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => {
    setFilters((prev) => {
      const next = { ...prev, [key]: value };
      const params = new URLSearchParams();
      if (next.search.trim()) params.set('q', next.search.trim());
      if (next.collection) params.set('collection', next.collection);
      if (next.occasion) params.set('occasion', next.occasion);
      if (next.fabric) params.set('fabric', next.fabric);
      if (next.colour) params.set('colour', next.colour);
      if (next.sortBy !== 'featured') params.set('sort', next.sortBy);
      setSearchParams(params, { replace: true });
      return next;
    });
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      collection: '',
      fabric: '',
      colour: '',
      occasion: '',
      maxPrice: maxProductPrice,
      sortBy: 'featured',
    });
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(
    () => catalogService.filterProducts(filters),
    [filters]
  );

  const hasActiveFilters = Boolean(
    filters.search ||
      filters.collection ||
      filters.fabric ||
      filters.colour ||
      filters.occasion ||
      filters.maxPrice < maxProductPrice
  );

  const filterSidebarContent = (
    <div className="space-y-8">
      {/* Category / Collection Filter */}
      <div>
        <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#9C8677] font-medium mb-3">
          Category
        </h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => updateFilter('collection', '')}
            className={`block w-full text-left text-sm py-1 transition-colors cursor-pointer ${
              filters.collection === ''
                ? 'font-semibold text-[#291817] underline underline-offset-4 decoration-[#C5A36B]'
                : 'text-[#291817]/75 hover:text-[#291817]'
            }`}
          >
            All Categories
          </button>
          {collections.map((col) => (
            <button
              key={col.slug}
              type="button"
              onClick={() => updateFilter('collection', col.slug)}
              className={`block w-full text-left text-sm py-1 transition-colors cursor-pointer ${
                filters.collection === col.slug
                  ? 'font-semibold text-[#291817] underline underline-offset-4 decoration-[#C5A36B]'
                  : 'text-[#291817]/75 hover:text-[#291817]'
              }`}
            >
              {col.name}
            </button>
          ))}
        </div>
      </div>

      {/* Occasion Filter */}
      <div className="pt-6 border-t border-[#291817]/14">
        <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#9C8677] font-medium mb-3">
          Occasion
        </h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => updateFilter('occasion', '')}
            className={`block w-full text-left text-sm py-1 transition-colors cursor-pointer ${
              filters.occasion === ''
                ? 'font-semibold text-[#291817] underline underline-offset-4 decoration-[#C5A36B]'
                : 'text-[#291817]/75 hover:text-[#291817]'
            }`}
          >
            All Occasions
          </button>
          {occasions.map((occ) => (
            <button
              key={occ.slug}
              type="button"
              onClick={() => updateFilter('occasion', occ.slug)}
              className={`block w-full text-left text-sm py-1 transition-colors cursor-pointer ${
                filters.occasion === occ.slug
                  ? 'font-semibold text-[#291817] underline underline-offset-4 decoration-[#C5A36B]'
                  : 'text-[#291817]/75 hover:text-[#291817]'
              }`}
            >
              {occ.name}
            </button>
          ))}
        </div>
      </div>

      {/* Fabric Filter */}
      <div className="pt-6 border-t border-[#291817]/14">
        <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#9C8677] font-medium mb-3">
          Fabric
        </h3>
        <div className="flex flex-wrap gap-2">
          {fabrics.map((fab) => {
            const active = filters.fabric === fab;
            return (
              <button
                key={fab}
                type="button"
                onClick={() => updateFilter('fabric', active ? '' : fab)}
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
        </div>
      </div>

      {/* Colour Filter */}
      <div className="pt-6 border-t border-[#291817]/14">
        <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#9C8677] font-medium mb-3">
          Colour
        </h3>
        <div className="flex flex-wrap gap-2">
          {colours.map((col) => {
            const active = filters.colour === col;
            return (
              <button
                key={col}
                type="button"
                onClick={() => updateFilter('colour', active ? '' : col)}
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
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="pt-6 border-t border-[#291817]/14">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#9C8677] font-medium">
            Price Up To
          </h3>
          <span className="text-xs font-medium text-[#291817]">
            {formatINR(filters.maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={12000}
          max={maxProductPrice}
          step={1000}
          value={filters.maxPrice}
          onChange={(e) => updateFilter('maxPrice', Number(e.target.value))}
          aria-label="Maximum saree price in INR"
          className="w-full vastram-slider"
        />
        <div className="mt-2 flex justify-between text-[11px] text-[#291817]/65">
          <span>{formatINR(12000)}</span>
          <span>{formatINR(maxProductPrice)}</span>
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearFilters}
          className="inline-flex w-full items-center justify-center gap-2 border border-[#291817]/35 px-4 py-3 text-xs uppercase tracking-[0.2em] text-[#291817] hover:bg-[#EAE1D3] transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Clear All Filters</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="pt-14 sm:pt-20 pb-24 bg-[#F5EFE5] text-[#291817] min-h-screen">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-3 mb-3">
            <span className="h-px w-6 bg-[#C5A36B]" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#C5A36B] font-medium">
              Complete Textile Archive
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#291817]">
            Shop All Sarees
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#291817]/78 max-w-2xl">
            Curated Kanjivaram, Banarasi, Paithani, Soft Silk, Organza, Chanderi,
            Cotton, and Designer sarees across ceremonial and everyday moods.
          </p>
        </Reveal>

        {/* Top Search + Sort + Filter Trigger */}
        <div className="mt-10 pb-6 border-b border-[#291817]/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="h-4 w-4 text-[#291817]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={filters.search}
              onChange={(e) => updateFilter('search', e.target.value)}
              placeholder="Search saree, weave, fabric, or shade..."
              aria-label="Search VASTRAM sarees"
              className="w-full border border-[#291817]/25 bg-[#F5EFE5] pl-10 pr-9 py-2.5 text-sm text-[#291817] placeholder:text-[#291817]/40 focus:border-[#291817] focus:outline-none"
            />
            {filters.search && (
              <button
                type="button"
                onClick={() => updateFilter('search', '')}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#291817]/60 hover:text-[#291817] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between md:justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowMobileFilters((v) => !v)}
              className="lg:hidden inline-flex items-center gap-2 border border-[#291817]/30 px-4 py-2.5 text-xs uppercase tracking-[0.18em] text-[#291817] cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>{showMobileFilters ? 'Hide Filters' : 'Filters'}</span>
            </button>

            <p className="text-xs text-[#291817]/75">
              Showing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'saree' : 'sarees'}
            </p>

            <div className="flex items-center gap-2">
              <label
                htmlFor="vastram-shop-sort"
                className="text-[11px] uppercase tracking-[0.2em] text-[#9C8677]"
              >
                Sort
              </label>
              <select
                id="vastram-shop-sort"
                value={filters.sortBy}
                onChange={(e) =>
                  updateFilter(
                    'sortBy',
                    e.target.value as FilterState['sortBy']
                  )
                }
                className="border border-[#291817]/25 bg-[#F5EFE5] px-3 py-2 text-xs text-[#291817] focus:border-[#291817] focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mobile Expandable Filters */}
        {showMobileFilters && (
          <div className="lg:hidden mt-6 p-6 bg-[#EAE1D3]/55 border border-[#291817]/15">
            {filterSidebarContent}
          </div>
        )}

        {/* Sidebar + Product Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <aside className="hidden lg:block lg:col-span-3 sticky top-32 bg-[#EAE1D3]/40 border border-[#291817]/14 p-6">
            {filterSidebarContent}
          </aside>

          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center border border-[#291817]/14 bg-[#EAE1D3]/30 px-6">
                <h2 className="font-serif text-3xl text-[#291817]">
                  No Matching Sarees Found
                </h2>
                <p className="mt-3 text-sm text-[#291817]/75 max-w-md mx-auto">
                  Adjust your price threshold or clear active filters to browse
                  all handwoven lineages.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 inline-flex items-center gap-2 bg-[#291817] px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#F5EFE5] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Filters</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-7 gap-y-12">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
