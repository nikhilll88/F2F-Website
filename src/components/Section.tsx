import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface SectionProps {
  id?: string;
  tone?: 'obsidian' | 'graphite' | 'ivory';
  className?: string;
  children: React.ReactNode;
}

const toneClasses: Record<NonNullable<SectionProps['tone']>, string> = {
  obsidian: 'bg-[#0B0B0D] text-[#F5F1EA]',
  graphite: 'bg-[#111215] text-[#F5F1EA]',
  ivory: 'bg-[#F5F1EA] text-[#0B0B0D]',
};

export function Section({ id, tone = 'obsidian', className = '', children }: SectionProps) {
  return (
    <section
      id={id}
      className={`relative py-20 sm:py-24 lg:py-28 ${toneClasses[tone]} ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  lightSurface?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  lightSurface = false,
}: SectionHeaderProps) {
  const prefersReduced = useReducedMotion();

  const content = (
    <div
      className={`max-w-2xl ${
        align === 'center' ? 'mx-auto text-center' : ''
      } mb-12 sm:mb-14`}
    >
      <p className="text-xs font-medium tracking-[0.18em] text-[#C8A45C] mb-3 uppercase">
        {eyebrow}
      </p>
      <h2
        className={`font-[var(--font-display)] text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-[1.12] [text-wrap:balance] ${
          lightSurface ? 'text-[#0B0B0D]' : 'text-[#F5F1EA]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-relaxed ${
            lightSurface ? 'text-[#47474D]' : 'text-[#9A9A9F]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );

  if (prefersReduced) {
    return content;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {content}
    </motion.div>
  );
}
