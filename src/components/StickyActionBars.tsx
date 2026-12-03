import { MessageCircle, Phone, CalendarCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { trackEvent } from '../lib/analytics';
import { buildTrialWhatsAppMessage, buildWhatsAppUrl } from '../lib/whatsapp';

interface StickyActionBarsProps {
  onBookTrial: () => void;
}

export function StickyActionBars({ onBookTrial }: StickyActionBarsProps) {
  const waHref = buildWhatsAppUrl(
    buildTrialWhatsAppMessage({
      message: 'Hi! I would like to ask about Fitless 2 Fitness memberships & free trial.',
    })
  );

  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('whatsapp_click', { location: 'floating_desktop' })}
        aria-label="Chat on WhatsApp with Fitless 2 Fitness Dayalbagh"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-2xl bg-[#16171A]/95 backdrop-blur-md border border-[#C8A45C]/40 px-4 py-3 text-sm font-semibold text-[#F5F1EA] shadow-xl hover:border-[#C8A45C] hover:bg-[#1E2025] transition-colors focus-visible:outline-2 focus-visible:outline-[#C8A45C]"
      >
        <MessageCircle className="h-4 w-4 text-[#C8A45C]" aria-hidden="true" />
        <span>WhatsApp Us</span>
      </a>

      {/* Mobile Compact Sticky Bottom CTA Bar (48px tall to respect <=15% sticky cap) */}
      <div
        role="region"
        aria-label="Quick Contact Actions"
        className="md:hidden fixed inset-x-0 bottom-0 z-40 h-12 bg-[#0B0B0D]/95 backdrop-blur-lg border-t border-white/[0.1] grid grid-cols-3 divide-x divide-white/[0.08]"
      >
        <a
          href={SITE_CONFIG.contact.phoneHref}
          onClick={() => trackEvent('call_click', { location: 'mobile_bottom_bar' })}
          className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#F5F1EA] active:bg-white/[0.06] whitespace-nowrap"
        >
          <Phone className="h-3.5 w-3.5 text-[#C8A45C]" aria-hidden="true" />
          <span>Call</span>
        </a>

        <button
          type="button"
          onClick={() => {
            trackEvent('cta_book_trial_click', { location: 'mobile_bottom_bar' });
            onBookTrial();
          }}
          className="flex items-center justify-center gap-1.5 bg-[#C8A45C] text-[#0B0B0D] text-xs font-bold active:bg-[#DDBB78] cursor-pointer whitespace-nowrap"
        >
          <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Free Trial</span>
        </button>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { location: 'mobile_bottom_bar' })}
          className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#F5F1EA] active:bg-white/[0.06] whitespace-nowrap"
        >
          <MessageCircle className="h-3.5 w-3.5 text-[#C8A45C]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
