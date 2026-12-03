import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../data/site';
import { Section, SectionHeader } from '../components/Section';

export function WhySection() {
  const prefersReduced = useReducedMotion();

  return (
    <Section id="why-f2f" tone="obsidian">
      <SectionHeader
        eyebrow="Why Fitless 2 Fitness"
        title="Built for room to lift, clean floors, and real guidance."
        description="Every part of our recent renovation focused on what members in Agra actually ask for: generous floor space, reliable machines, spotless hygiene, and trainers who support every level."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SITE_CONFIG.whyFeatures.map((feature, index) => {
          const isWide = index === 0;
          const cardContent = (
            <div className="h-full rounded-2xl bg-[#16171A] hairline-border p-7 transition-transform duration-200 hover:-translate-y-1 hover:border-white/[0.16] flex flex-col justify-between">
              <div>
                <p className="font-[var(--font-mono)] text-xs font-medium text-[#C8A45C] tabular-nums mb-4">
                  {feature.number}.
                </p>
                <h3 className="font-[var(--font-display)] text-xl font-semibold text-[#F5F1EA] leading-snug">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] text-[#9A9A9F] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          );

          if (prefersReduced) {
            return (
              <div key={feature.number} className={isWide ? 'lg:col-span-2' : ''}>
                {cardContent}
              </div>
            );
          }

          return (
            <motion.div
              key={feature.number}
              className={isWide ? 'lg:col-span-2' : ''}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {cardContent}
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
