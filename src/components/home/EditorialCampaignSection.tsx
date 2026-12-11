import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../common/Reveal';

export function EditorialCampaignSection() {
  return (
    <section className="relative min-h-[70vh] flex items-center bg-[#291817] text-[#F5EFE5] overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/images/campaign-editorial.jpg"
          alt="Full-width luxury Indian handwoven brocade and antique gold silk saree campaign texture"
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-[#291817]/70"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-8 py-20 text-center">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C5A36B] font-medium mb-4">
            Editorial Campaign &middot; The Silk Edit
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[4rem] leading-[1.06] text-[#F5EFE5]">
            TRADITION, WOVEN TO LAST.
          </h2>
          <p className="mt-5 text-sm sm:text-base text-[#EAE1D3]/90 max-w-xl mx-auto leading-relaxed">
            Six yards of patience, architectural symmetry, and timeless lustre—draped
            for celebrations that become family memory.
          </p>
          <div className="mt-9">
            <Link
              to="/collections"
              className="inline-flex items-center gap-2.5 border border-[#C5A36B] bg-[#291817]/60 px-8 py-4 text-xs uppercase tracking-[0.22em] text-[#F5EFE5] hover:bg-[#C5A36B] hover:text-[#291817] transition-colors"
            >
              <span>Explore All Eight Collections</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
