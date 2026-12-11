import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../common/Reveal';

const craftPillars = [
  {
    code: 'I',
    title: 'Warp Tension & Rhythm',
    body: 'Silk and natural cotton threads are starched, sorted, and stretched uniformly across wooden pit-looms before the first shuttle throws.',
  },
  {
    code: 'II',
    title: 'Zari & Motif Relief',
    body: 'Supplementary weft spools build floral jaal, temple korvai joins, and geometric borders without stiff mechanical backing.',
  },
  {
    code: 'III',
    title: 'Architectural Drape',
    body: 'Balanced fabric gram weight ensures pleats anchor cleanly along the waist while the woven pallu falls with composed sheen.',
  },
];

export function ArtOfWeavingSection() {
  return (
    <section className="bg-[#291817] text-[#F5EFE5] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Editorial Heading & Pillars */}
          <Reveal className="lg:col-span-5 space-y-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C5A36B]" aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#C5A36B] font-medium">
                The Art of Weaving
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.08] text-[#F5EFE5]">
              MORE THAN A SAREE. A LEGACY IN EVERY THREAD.
            </h2>

            <p className="text-sm sm:text-base text-[#DFD4C2]/85 leading-relaxed">
              Every Indian handwoven saree holds quiet discipline inside its
              selvedge—decades of regional pattern vocabulary refined across
              three-shuttle korvai seams, kadhua floral weaving, and translucent
              silk-cotton warps.
            </p>

            <div className="space-y-5 pt-3 border-t border-[#C5A36B]/25">
              {craftPillars.map((pillar) => (
                <div key={pillar.code} className="flex gap-4">
                  <span className="font-serif text-xl text-[#C5A36B] w-5 shrink-0">
                    {pillar.code}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl text-[#F5EFE5]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#DFD4C2]/75 leading-relaxed">
                      {pillar.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/craftsmanship"
                className="inline-flex items-center gap-2.5 border border-[#C5A36B] px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#F5EFE5] hover:bg-[#C5A36B] hover:text-[#291817] transition-colors"
              >
                <span>Explore Weaving Craftsmanship</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          {/* Right Triptych Imagery Strip */}
          <div className="lg:col-span-7 space-y-5">
            <Reveal delay={0.08}>
              <div className="aspect-[16/10] overflow-hidden bg-[#1E1918] border border-[#C5A36B]/25">
                <img
                  src="/images/craft-handloom.jpg"
                  alt="Artisan hands guiding a wooden shuttle across wine silk and gold zari border on a traditional pit-loom"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Reveal delay={0.14}>
                <div className="aspect-[4/3] overflow-hidden bg-[#1E1918] border border-[#C5A36B]/20">
                  <img
                    src="/images/craft-zari-border.jpg"
                    alt="Close-up of intricately woven antique gold zari motifs along silk saree border"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-2.5 text-[10.5px] uppercase tracking-[0.22em] text-[#C5A36B]">
                  Zari Border Detailing
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="aspect-[4/3] overflow-hidden bg-[#1E1918] border border-[#C5A36B]/20">
                  <img
                    src="/images/craft-silk-threads.jpg"
                    alt="Hand-dyed mulberry silk warp threads stretched taut on wooden beam"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-2.5 text-[10.5px] uppercase tracking-[0.22em] text-[#C5A36B]">
                  Natural Silk Yarn Preparation
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
