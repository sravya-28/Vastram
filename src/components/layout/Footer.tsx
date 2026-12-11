import { Link } from 'react-router-dom';
import { Instagram, Bookmark, Facebook, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { VastramLogo } from '../common/VastramLogo';

export function Footer() {
  return (
    <footer className="bg-[#291817] text-[#F5EFE5] border-t border-[#C5A36B]/30">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block focus:outline-none">
              <VastramLogo variant="full" tone="light" size="md" showTagline />
            </Link>
            <p className="font-serif italic text-lg text-[#C5A36B]">
              {siteConfig.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#DFD4C2]/80 max-w-sm">
              Dedicated to the enduring heritage of Indian handloom weaving—curating
              Kanjivaram, Banarasi, Paithani, Chanderi, Soft Silk, Organza, Fine
              Cotton, and Designer sarees.
            </p>

            <div className="flex items-center gap-3.5 pt-1">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VASTRAM on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C5A36B]/40 text-[#DFD4C2] hover:border-[#C5A36B] hover:text-[#C5A36B] transition-colors"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={siteConfig.social.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VASTRAM on Pinterest"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C5A36B]/40 text-[#DFD4C2] hover:border-[#C5A36B] hover:text-[#C5A36B] transition-colors"
              >
                <Bookmark className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VASTRAM on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C5A36B]/40 text-[#DFD4C2] hover:border-[#C5A36B] hover:text-[#C5A36B] transition-colors"
              >
                <Facebook className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.26em] text-[#C5A36B] font-sans font-medium">
              Shop
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DFD4C2]/80">
              <li>
                <Link to="/shop" className="hover:text-[#F5EFE5] transition-colors">
                  All Sarees
                </Link>
              </li>
              <li>
                <Link
                  to="/collections/kanjivaram-silk"
                  className="hover:text-[#F5EFE5] transition-colors"
                >
                  Kanjivaram Silk
                </Link>
              </li>
              <li>
                <Link
                  to="/collections/banarasi-sarees"
                  className="hover:text-[#F5EFE5] transition-colors"
                >
                  Banarasi Sarees
                </Link>
              </li>
              <li>
                <Link
                  to="/collections/paithani-sarees"
                  className="hover:text-[#F5EFE5] transition-colors"
                >
                  Paithani Sarees
                </Link>
              </li>
              <li>
                <Link
                  to="/collections/chanderi-sarees"
                  className="hover:text-[#F5EFE5] transition-colors"
                >
                  Chanderi Sarees
                </Link>
              </li>
              <li>
                <Link
                  to="/collections/cotton-sarees"
                  className="hover:text-[#F5EFE5] transition-colors"
                >
                  Cotton Sarees
                </Link>
              </li>
            </ul>
          </div>

          {/* About & Legal Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.26em] text-[#C5A36B] font-sans font-medium">
              House &amp; Governance
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DFD4C2]/80">
              <li>
                <Link
                  to="/our-story"
                  className="hover:text-[#F5EFE5] transition-colors"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  to="/craftsmanship"
                  className="hover:text-[#F5EFE5] transition-colors"
                >
                  Craftsmanship
                </Link>
              </li>
              <li>
                <Link
                  to="/collections"
                  className="hover:text-[#F5EFE5] transition-colors"
                >
                  All Collections
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="hover:text-[#F5EFE5] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="hover:text-[#F5EFE5] transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support & Newsletter Access */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.26em] text-[#C5A36B] font-sans font-medium">
              Customer Support
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DFD4C2]/80">
              <li>
                <Link
                  to="/shipping-returns"
                  className="hover:text-[#F5EFE5] transition-colors"
                >
                  Shipping &amp; Returns
                </Link>
              </li>
              <li>
                <Link
                  to="/faqs"
                  className="hover:text-[#F5EFE5] transition-colors"
                >
                  FAQs &amp; Saree Care
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#F5EFE5] transition-colors"
                >
                  Contact Concierge
                </Link>
              </li>
              <li>
                <Link
                  to="/#vastram-newsletter"
                  className="inline-flex items-center gap-1.5 text-[#C5A36B] hover:text-[#F5EFE5] transition-colors"
                >
                  <span>Newsletter Dispatch</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>

            <div className="pt-3 border-t border-[#C5A36B]/20 text-xs text-[#DFD4C2]/65 space-y-1">
              <p>{siteConfig.contact.email}</p>
              <p>{siteConfig.contact.phone}</p>
              <p>{siteConfig.contact.hours}</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-7 border-t border-[#C5A36B]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DFD4C2]/65">
          <p>
            &copy; {siteConfig.copyrightYear} {siteConfig.brandName}.{' '}
            {siteConfig.tagline}
          </p>
          <p className="text-center sm:text-right">
            {siteConfig.supportingLine} Storefront Preview.
          </p>
        </div>
      </div>
    </footer>
  );
}
