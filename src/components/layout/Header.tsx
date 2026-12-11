import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useStore } from '../../context/StoreContext';
import { collections } from '../../data/collections';
import { siteConfig } from '../../config/siteConfig';
import { VastramLogo } from '../common/VastramLogo';
import { AnnouncementBar } from './AnnouncementBar';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop All', to: '/shop' },
  { label: 'Collections', to: '/collections', hasMegaMenu: true },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Craftsmanship', to: '/craftsmanship' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const [hoveredColSlug, setHoveredColSlug] = useState(collections[0].slug);
  const { cartCount, wishlistCount, openBag, openSearch } = useStore();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMegaOpen(false);
  }, [pathname]);

  const activePreviewCollection =
    collections.find((c) => c.slug === hoveredColSlug) ?? collections[0];

  const transparentHeroHeader =
    isHome && !isScrolled && !isMobileMenuOpen && !isMegaOpen;

  return (
    <>
      <div className="sticky top-0 z-40">
        <AnnouncementBar />
        <header
          onMouseLeave={() => setIsMegaOpen(false)}
          className={`relative transition-all duration-400 ${
            transparentHeroHeader
              ? 'bg-[#291817]/92 text-[#F5EFE5] border-b border-[#C5A36B]/25'
              : 'bg-[#F5EFE5]/96 backdrop-blur-md text-[#291817] border-b border-[#291817]/14 shadow-[0_4px_24px_rgba(41,24,23,0.06)]'
          }`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex h-20 items-center justify-between gap-4">
              {/* Left: Mobile Trigger + Brand Emblem & Wordmark */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(true)}
                  aria-label="Open navigation menu"
                  className="lg:hidden p-1.5 -ml-1.5 cursor-pointer"
                >
                  <Menu className="h-5 w-5" strokeWidth={1.5} />
                </button>

                <Link
                  to="/"
                  aria-label="VASTRAM Home"
                  className="focus:outline-none"
                >
                  <VastramLogo
                    variant="full"
                    tone={transparentHeroHeader ? 'light' : 'dark'}
                    size="sm"
                    showTagline
                  />
                </Link>
              </div>

              {/* Center Desktop Navigation */}
              <nav
                aria-label="Primary Navigation"
                className="hidden lg:flex items-center gap-7"
              >
                {navLinks.map((item) => {
                  if (item.hasMegaMenu) {
                    return (
                      <div
                        key={item.to}
                        onMouseEnter={() => setIsMegaOpen(true)}
                        className="relative"
                      >
                        <div className="flex items-center gap-1">
                          <NavLink
                            to={item.to}
                            className={({ isActive }) =>
                              `py-1.5 text-[11px] uppercase tracking-[0.2em] transition-colors ${
                                transparentHeroHeader
                                  ? isActive || isMegaOpen
                                    ? 'text-[#C5A36B]'
                                    : 'text-[#F5EFE5]/90 hover:text-[#C5A36B]'
                                  : isActive || isMegaOpen
                                  ? 'text-[#291817] font-semibold'
                                  : 'text-[#291817]/80 hover:text-[#C5A36B]'
                              }`
                            }
                          >
                            {item.label}
                          </NavLink>
                          <button
                            type="button"
                            onClick={() => setIsMegaOpen((v) => !v)}
                            aria-expanded={isMegaOpen}
                            aria-label="Toggle Collections Menu"
                            className="p-0.5 cursor-pointer opacity-75 hover:opacity-100"
                          >
                            <ChevronDown
                              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                isMegaOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onMouseEnter={() => setIsMegaOpen(false)}
                      className={({ isActive }) =>
                        `relative py-1.5 text-[11px] uppercase tracking-[0.2em] transition-colors ${
                          transparentHeroHeader
                            ? isActive
                              ? 'text-[#C5A36B]'
                              : 'text-[#F5EFE5]/90 hover:text-[#C5A36B]'
                            : isActive
                            ? 'text-[#291817] font-semibold'
                            : 'text-[#291817]/80 hover:text-[#C5A36B]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{item.label}</span>
                          <span
                            className={`absolute bottom-0 left-0 h-[1px] bg-[#C5A36B] transition-all duration-300 ${
                              isActive ? 'w-full' : 'w-0'
                            }`}
                          />
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </nav>

              {/* Right Utility Icons */}
              <div className="flex items-center gap-1.5 sm:gap-3">
                <button
                  type="button"
                  onClick={openSearch}
                  aria-label="Search VASTRAM sarees"
                  className="flex items-center gap-1.5 p-2 transition-opacity hover:opacity-75 cursor-pointer"
                >
                  <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  <span className="hidden xl:inline text-[10.5px] uppercase tracking-[0.2em]">
                    Search
                  </span>
                </button>

                <Link
                  to="/wishlist"
                  aria-label={`Wishlist (${wishlistCount} saved)`}
                  className="relative flex items-center p-2 transition-opacity hover:opacity-75"
                >
                  <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  {wishlistCount > 0 && (
                    <span
                      className={`absolute top-1 right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-medium ${
                        transparentHeroHeader
                          ? 'bg-[#C5A36B] text-[#291817]'
                          : 'bg-[#291817] text-[#F5EFE5]'
                      }`}
                    >
                      {wishlistCount}
                    </span>
                  )}
                </Link>

                <button
                  type="button"
                  onClick={openBag}
                  aria-label={`Shopping bag (${cartCount} items)`}
                  className="relative flex items-center p-2 transition-opacity hover:opacity-75 cursor-pointer"
                >
                  <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  {cartCount > 0 && (
                    <span
                      className={`absolute top-1 right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-medium ${
                        transparentHeroHeader
                          ? 'bg-[#C5A36B] text-[#291817]'
                          : 'bg-[#291817] text-[#F5EFE5]'
                      }`}
                    >
                      {cartCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Desktop Collections Mega-Menu */}
          <AnimatePresence>
            {isMegaOpen && (
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: -6 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                }
                transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                className="hidden lg:block absolute left-0 right-0 top-full bg-[#F5EFE5] text-[#291817] border-b border-[#291817]/15 shadow-2xl"
              >
                <div className="mx-auto max-w-7xl px-8 py-8 grid grid-cols-12 gap-8 items-center">
                  <div className="col-span-8">
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#291817]/12">
                      <p className="text-[10.5px] uppercase tracking-[0.26em] text-[#C5A36B] font-medium">
                        Eight Regional Textile Lineages
                      </p>
                      <Link
                        to="/collections"
                        onClick={() => setIsMegaOpen(false)}
                        className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#291817] hover:text-[#C5A36B]"
                      >
                        <span>View All Collections</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                      {collections.map((col) => (
                        <Link
                          key={col.slug}
                          to={`/collections/${col.slug}`}
                          onMouseEnter={() => setHoveredColSlug(col.slug)}
                          onClick={() => setIsMegaOpen(false)}
                          className={`group flex items-baseline justify-between px-3 py-2.5 border transition-colors ${
                            hoveredColSlug === col.slug
                              ? 'bg-[#EAE1D3] border-[#C5A36B]/50'
                              : 'border-transparent hover:bg-[#EAE1D3]/60'
                          }`}
                        >
                          <div>
                            <span className="font-serif text-lg text-[#291817] group-hover:underline decoration-[#C5A36B] underline-offset-4">
                              {col.name}
                            </span>
                            <span className="block text-[11px] text-[#9C8677]">
                              {col.heritageRegion}
                            </span>
                          </div>
                          <span className="text-[10px] tracking-[0.2em] text-[#C5A36B]">
                            {col.indexCode}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Live Thumbnail Preview Panel */}
                  <div className="col-span-4 border-l border-[#291817]/12 pl-8">
                    <Link
                      to={`/collections/${activePreviewCollection.slug}`}
                      onClick={() => setIsMegaOpen(false)}
                      className="group block"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-[#EAE1D3]">
                        <img
                          src={activePreviewCollection.heroImage}
                          alt={activePreviewCollection.heroAlt}
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-3 text-[10px] uppercase tracking-[0.22em] text-[#C5A36B]">
                        {activePreviewCollection.tagline}
                      </p>
                      <p className="mt-1 font-serif text-xl text-[#291817]">
                        {activePreviewCollection.name}
                      </p>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#291817]/60 backdrop-blur-[2px]"
            />
            <motion.nav
              initial={prefersReducedMotion ? { x: 0 } : { x: '-100%' }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? { x: 0 } : { x: '-100%' }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 flex h-full w-80 max-w-[88vw] flex-col justify-between overflow-y-auto bg-[#F5EFE5] text-[#291817] p-6 border-r border-[#291817]/15"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#291817]/14">
                  <VastramLogo variant="full" tone="dark" size="sm" showTagline />
                  <button
                    type="button"
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-1.5 text-[#291817] cursor-pointer"
                  >
                    <X className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                </div>

                <ul className="mt-5 space-y-1">
                  {navLinks.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        className={({ isActive }) =>
                          `block py-2.5 px-2 font-serif text-2xl transition-colors ${
                            isActive
                              ? 'text-[#291817] border-l-2 border-[#C5A36B] pl-3.5'
                              : 'text-[#291817]/80 hover:text-[#291817]'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-[#291817]/12">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#9C8677] mb-3">
                    Saree Collections
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {collections.map((c) => (
                      <Link
                        key={c.slug}
                        to={`/collections/${c.slug}`}
                        className="text-xs py-1.5 text-[#291817]/85 hover:text-[#C5A36B] truncate"
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#291817]/14 space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to="/wishlist"
                    className="flex items-center justify-center gap-2 border border-[#291817]/30 py-2.5 text-xs uppercase tracking-[0.16em]"
                  >
                    <Heart className="h-3.5 w-3.5" />
                    <span>Wishlist ({wishlistCount})</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      openBag();
                    }}
                    className="flex items-center justify-center gap-2 bg-[#291817] text-[#F5EFE5] py-2.5 text-xs uppercase tracking-[0.16em] cursor-pointer"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>Bag ({cartCount})</span>
                  </button>
                </div>
                <p className="text-[11px] text-[#9C8677]">
                  {siteConfig.contact.email}
                </p>
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
