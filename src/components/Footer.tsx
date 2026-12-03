import { Instagram, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { trackEvent } from '../lib/analytics';
import { buildTrialWhatsAppMessage, buildWhatsAppUrl } from '../lib/whatsapp';

interface FooterProps {
  onOpenTimetable?: () => void;
}

export function Footer({ onOpenTimetable }: FooterProps) {
  const year = new Date().getFullYear();
  const waHref = buildWhatsAppUrl(
    buildTrialWhatsAppMessage({
      message: 'Hi Fitless 2 Fitness team, I have a question about memberships.',
    })
  );

  return (
    <footer className="bg-[#0B0B0D] border-t border-white/[0.08] text-[#9A9A9F] pb-16 md:pb-0">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-3">
            <p className="font-[var(--font-display)] text-xl font-extrabold text-[#F5F1EA]">
              {SITE_CONFIG.brand.fullName}
            </p>
            <p className="text-sm text-[#9A9A9F] leading-relaxed max-w-sm">
              {SITE_CONFIG.brand.tagline} Recently renovated fitness floor in Dayalbagh, Agra with weight training, cardio, Zumba, yoga &amp; core batches.
            </p>
            <p className="text-xs text-[#9A9A9F]/80 leading-relaxed pt-1">
              {SITE_CONFIG.contact.fullAddress}
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F5F1EA]">
              Quick Links
            </p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              <li>
                <a href="#why-f2f" className="hover:text-[#F5F1EA] transition-colors">
                  Why Fitless 2 Fitness
                </a>
              </li>
              <li>
                <a href="#facilities" className="hover:text-[#F5F1EA] transition-colors">
                  Facilities
                </a>
              </li>
              <li>
                <a href="#classes" className="hover:text-[#F5F1EA] transition-colors">
                  Classes
                </a>
              </li>
              <li>
                {onOpenTimetable ? (
                  <button
                    type="button"
                    onClick={onOpenTimetable}
                    className="hover:text-[#F5F1EA] transition-colors cursor-pointer text-left"
                  >
                    Timetable
                  </button>
                ) : (
                  <a href="#classes" className="hover:text-[#F5F1EA] transition-colors">
                    Timetable
                  </a>
                )}
              </li>
              <li>
                <a href="#plans" className="hover:text-[#F5F1EA] transition-colors">
                  Memberships
                </a>
              </li>
              <li>
                <a href="#ai-coach" className="hover:text-[#F5F1EA] transition-colors">
                  AI Planner
                </a>
              </li>
              <li>
                <a href="#tools" className="hover:text-[#F5F1EA] transition-colors">
                  Calculators
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#F5F1EA] transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F5F1EA]">
              Connect
            </p>
            <div className="space-y-2 text-sm">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                onClick={() => trackEvent('call_click', { location: 'footer' })}
                className="flex items-center gap-2 hover:text-[#F5F1EA] transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#C8A45C]" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
              <p className="text-xs text-[#9A9A9F]">{SITE_CONFIG.hours.summary}</p>
            </div>

            <div className="pt-2 flex items-center gap-2.5">
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fitless 2 Fitness Instagram (Placeholder link)"
                title="Instagram (Placeholder link — update in site.ts)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#16171A] hairline-border text-[#F5F1EA] hover:border-[#C8A45C]/50 hover:text-[#C8A45C] transition-colors"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'footer' })}
                aria-label="Chat with Fitless 2 Fitness on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#16171A] hairline-border text-[#F5F1EA] hover:border-[#C8A45C]/50 hover:text-[#C8A45C] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9A9A9F]">
          <p>
            © {year} {SITE_CONFIG.brand.fullName}. All rights reserved.
          </p>
          <p>Dayalbagh · Khandari · Agra, Uttar Pradesh</p>
        </div>
      </div>
    </footer>
  );
}
