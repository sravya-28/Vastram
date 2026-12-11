import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../components/common/Reveal';
import { SectionTitle } from '../components/common/SectionTitle';
import { VastramLogo } from '../components/common/VastramLogo';

export function OurStoryPage() {
  return (
    <div className="bg-[#F5EFE5] text-[#291817]">
      {/* Opening Band */}
      <section className="pt-20 pb-16 sm:pt-28 sm:pb-24 border-b border-[#291817]/12">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <Reveal className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#C5A36B]" aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#C5A36B] font-medium">
                The House of VASTRAM
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl leading-[1.05] text-[#291817]">
              TRADITION, WOVEN TO LAST.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#291817]/80 leading-relaxed">
              VASTRAM began with quiet reverence for Indian textile architecture—how
              twisted silk warps, natural handspun cottons, and restrained metallic
              zari transform six yards into living heirloom form.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Split Heritage Essay */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <div className="aspect-[3/4] overflow-hidden bg-[#EAE1D3] border border-[#291817]/12">
                <img
                  src="/images/col-kanjivaram.jpg"
                  alt="Indian woman wearing a burnt-amber gold and deep plum Kanjivaram silk saree beside carved temple pillars"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#C5A36B] font-medium">
                The Art of Indian Textiles
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight text-[#291817]">
                Poise Shaped by Patience
              </h2>
              <p className="text-sm sm:text-base text-[#291817]/80 leading-relaxed">
                Across regional Indian weaving traditions, a saree is designed as
                a complete architectural composition: measured field colour, crisp
                contrast or tonal borders, subtle scattered buttis, and a culminating
                pallu built for movement.
              </p>
              <p className="text-sm sm:text-base text-[#291817]/75 leading-relaxed">
                From weighty Kanchipuram temple borders and kadhua Banarasi
                paisleys to sunlit Chanderi silk-cotton and breathable Jamdani
                cotton, VASTRAM brings diverse weaves together under a unified eye
                for dignity and longevity.
              </p>

              <div className="pt-4 border-t border-[#291817]/14 grid grid-cols-2 gap-6">
                <div>
                  <p className="font-serif text-2xl text-[#291817]">
                    Eight Lineages
                  </p>
                  <p className="mt-1 text-xs text-[#291817]/70 leading-relaxed">
                    Kanjivaram, Banarasi, Paithani, Soft Silk, Organza, Chanderi,
                    Cotton, and Designer drapes.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl text-[#291817]">
                    Enduring Palettes
                  </p>
                  <p className="mt-1 text-xs text-[#291817]/70 leading-relaxed">
                    Deep wine, warm ivory, antique gold, emerald, indigo, and
                    sandalwood hues composed without fleeting novelty.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Brand Emblem & Packaging Seal Variations Showcase */}
      <section className="py-20 bg-[#EAE1D3]/60 border-t border-b border-[#291817]/12">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionTitle
            eyebrow="House Identity &amp; Marks"
            title="THE VASTRAM SYMMETRY"
            subtitle="Rooted in shuttle-and-warp geometry, our emblem carries three functional expressions across woven cloth labels, archival tissue wraps, and digital patronage."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            <Reveal className="bg-[#F5EFE5] border border-[#291817]/15 p-8 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#9C8677]">
                  01 &middot; Primary Identity
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#291817]">
                  Full Emblem &amp; Wordmark
                </h3>
              </div>
              <div className="py-8 flex items-center justify-center border-y border-[#291817]/12">
                <VastramLogo variant="full" tone="dark" size="md" showTagline />
              </div>
              <p className="text-xs text-[#291817]/75 leading-relaxed">
                Paired architectural shuttle emblem with Cormorant Garamond serif
                lettering and primary microcopy.
              </p>
            </Reveal>

            <Reveal
              delay={0.08}
              className="bg-[#291817] text-[#F5EFE5] border border-[#C5A36B]/30 p-8 flex flex-col justify-between space-y-6"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C5A36B]">
                  02 &middot; Browser &amp; Seal
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#F5EFE5]">
                  Standalone Textile Emblem
                </h3>
              </div>
              <div className="py-8 flex items-center justify-center border-y border-[#C5A36B]/20">
                <VastramLogo variant="emblem" tone="light" size="lg" />
              </div>
              <p className="text-xs text-[#DFD4C2]/75 leading-relaxed">
                Symmetrical zari diamond mark refined for small digital favicons
                and brass-foil garment seals.
              </p>
            </Reveal>

            <Reveal
              delay={0.14}
              className="bg-[#F5EFE5] border border-[#291817]/15 p-8 flex flex-col justify-between space-y-6"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#9C8677]">
                  03 &middot; Woven Cloth Tag
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#291817]">
                  Single-Colour Packaging Mark
                </h3>
              </div>
              <div className="py-8 flex items-center justify-center border-y border-[#291817]/12 text-[#291817]">
                <div className="border border-[#291817]/30 px-6 py-4">
                  <VastramLogo variant="mono" size="sm" showTagline />
                </div>
              </div>
              <p className="text-xs text-[#291817]/75 leading-relaxed">
                Monochrome impression engineered for cotton care ribbons, archival
                muslin bags, and letterpress stationery.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/craftsmanship"
              className="inline-flex items-center gap-2.5 bg-[#291817] px-8 py-4 text-xs uppercase tracking-[0.22em] text-[#F5EFE5] hover:bg-[#1E1918] transition-colors"
            >
              <span>Discover Our Craftsmanship</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
