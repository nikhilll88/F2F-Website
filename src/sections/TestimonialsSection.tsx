import { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Quote, Star } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../data/site';
import { Section, SectionHeader } from '../components/Section';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const reviews = SITE_CONFIG.testimonials;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const current = reviews[activeIndex];

  return (
    <Section id="testimonials" tone="graphite">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <SectionHeader
          eyebrow="Verified Member Reviews"
          title="Why Dayalbagh trains at Fitless 2 Fitness."
          description="Real feedback from members across Dayalbagh and Agra—highlighting floor space, modern machines, cleanliness, classes, and supportive coaching."
        />

        <div className="flex items-center gap-2 shrink-0 pb-2 md:pb-12">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous review"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#16171A] hairline-border text-[#F5F1EA] hover:border-[#C8A45C]/50 hover:text-[#C8A45C] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8A45C]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next review"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#16171A] hairline-border text-[#F5F1EA] hover:border-[#C8A45C]/50 hover:text-[#C8A45C] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8A45C]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Category filter / jump chips */}
      <div
        className="mb-5 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter reviews by category"
      >
        {reviews.map((rev, idx) => (
          <button
            key={rev.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`px-3.5 py-2 text-xs font-medium rounded-xl transition-colors cursor-pointer min-h-[38px] focus-visible:outline-2 focus-visible:outline-[#C8A45C] ${
              idx === activeIndex
                ? 'bg-[#C8A45C] text-[#0B0B0D] font-semibold'
                : 'bg-[#16171A] text-[#9A9A9F] border border-white/[0.08] hover:text-[#F5F1EA]'
            }`}
          >
            {rev.category}
          </button>
        ))}
      </div>

      {/* Review Card */}
      <div className="rounded-2xl bg-[#16171A] hairline-border p-7 sm:p-10 lg:p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center rounded-lg bg-[#C8A45C]/12 border border-[#C8A45C]/30 px-3 py-1 text-xs font-medium text-[#C8A45C]">
                  {current.category}
                </span>
                <div
                  className="flex items-center gap-0.5"
                  aria-label={`${current.rating} out of 5 stars`}
                >
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[#C8A45C] text-[#C8A45C]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
              <Quote className="h-6 w-6 text-[#C8A45C]/40" aria-hidden="true" />
            </div>

            <blockquote className="font-[var(--font-display)] text-xl sm:text-2xl lg:text-[1.7rem] font-semibold text-[#F5F1EA] leading-snug max-w-4xl">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <p className="text-sm font-semibold text-[#F5F1EA]">{current.memberName}</p>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <p className="text-xs text-[#9A9A9F]">{current.sourceLabel}</p>
              </div>
              <p className="font-[var(--font-mono)] text-xs text-[#9A9A9F] tabular-nums">
                0{activeIndex + 1} / 0{reviews.length}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Read all reviews on Google link */}
      <div className="mt-6 flex justify-end">
        <a
          href={SITE_CONFIG.contact.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8A45C] hover:text-[#DDBB78] transition-colors focus-visible:outline-2 focus-visible:outline-[#C8A45C]"
        >
          <span>Read all reviews on Google</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </Section>
  );
}
