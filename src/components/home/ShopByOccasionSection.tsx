import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { occasions } from '../../data/occasions';
import { SectionTitle } from '../common/SectionTitle';
import { Reveal } from '../common/Reveal';

export function ShopByOccasionSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#EAE1D3]/60 border-b border-[#291817]/12">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionTitle
          eyebrow="Curated By Moment"
          title="SHOP BY OCCASION"
          subtitle="From sacred bridal mandates and lamp-lit festivities to crisp sunlit mornings—every occasion calls for its own texture and lustre."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {occasions.map((occ, idx) => (
            <Reveal
              key={occ.slug}
              delay={idx * 0.06}
              className={idx % 2 === 1 ? 'lg:translate-y-4' : ''}
            >
              <Link
                to={`/shop?occasion=${occ.slug}`}
                className="group block bg-[#F5EFE5] border border-[#291817]/14 hover:border-[#C5A36B] transition-colors h-full"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE1D3]">
                  <img
                    src={occ.image}
                    alt={occ.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#291817]/70 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center bg-[#F5EFE5]/90 font-serif text-sm text-[#291817]">
                    {occ.indexCode}
                  </span>
                  <span className="absolute bottom-3.5 left-4 text-[10px] uppercase tracking-[0.24em] text-[#C5A36B]">
                    {occ.eyebrow}
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-2xl text-[#291817]">
                      {occ.name}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 text-[#C5A36B] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#291817]/75 leading-relaxed">
                    {occ.description}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
