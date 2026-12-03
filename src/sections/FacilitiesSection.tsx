import { useState } from 'react';
import { Check } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../data/site';
import { Section, SectionHeader } from '../components/Section';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function FacilitiesSection() {
  const [activeId, setActiveId] = useState(SITE_CONFIG.facilities[0].id);
  const prefersReduced = useReducedMotion();

  const activeTab =
    SITE_CONFIG.facilities.find((tab) => tab.id === activeId) ?? SITE_CONFIG.facilities[0];

  return (
    <Section id="facilities" tone="graphite">
      <SectionHeader
        eyebrow="The Facility"
        title="Five dedicated training zones under one roof."
        description="Explore our renovated layout at Pushpanjali Heights—designed to separate heavy strength work, high-volume cardio, and guided group classes."
      />

      {/* Interactive segmented tabs */}
      <div
        role="tablist"
        aria-label="Gym facility zones"
        className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 border-b border-white/[0.08]"
      >
        {SITE_CONFIG.facilities.map((tab) => {
          const isSelected = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`facility-panel-${tab.id}`}
              onClick={() => setActiveId(tab.id)}
              className={`px-4 py-2.5 text-sm font-medium rounded-xl whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-[#C8A45C] ${
                isSelected
                  ? 'bg-[#C8A45C] text-[#0B0B0D] font-semibold'
                  : 'bg-white/[0.04] text-[#9A9A9F] hover:text-[#F5F1EA] hover:bg-white/[0.08]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab.id}
          id={`facility-panel-${activeTab.id}`}
          role="tabpanel"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Visual panel */}
          <div className="lg:col-span-7 overflow-hidden rounded-2xl hairline-border bg-[#0B0B0D] min-h-[280px] sm:min-h-[360px] flex flex-col">
            <div className="relative flex-1 min-h-[260px] sm:min-h-[340px]">
              <ImageWithFallback
                src={activeTab.image}
                alt={activeTab.imageAlt}
                fallbackTitle={activeTab.headline}
                fallbackNote={activeTab.placeholderNote}
                className="h-full w-full object-cover lg:absolute lg:inset-0"
              />
            </div>
            <div className="px-5 py-3.5 border-t border-white/[0.08] bg-[#16171A] text-xs text-[#9A9A9F]">
              {activeTab.caption}
            </div>
          </div>

          {/* Spec copy */}
          <div className="lg:col-span-5 rounded-2xl bg-[#16171A] hairline-border p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#C8A45C] uppercase">
                {activeTab.label}
              </p>
              <h3 className="mt-2 font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#F5F1EA]">
                {activeTab.headline}
              </h3>
              <p className="mt-4 text-sm sm:text-[15px] text-[#9A9A9F] leading-relaxed">
                {activeTab.description}
              </p>

              <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-6">
                {activeTab.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#F5F1EA]">
                    <Check
                      className="h-4 w-4 text-[#C8A45C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-8 text-xs text-[#9A9A9F]">
              Included in floor walkthrough during your free trial visit.
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </Section>
  );
}
