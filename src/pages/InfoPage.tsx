import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Reveal } from '../components/common/Reveal';
import { siteConfig } from '../config/siteConfig';

export type InfoKind = 'shipping-returns' | 'faqs' | 'privacy' | 'terms';

const faqs = [
  {
    q: 'Do VASTRAM silk and cotton sarees include an unstitched blouse piece?',
    a: 'All Kanjivaram, Banarasi, Paithani, Soft Silk, Chanderi, Organza, and Cotton sarees specify full dimensions on their individual product detail page—most paired with an accompanying 0.80m to 0.90m unstitched running blouse length.',
  },
  {
    q: 'How should I preserve handwoven Kanjivaram, Banarasi, and Chanderi sarees?',
    a: 'Dry clean pure silks and zari textiles exclusively. Fold softly inside breathable unbleached muslin cloth away from direct light, altering folds every few months.',
  },
  {
    q: 'Why do handloom cotton and silk textiles display gentle slub or motif variance?',
    a: 'Subtle slub textures and slight tonal variation reflect hand-tensioned looms rather than automated factory mills.',
  },
  {
    q: 'Is payment processing active in this storefront preview?',
    a: 'No. Orders placed on checkout generate a local demonstration confirmation without contacting an external payment processor.',
  },
];

const copyMap: Record<
  InfoKind,
  {
    eyebrow: string;
    title: string;
    intro: string;
    sections: { heading: string; paragraphs: string[] }[];
  }
> = {
  'shipping-returns': {
    eyebrow: 'Client Care',
    title: 'Shipping & Returns',
    intro:
      'Every VASTRAM saree is prepared in breathable acid-free tissue paper and archival cotton cloth wrapping.',
    sections: [
      {
        heading: 'Insured Domestic Dispatch',
        paragraphs: [
          `Orders valued at ₹${siteConfig.shipping.freeThreshold.toLocaleString(
            'en-IN'
          )} or higher receive complimentary insured standard shipping across India.`,
          `Orders below this threshold carry a flat shipping charge of ₹${siteConfig.shipping.flatFee}. Dispatch schedules vary by destination PIN code.`,
        ],
      },
      {
        heading: 'Returns & Exchanges Guidelines',
        paragraphs: [
          'Because handloom silks, Chanderis, and pure cottons are delicate fabrics, pieces returned within 7 days must remain unworn, unwashed, with original tags attached and blouse fabric uncut.',
          'Custom-finished sarees (including fall & pico, tassels, or blouse stitching) are not eligible for return.',
        ],
      },
    ],
  },
  faqs: {
    eyebrow: 'Client Care',
    title: 'Frequently Asked Questions',
    intro:
      'Guidance across sizing, textile longevity, and storefront preview usage.',
    sections: [],
  },
  privacy: {
    eyebrow: 'Governance',
    title: 'Privacy Policy',
    intro:
      'VASTRAM handles browser storage and form interactions transparently.',
    sections: [
      {
        heading: 'Browser Storage',
        paragraphs: [
          'Shopping bag and wishlist items persist locally in your browser using localStorage so curated pieces survive reloads.',
        ],
      },
      {
        heading: 'Form Validation & Preview Behavior',
        paragraphs: [
          'Inputs submitted through the newsletter, contact inquiry, or preview checkout remain strictly client-side in this preview and are not transmitted externally.',
        ],
      },
    ],
  },
  terms: {
    eyebrow: 'Governance',
    title: 'Terms & Conditions',
    intro: 'Terms governing use of the VASTRAM digital showroom.',
    sections: [
      {
        heading: 'Editorial Storefront Preview',
        paragraphs: [
          'Product pricing, inventory indicators, and checkout confirmation references shown across VASTRAM serve as an interactive demonstration storefront with sample catalog entries.',
        ],
      },
      {
        heading: 'Colour & Craft Representation',
        paragraphs: [
          'Natural zari and handspun dyes shift gently across studio lighting and display calibration.',
        ],
      },
    ],
  },
};

export function InfoPage({ kind }: { kind: InfoKind }) {
  const data = copyMap[kind];
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="pt-16 sm:pt-24 pb-24 bg-[#F5EFE5] text-[#291817]">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-3 mb-3">
            <span className="h-px w-6 bg-[#C5A36B]" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#C5A36B] font-medium">
              {data.eyebrow}
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#291817]">
            {data.title}
          </h1>
          <p className="mt-4 text-base text-[#291817]/80 leading-relaxed max-w-2xl">
            {data.intro}
          </p>
        </Reveal>

        <div className="mt-12 border-t border-[#291817]/15 pt-10 space-y-10">
          {kind === 'faqs' ? (
            <div className="divide-y divide-[#291817]/15 border-b border-[#291817]/15">
              {faqs.map((faq, idx) => {
                const open = openIdx === idx;
                return (
                  <div key={faq.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenIdx(open ? null : idx)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-serif text-xl sm:text-2xl text-[#291817]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 text-[#C5A36B] shrink-0 transition-transform ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <p className="mt-3 text-sm sm:text-base text-[#291817]/80 leading-relaxed pr-8">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            data.sections.map((sec) => (
              <Reveal key={sec.heading} className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#291817]">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-sm sm:text-base text-[#291817]/80 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </Reveal>
            ))
          )}
        </div>

        <div className="mt-14 pt-8 border-t border-[#291817]/15 flex flex-wrap justify-between items-center gap-4">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#291817] px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#F5EFE5]"
          >
            <span>Explore Sarees</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to="/contact"
            className="text-xs uppercase tracking-[0.2em] text-[#291817] underline underline-offset-4 hover:text-[#C5A36B]"
          >
            Contact Concierge
          </Link>
        </div>
      </div>
    </div>
  );
}
