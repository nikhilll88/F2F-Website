import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../data/site';
import { trackEvent } from '../lib/analytics';
import { Button } from './Button';

interface NavbarProps {
  onBookTrial: () => void;
}

const NAV_LINKS = [
  { label: 'Facilities', href: '#facilities' },
  { label: 'Classes', href: '#classes' },
  { label: 'Plans', href: '#plans' },
  { label: 'AI Coach', href: '#ai-coach' },
  { label: 'Location', href: '#location' },
];

export function Navbar({ onBookTrial }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-14 sm:h-16 glass-nav">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-8">
          {/* Zone 1: Brand wordmark with small Dayalbagh, Agra sub-label */}
          <a
            href="#top"
            className="flex flex-col justify-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A45C]"
          >
            <span className="font-[var(--font-display)] text-base sm:text-lg font-extrabold tracking-tight text-[#F5F1EA] leading-none whitespace-nowrap">
              {SITE_CONFIG.brand.fullName}
            </span>
            <span className="mt-1 text-[10px] sm:text-[11px] font-medium tracking-wide text-[#9A9A9F] leading-none whitespace-nowrap">
              {SITE_CONFIG.brand.locationSublabel}
            </span>
          </a>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#9A9A9F]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-[#F5F1EA] transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#C8A45C] after:transition-all hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A45C]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Button
              size="sm"
              magnetic
              onClick={() => {
                trackEvent('cta_book_trial_click', { location: 'navbar' });
                onBookTrial();
              }}
              className="hidden sm:inline-flex"
            >
              Book Free Trial
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-[#F5F1EA] hover:bg-white/[0.06] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8A45C]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-in menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: '100%' }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 md:hidden bg-[#0B0B0D]/95 backdrop-blur-xl flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/[0.08]">
                <div>
                  <span className="block font-[var(--font-display)] text-lg font-extrabold text-[#F5F1EA]">
                    {SITE_CONFIG.brand.fullName}
                  </span>
                  <span className="block text-xs text-[#9A9A9F]">
                    {SITE_CONFIG.brand.locationSublabel}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-[#F5F1EA] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-2" aria-label="Mobile Menu Links">
                {[
                  ...NAV_LINKS,
                  { label: 'Why Us', href: '#why-f2f' },
                  { label: 'Calculators', href: '#tools' },
                  { label: 'Reviews', href: '#testimonials' },
                  { label: 'FAQ', href: '#faq' },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleLinkClick}
                    className="py-3 px-2 text-xl font-[var(--font-display)] font-semibold text-[#F5F1EA] hover:text-[#C8A45C] border-b border-white/[0.06] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 space-y-3">
              <Button
                size="lg"
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  trackEvent('cta_book_trial_click', { location: 'mobile_menu' });
                  onBookTrial();
                }}
              >
                Book Free Trial
              </Button>
              <p className="text-center text-xs text-[#9A9A9F]">
                {SITE_CONFIG.hours.summary}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
