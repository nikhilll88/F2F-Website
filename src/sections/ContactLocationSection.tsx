import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { useLiveHours } from '../hooks/useLiveHours';
import { trackEvent } from '../lib/analytics';
import { BookingForm } from '../components/BookingForm';
import { Section, SectionHeader } from '../components/Section';

export function ContactLocationSection() {
  const liveStatus = useLiveHours();

  return (
    <Section id="location" tone="obsidian">
      <div id="book-trial" className="scroll-mt-24">
        <SectionHeader
          eyebrow="Visit & Book"
          title="Walk in at Pushpanjali Heights, Dayalbagh."
          description="Book your complimentary trial session below or drop by during open hours. Conveniently located on 100 Feet Road, opposite Jatin Resort—easily reachable from Dayalbagh and Khandari."
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Lead Capture Form Card */}
        <div className="lg:col-span-6 rounded-2xl bg-[#16171A] hairline-border p-6 sm:p-8">
          <h3 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-[#F5F1EA] mb-2">
            Reserve a Free Trial Pass
          </h3>
          <p className="text-sm text-[#9A9A9F] mb-6">
            Submit your preferred time slot—our team will confirm right away on WhatsApp.
          </p>

          <BookingForm />
        </div>

        {/* Location, Map, Hours & Click-to-Call */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          {/* Map */}
          <div className="overflow-hidden rounded-2xl hairline-border bg-[#16171A] flex-1 min-h-[260px]">
            <iframe
              title="Fitless 2 Fitness Dayalbagh Location Map"
              src={SITE_CONFIG.contact.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[260px] w-full border-0 grayscale contrast-110 opacity-90"
            />
          </div>

          {/* Address + Hours + Direct Actions */}
          <div className="rounded-2xl bg-[#16171A] hairline-border p-6 sm:p-7 space-y-5">
            <div className="flex items-start gap-3.5">
              <MapPin className="h-5 w-5 text-[#C8A45C] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-[var(--font-display)] text-base font-semibold text-[#F5F1EA]">
                  {SITE_CONFIG.brand.fullName}
                </h3>
                <p className="mt-1 text-sm text-[#9A9A9F] leading-relaxed">
                  {SITE_CONFIG.contact.fullAddress}
                </p>
              </div>
            </div>

            {/* Hours Table */}
            <div className="pt-4 border-t border-white/[0.08]">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#C8A45C] uppercase tracking-wider">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Opening Hours</span>
                </span>
                <span className="text-xs text-[#F5F1EA]/90">{liveStatus.label}</span>
              </div>

              <div className="space-y-2 text-sm">
                {SITE_CONFIG.hours.scheduleTable.map((row) => (
                  <div
                    key={row.days}
                    className="flex items-center justify-between py-1.5 border-b border-white/[0.05] last:border-0"
                  >
                    <span className="text-[#9A9A9F]">{row.days}</span>
                    <span
                      className={`font-[var(--font-mono)] tabular-nums font-medium ${
                        row.isOpen ? 'text-[#F5F1EA]' : 'text-[#9A9A9F]'
                      }`}
                    >
                      {row.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={SITE_CONFIG.contact.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('directions_click', { location: 'location_card' })}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C8A45C] text-[#0B0B0D] hover:bg-[#DDBB78] font-semibold px-4 py-3 text-sm min-h-[44px] transition-colors whitespace-nowrap"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <a
                href={SITE_CONFIG.contact.phoneHref}
                onClick={() => trackEvent('call_click', { location: 'location_card' })}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/[0.05] border border-white/12 text-[#F5F1EA] hover:bg-white/[0.1] font-medium px-4 py-3 text-sm min-h-[44px] tabular-nums transition-colors whitespace-nowrap"
              >
                <Phone className="h-4 w-4 text-[#C8A45C]" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
