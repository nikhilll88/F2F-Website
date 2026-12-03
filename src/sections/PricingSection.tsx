import { useState } from 'react';
import { Check } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../data/site';
import type { BillingCycle, BookingPrefill } from '../types/site';
import { trackEvent } from '../lib/analytics';
import { Section, SectionHeader } from '../components/Section';
import { Button } from '../components/Button';

interface PricingSectionProps {
  onSelectPlan: (prefill: BookingPrefill) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [cycle, setCycle] = useState<BillingCycle>('quarterly');
  const [includePT, setIncludePT] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleCycleChange = (next: BillingCycle) => {
    setCycle(next);
    trackEvent('plan_cycle_change', { cycle: next });
  };

  return (
    <Section id="plans" tone="ivory">
      <SectionHeader
        eyebrow="Memberships"
        title="Transparent plans tailored to how you train."
        description="Placeholder pricing shown below—update exact rates in src/data/site.ts. Every membership starts with a complimentary floor trial."
        lightSurface
      />

      {/* Billing Cycle Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div
          role="radiogroup"
          aria-label="Membership billing duration"
          className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#0B0B0D]/[0.06] p-1.5 hairline-border-dark"
        >
          {SITE_CONFIG.billingCycles.map((item) => {
            const active = cycle === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => handleCycleChange(item.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[40px] focus-visible:outline-2 focus-visible:outline-[#0B0B0D] ${
                  active
                    ? 'bg-[#0B0B0D] text-[#F5F1EA] font-semibold shadow-sm'
                    : 'text-[#47474D] hover:text-[#0B0B0D]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Personal Training Add-on Toggle */}
        <label className="inline-flex items-center gap-3 cursor-pointer select-none rounded-xl bg-white/70 hairline-border-dark px-4 py-2.5 min-h-[44px]">
          <input
            type="checkbox"
            checked={includePT}
            onChange={(e) => setIncludePT(e.target.checked)}
            className="h-4 w-4 accent-[#0B0B0D] cursor-pointer"
          />
          <span className="text-xs sm:text-sm font-medium text-[#0B0B0D]">
            Include 1-on-1 Personal Training ({SITE_CONFIG.personalTrainingAddon.pricePlaceholder})
          </span>
        </label>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {SITE_CONFIG.plans.map((plan) => {
          const isPopular = Boolean(plan.popular);
          return (
            <article
              key={plan.id}
              className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${
                isPopular
                  ? 'bg-[#0B0B0D] text-[#F5F1EA] shadow-xl ring-1 ring-[#C8A45C]/50'
                  : 'bg-white text-[#0B0B0D] hairline-border-dark'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 min-h-[24px]">
                  <p
                    className={`text-xs font-semibold tracking-wider uppercase ${
                      isPopular ? 'text-[#C8A45C]' : 'text-[#6A6A70]'
                    }`}
                  >
                    {isPopular ? 'Most Popular' : 'Membership'}
                  </p>
                </div>

                <h3 className="mt-2 font-[var(--font-display)] text-2xl font-bold">
                  {plan.name}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isPopular ? 'text-[#9A9A9F]' : 'text-[#525258]'
                  }`}
                >
                  {plan.tagline}
                </p>

                {/* Animated Price Display */}
                <div
                  className={`mt-6 pb-6 border-b ${
                    isPopular ? 'border-white/[0.1]' : 'border-[#0B0B0D]/[0.1]'
                  }`}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${plan.id}-${cycle}`}
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.16 }}
                    >
                      <div className="flex items-baseline gap-2">
                        <span className="font-[var(--font-display)] text-4xl font-extrabold tabular-nums">
                          {plan.prices[cycle]}
                        </span>
                        {includePT && (
                          <span className="text-xs font-medium text-[#C8A45C]">
                            + PT Add-on
                          </span>
                        )}
                      </div>
                      <p
                        className={`mt-1.5 text-xs ${
                          isPopular ? 'text-[#9A9A9F]' : 'text-[#6A6A70]'
                        }`}
                      >
                        {plan.perMonthNote[cycle]}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Feature Checklist */}
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm">
                      <Check
                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                          isPopular ? 'text-[#C8A45C]' : 'text-[#0B0B0D]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className={isPopular ? 'text-[#F5F1EA]/90' : 'text-[#1D1D21]'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                  {includePT && (
                    <li className="flex items-start gap-3 text-sm">
                      <Check
                        className="h-4 w-4 shrink-0 mt-0.5 text-[#C8A45C]"
                        aria-hidden="true"
                      />
                      <span className="font-medium text-[#C8A45C]">
                        Dedicated 1-on-1 Personal Trainer & weekly check-ins
                      </span>
                    </li>
                  )}
                </ul>
              </div>

              <div className="mt-8">
                <Button
                  variant={isPopular ? 'primary' : 'dark'}
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    trackEvent('cta_book_trial_click', {
                      location: 'pricing_plan',
                      plan: plan.name,
                      cycle,
                    });
                    onSelectPlan({
                      goal: includePT ? 'Personal Training Inquiry' : 'General Fitness & Stamina',
                      message: `Interested in ${plan.name} (${cycle} billing${
                        includePT ? ' + Personal Training add-on' : ''
                      }).`,
                      source: 'pricing',
                    });
                  }}
                >
                  Start with Free Trial
                </Button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Personal Training & Joining Offer Row */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl bg-white/80 hairline-border-dark p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#6A6A70]">
            Add-On Coaching
          </p>
          <h3 className="mt-1 font-[var(--font-display)] text-lg font-bold text-[#0B0B0D]">
            {SITE_CONFIG.personalTrainingAddon.title} ·{' '}
            <span className="text-[#9E7B34]">{SITE_CONFIG.personalTrainingAddon.pricePlaceholder}</span>
          </h3>
          <p className="mt-2 text-sm text-[#47474D] leading-relaxed">
            {SITE_CONFIG.personalTrainingAddon.description}
          </p>
        </div>

        <div className="rounded-2xl bg-[#0B0B0D] text-[#F5F1EA] p-6 flex flex-col justify-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C8A45C]">
            Joining Offer
          </p>
          <p className="mt-2 text-sm sm:text-[15px] text-[#F5F1EA]/90 leading-relaxed">
            {SITE_CONFIG.joiningOfferNote}
          </p>
        </div>
      </div>
    </Section>
  );
}
