import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { collections } from '../../data/collections';
import { SectionTitle } from '../common/SectionTitle';
import { Reveal } from '../common/Reveal';

export function FeaturedCollectionsSection() {
  const featured = collections.filter((c) => c.featuredOnHome);
  const supplementary = collections.filter((c) => !c.featuredOnHome);

  return (
    <section className="py-20 sm:py-28 bg-[#F5EFE5] border-b border-[#291817]/12">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionTitle
            eyebrow="Curated Heritage Houses"
            title="TIMELESS TEXTILE TRADITIONS"
            subtitle="Six signature collections honoring classic handloom weaving—complemented by fine Chanderi silk-cottons and pure handspun Cotton weaves."
          />
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 self-start md:self-auto text-xs uppercase tracking-[0.2em] text-[#291817] border-b border-[#C5A36B] pb-1.5 hover:text-[#C5A36B] transition-colors"
          >
            <span>All Eight Collections</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Staggered Dual-Column Editorial Cards (01 - 06) */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {featured.map((collection, idx) => (
            <Reveal
              key={collection.slug}
              delay={(idx % 3) * 0.06}
              className={idx % 2 === 1 ? 'lg:mt-8' : ''}
            >
              <Link
                to={`/collections/${collection.slug}`}
                className="group block focus:outline-none"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE1D3] border border-[#291817]/10">
                  <img
                    src={collection.heroImage}
                    alt={collection.heroAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 bg-[#291817]/88 px-2.5 py-1 text-[10px] tracking-[0.22em] text-[#C5A36B]">
                    {collection.indexCode}
                  </span>
                </div>

                <div className="pt-5 pb-4 border-b border-[#291817]/15">
                  <p className="text-[10.5px] uppercase tracking-[0.24em] text-[#9C8677]">
                    {collection.heritageRegion}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <h3 className="font-serif text-2xl sm:text-[1.75rem] text-[#291817] group-hover:text-[#291817]/80">
                      {collection.homeTitle}
                    </h3>
                    <ArrowRight className="h-4 w-4 text-[#C5A36B] transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                  <p className="mt-2.5 text-sm text-[#291817]/75 leading-relaxed">
                    {collection.shortDescription}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Dedicated Strip for Chanderi & Cotton Collections */}
        {supplementary.length > 0 && (
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 pt-12 border-t border-[#291817]/12">
            {supplementary.map((item) => (
              <Reveal key={item.slug}>
                <Link
                  to={`/collections/${item.slug}`}
                  className="group grid grid-cols-12 items-center gap-5 bg-[#EAE1D3]/55 border border-[#291817]/12 hover:border-[#C5A36B] transition-colors p-4 sm:p-5"
                >
                  <div className="col-span-4 aspect-[3/4] overflow-hidden bg-[#EAE1D3]">
                    <img
                      src={item.heroImage}
                      alt={item.heroAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="col-span-8 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.24em] text-[#C5A36B] font-medium">
                        Collection {item.indexCode}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#291817] group-hover:translate-x-1 transition-transform" />
                    </div>
                    <h3 className="font-serif text-2xl text-[#291817]">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#291817]/75 leading-relaxed">
                      {item.shortDescription}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
