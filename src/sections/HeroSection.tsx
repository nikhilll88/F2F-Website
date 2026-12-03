import { useRef } from 'react';
import { Clock, MessageCircle, ArrowRight, MapPin } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../data/site';
import { useLiveHours } from '../hooks/useLiveHours';
import { trackEvent } from '../lib/analytics';
import { buildTrialWhatsAppMessage, buildWhatsAppUrl } from '../lib/whatsapp';
import { Button } from '../components/Button';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface HeroSectionProps {
  onBookTrial: () => void;
}

export function HeroSection({ onBookTrial }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const liveStatus = useLiveHours();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const whatsappHref = buildWhatsAppUrl(
    buildTrialWhatsAppMessage({
      message: 'Hi! I visited your website and want to know more about memberships and a free trial.',
    })
  );

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative overflow-hidden bg-[#0B0B0D] text-[#F5F1EA]"
    >
      {/* Full-bleed parallax backdrop */}
      <div className="relative min-h-[78vh] lg:min-h-[84vh] flex items-end pb-14 pt-20 sm:pt-28 sm:pb-20">
        <motion.div
          style={prefersReduced ? undefined : { y: bgY }}
          className="absolute inset-0 -top-10 -bottom-10"
          aria-hidden="true"
        >
          <ImageWithFallback
            src="/src/assets/images/hero_gym_floor_1796291524452.jpg"
            alt="Recently renovated gym floor at Fitless 2 Fitness in Dayalbagh, Agra"
            eager
            className="h-full w-full object-cover object-center opacity-60"
          />
          {/* Measured gradient scrim for WCAG AA contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/75 to-[#0B0B0D]/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/90 via-[#0B0B0D]/55 to-transparent" />
        </motion.div>

        {/* Foreground hero copy */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            {/* Live hours & location line (unboxed clean typography, zero pill clutter) */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm text-[#F5F1EA]/90 mb-5">
              <span className="inline-flex items-center gap-2 font-medium text-[#C8A45C]">
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{liveStatus.label}</span>
              </span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#9A9A9F]">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C8A45C]/80" aria-hidden="true" />
                <span>Dayalbagh, Agra · 100 Feet Road</span>
              </span>
            </div>

            <h1 className="font-[var(--font-display)] text-[clamp(2.25rem,5.2vw,4.15rem)] font-extrabold tracking-tight leading-[1.06] text-[#F5F1EA] [text-wrap:balance]">
              {SITE_CONFIG.brand.tagline}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#D0CEC8] leading-relaxed max-w-xl">
              {SITE_CONFIG.brand.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                size="lg"
                magnetic
                onClick={() => {
                  trackEvent('cta_book_trial_click', { location: 'hero_primary' });
                  onBookTrial();
                }}
              >
                <span>Book Free Trial</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'hero_secondary' })}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/[0.06] border border-white/15 px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-medium text-[#F5F1EA] hover:bg-white/[0.12] hover:border-white/25 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A45C]"
              >
                <MessageCircle className="h-4 w-4 text-[#C8A45C]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width trust strip below hero */}
      <div className="relative z-10 border-y border-white/[0.08] bg-[#111215]/90 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {SITE_CONFIG.trustStrip.map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="font-[var(--font-display)] text-lg sm:text-2xl font-bold text-[#F5F1EA] tabular-nums">
                  {item.value}
                </p>
                <p className="text-xs text-[#9A9A9F]">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
