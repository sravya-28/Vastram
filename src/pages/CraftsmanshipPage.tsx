import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../components/common/Reveal';
import { SectionTitle } from '../components/common/SectionTitle';

const techniques = [
  {
    code: '01',
    name: 'Three-Shuttle Korvai',
    tradition: 'Kanjivaram Silk Tradition',
    description:
      'Separate warp threads for the saree field and bold borders are bound together directly on the loom at every weft pick by synchronized shuttle throws, creating an interlocking seam built to endure decades.',
  },
  {
    code: '02',
    name: 'Kadhua Supplementary Weft',
    tradition: 'Banarasi Brocade Lineage',
    description:
      'Individual paisley and floral motifs are woven independently across the surface with miniature silk and zari spools rather than long cut-work threads behind the cloth—yielding crisp, snag-free heirloom relief.',
  },
  {
    code: '03',
    name: 'Tapestry Weft Interlock',
    tradition: 'Paithani Weaving Craft',
    description:
      'Instead of mechanical punch-cards, peacock medallions and multi-hued geometric vines in the pallu are joined finger-by-finger cleanly on the loom so both faces reflect sharp artisan control.',
  },
  {
    code: '04',
    name: 'Gossamer Silk-Cotton & Jamdani',
    tradition: 'Chanderi & Fine Handloom Cotton',
    description:
      'Lightweight handspun silk warps crossed with airy fine cotton wefts yield breathable transparency and sculptural pleats ideal for India’s sun-warmed seasons.',
  },
];

export function CraftsmanshipPage() {
  return (
    <div className="bg-[#F5EFE5] text-[#291817]">
      <section className="pt-20 pb-16 sm:pt-28 sm:pb-20 border-b border-[#291817]/12">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <Reveal className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#C5A36B]" aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#C5A36B] font-medium">
                Living Looms &amp; Material Craft
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl leading-[1.06] text-[#291817]">
              MORE THAN A SAREE. A LEGACY IN EVERY THREAD.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#291817]/80 leading-relaxed">
              True Indian textile luxury resides inside structural integrity—raw
              yarn preparation, patient loom tension, hand-guided metallic zari,
              and thoughtful proportion across every fold.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#291817] text-[#F5EFE5]">
        <div className="mx-auto max-w-6xl px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-7">
            <div className="aspect-[16/11] overflow-hidden border border-[#C5A36B]/30 bg-[#1E1918]">
              <img
                src="/images/craft-handloom.jpg"
                alt="Artisan hands guiding wooden shuttle across silk border on wooden handloom"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#C5A36B] font-medium">
              Wood, Silk &amp; Time
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl leading-tight text-[#F5EFE5]">
              The Dialogue Between Hand &amp; Shuttle
            </h2>
            <p className="text-sm sm:text-base text-[#DFD4C2]/85 leading-relaxed">
              Before weaving commences, skeins of pure silk and cotton undergo
              degumming, colour-bath dyeing, twisting, and cautious warping over
              long bamboo posts so every thread carries tensile poise.
            </p>
            <p className="text-sm sm:text-base text-[#DFD4C2]/80 leading-relaxed">
              As the wooden shuttle travels thread by thread across tight sheds,
              borders emerge in geometric discipline—celebrating patience over
              haste.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionTitle
            eyebrow="Regional Techniques"
            title="FOUR FOUNDATIONS OF WEAVE"
            subtitle="Distinct interlacing architectures across VASTRAM’s curated saree houses."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
            {techniques.map((t, idx) => (
              <Reveal
                key={t.code}
                delay={idx * 0.06}
                className="border border-[#291817]/15 bg-[#EAE1D3]/45 p-8 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10.5px] uppercase tracking-[0.24em] text-[#C5A36B] font-medium">
                    {t.tradition}
                  </span>
                  <span className="font-serif text-2xl text-[#9C8677]">
                    {t.code}
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#291817]">
                  {t.name}
                </h3>
                <p className="text-sm text-[#291817]/80 leading-relaxed">
                  {t.description}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal className="bg-[#EAE1D3]/40 border border-[#291817]/12 overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/images/craft-zari-border.jpg"
                  alt="Close-up of intricately woven gold zari saree border"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C5A36B]">
                  Border Proportion
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#291817]">
                  Zari Motifs &amp; Selvedge Weight
                </h3>
              </div>
            </Reveal>

            <Reveal
              delay={0.08}
              className="bg-[#EAE1D3]/40 border border-[#291817]/12 overflow-hidden"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/images/craft-silk-threads.jpg"
                  alt="Dyed natural mulberry silk threads tensioned across handloom beams"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C5A36B]">
                  Natural Fibres
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#291817]">
                  Raw Silk &amp; Botanical Hues
                </h3>
              </div>
            </Reveal>
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2.5 bg-[#291817] px-8 py-4 text-xs uppercase tracking-[0.22em] text-[#F5EFE5] hover:bg-[#1E1918] transition-colors"
            >
              <span>Browse Woven Pieces</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
