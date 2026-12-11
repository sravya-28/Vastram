import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

const heroLineages = [
  { name: 'Kanjivaram', to: '/collections/kanjivaram-silk' },
  { name: 'Banarasi', to: '/collections/banarasi-sarees' },
  { name: 'Paithani', to: '/collections/paithani-sarees' },
  { name: 'Chanderi', to: '/collections/chanderi-sarees' },
  { name: 'Cotton', to: '/collections/cotton-sarees' },
  { name: 'Organza', to: '/collections/organza-sarees' },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[86vh] sm:min-h-[90vh] flex items-end bg-[#291817] text-[#F5EFE5] overflow-hidden"
    >
      {/* Full-Width Editorial Hero Photograph */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgY }}
        initial={prefersReducedMotion ? false : { scale: 1.06, opacity: 0.78 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <img
          src="/images/vastram-hero.jpg"
          alt="Indian woman wearing a deep wine Kanjivaram silk saree with antique gold zari border inside a sunlit heritage sandstone courtyard"
          className="h-full w-full object-cover object-[62%_20%]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#291817]/92 via-[#291817]/55 to-[#291817]/15"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#291817]/88 via-transparent to-[#291817]/25"
          aria-hidden="true"
        />
      </motion.div>

      {/* Architectural Gold Frame Accent */}
      <div
        className="pointer-events-none hidden md:block absolute inset-5 border border-[#C5A36B]/22 z-10"
        aria-hidden="true"
      />

      {/* Editorial Copy & Bottom Lineage Strip */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 sm:px-10 pb-12 sm:pb-16 pt-28">
        <div className="max-w-2xl">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="h-px w-8 bg-[#C5A36B]" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.32em] text-[#C5A36B] font-medium">
              {siteConfig.brandName} &middot; {siteConfig.tagline}
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.85,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-serif text-4xl sm:text-5xl lg:text-[4.1rem] leading-[1.04] tracking-[0.015em] text-[#F5EFE5]"
          >
            THE BEAUTY OF TRADITION, WOVEN INTO EVERY THREAD.
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.42 }}
            className="mt-5 text-sm sm:text-lg text-[#EAE1D3]/92 leading-relaxed max-w-xl"
          >
            Discover timeless Indian sarees shaped by heritage, artistry, and the
            beauty of craftsmanship.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.56 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/shop"
              className="inline-flex items-center gap-2.5 bg-[#C5A36B] px-7 py-4 text-xs uppercase tracking-[0.22em] text-[#291817] font-semibold hover:bg-[#F5EFE5] transition-colors"
            >
              <span>EXPLORE THE COLLECTION</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/our-story"
              className="inline-flex items-center gap-2.5 border border-[#F5EFE5]/60 bg-[#291817]/35 px-7 py-4 text-xs uppercase tracking-[0.22em] text-[#F5EFE5] hover:border-[#C5A36B] hover:text-[#C5A36B] transition-colors"
            >
              <span>OUR STORY</span>
            </Link>
          </motion.div>
        </div>

        {/* Quiet Bottom Regional Weaves Index */}
        <div className="mt-12 pt-5 border-t border-[#C5A36B]/25 hidden md:flex items-center justify-between gap-4">
          <span className="text-[10px] uppercase tracking-[0.26em] text-[#C5A36B]">
            Regional Weaves Index
          </span>
          <div className="flex flex-wrap items-center gap-6">
            {heroLineages.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-[11px] uppercase tracking-[0.22em] text-[#DFD4C2]/80 hover:text-[#C5A36B] transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
