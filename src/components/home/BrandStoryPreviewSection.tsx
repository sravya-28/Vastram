import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../common/Reveal';
import { VastramLogo } from '../common/VastramLogo';

export function BrandStoryPreviewSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#F5EFE5]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Asymmetric Visual + Archival Seal Panel */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-5 items-center">
            <Reveal className="col-span-8">
              <div className="aspect-[3/4] overflow-hidden bg-[#EAE1D3] border border-[#291817]/12">
                <img
                  src="/images/story-atelier.jpg"
                  alt="Archival handwoven crimson and antique gold silk brocade saree draped in classical pleats"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="col-span-4 space-y-5">
              {/* Single-colour packaging seal variation */}
              <div className="bg-[#291817] text-[#F5EFE5] p-5 border border-[#C5A36B]/40 text-center space-y-3">
                <VastramLogo variant="emblem" size="md" className="mx-auto" />
                <p className="text-[9.5px] uppercase tracking-[0.24em] text-[#C5A36B]">
                  House Signature
                </p>
                <p className="font-serif italic text-sm text-[#EAE1D3]">
                  Tradition, Woven to Last.
                </p>
              </div>

              <div className="aspect-square overflow-hidden bg-[#EAE1D3] border border-[#291817]/12">
                <img
                  src="/images/story-pallu.jpg"
                  alt="Traditional Indian handwoven saree border and zari weft close-up"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          {/* Right: Editorial Brand Philosophy */}
          <Reveal delay={0.12} className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C5A36B]" aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#C5A36B] font-medium">
                The House of VASTRAM
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.08] text-[#291817]">
              TIMELESS INDIAN TEXTILES FOR MODERN ARCHIVES.
            </h2>

            <p className="text-sm sm:text-base text-[#291817]/80 leading-relaxed">
              VASTRAM was created around a simple devotion: an heirloom saree
              deserves the architectural serenity of a gallery and the tactile
              honesty of a living loom. Every textile—whether pure Kanchipuram
              mulberry silk or sunlit Jamdani cotton—carries centuries of poise.
            </p>

            <p className="text-sm sm:text-base text-[#291817]/75 leading-relaxed">
              Rather than seasonal haste, our curation focuses on proportion,
              unbleached natural fibres, luminous zari balance, and enduring
              palettes meant to be worn across lifetimes.
            </p>

            <div className="pt-4 border-t border-[#291817]/15 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="font-serif text-xl text-[#291817]">
                  Material Honesty
                </p>
                <p className="mt-1 text-xs text-[#291817]/70 leading-relaxed">
                  Pure silks, silk-cotton Chanderis, crisp cottons, and crisp
                  translucent organzas.
                </p>
              </div>
              <div>
                <p className="font-serif text-xl text-[#291817]">
                  Measured Restraint
                </p>
                <p className="mt-1 text-xs text-[#291817]/70 leading-relaxed">
                  Classical border weights tailored with contemporary quietness.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/our-story"
                className="inline-flex items-center gap-2.5 bg-[#291817] px-7 py-4 text-xs uppercase tracking-[0.22em] text-[#F5EFE5] hover:bg-[#1E1918] transition-colors"
              >
                <span>DISCOVER OUR STORY</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
