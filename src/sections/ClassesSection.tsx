import { ArrowUpRight, Calendar } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import type { ClassCategory } from '../types/site';
import { Section } from '../components/Section';
import { Button } from '../components/Button';

interface ClassesSectionProps {
  onOpenTimetable: (category?: ClassCategory) => void;
}

export function ClassesSection({ onOpenTimetable }: ClassesSectionProps) {
  return (
    <Section id="classes" tone="obsidian">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.18em] text-[#C8A45C] mb-3 uppercase">
            Group &amp; Guided Classes
          </p>
          <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-[1.12] [text-wrap:balance] text-[#F5F1EA]">
            Five formats designed for stamina, rhythm, and strength.
          </h2>
          <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#9A9A9F]">
            From high-energy Zumba and restorative Yoga to coached Core, Strength, and Cardio sessions—welcoming for first-timers, ladies, and regular lifters.
          </p>
        </div>

        <div className="shrink-0">
          <Button
            variant="secondary"
            size="md"
            onClick={() => onOpenTimetable()}
            className="w-full sm:w-auto whitespace-normal sm:whitespace-nowrap text-center leading-snug"
          >
            <Calendar className="h-4 w-4 text-[#C8A45C] shrink-0" aria-hidden="true" />
            <span>View Zumba, Yoga, Core, Cardio &amp; Strength Schedules</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SITE_CONFIG.classes.map((cls, idx) => (
          <article
            key={cls.id}
            className={`rounded-2xl bg-[#16171A] hairline-border p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 hover:border-white/[0.16] ${
              idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''
            }`}
          >
            <div>
              {/* Clean unboxed metadata line */}
              <div className="flex items-center gap-2 text-xs text-[#9A9A9F] mb-3">
                <span className="text-[#C8A45C] font-medium">{cls.duration}</span>
                <span aria-hidden="true">·</span>
                <span>{cls.level}</span>
              </div>

              <h3 className="font-[var(--font-display)] text-2xl font-bold text-[#F5F1EA]">
                {cls.name}
              </h3>
              <p className="text-xs font-medium text-[#C8A45C]/90 mt-1">
                {cls.subtitle}
              </p>

              <p className="mt-4 text-sm text-[#9A9A9F] leading-relaxed">
                {cls.description}
              </p>

              <ul className="mt-5 pt-5 border-t border-white/[0.08] space-y-2">
                {cls.benefits.map((benefit) => (
                  <li key={benefit} className="text-xs sm:text-sm text-[#F5F1EA]/90">
                    <span className="text-[#C8A45C] mr-2" aria-hidden="true">
                      —
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4">
              <button
                type="button"
                onClick={() => onOpenTimetable(cls.name)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8A45C] hover:text-[#DDBB78] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8A45C]"
              >
                <span>View {cls.name} schedule</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
