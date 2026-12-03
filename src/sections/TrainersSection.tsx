import { UserCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import type { BookingPrefill } from '../types/site';
import { trackEvent } from '../lib/analytics';
import { Section, SectionHeader } from '../components/Section';
import { Button } from '../components/Button';

interface TrainersSectionProps {
  onBookTrainer: (prefill: BookingPrefill) => void;
}

export function TrainersSection({ onBookTrainer }: TrainersSectionProps) {
  return (
    <Section id="trainers" tone="obsidian">
      <SectionHeader
        eyebrow="Coaching Team"
        title="Friendly, knowledgeable trainers who coach every rep."
        description="Members consistently highlight how approachable and supportive the Fitless 2 Fitness floor team is—especially for beginners and women starting strength training."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SITE_CONFIG.trainers.map((trainer) => (
          <article
            key={trainer.id}
            className="rounded-2xl bg-[#16171A] hairline-border overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 hover:border-white/[0.16]"
          >
            <div>
              {/* Architectural placeholder portrait card */}
              <div className="relative aspect-[4/3] bg-gradient-to-br from-[#1C1D22] via-[#141518] to-[#0B0B0D] border-b border-white/[0.08] flex flex-col items-center justify-center p-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#C8A45C]/35 bg-[#C8A45C]/10 font-[var(--font-display)] text-xl font-bold text-[#C8A45C]">
                  {trainer.initials}
                </div>
                <p className="mt-3 text-[11px] text-[#9A9A9F]">
                  [Placeholder Photo — Add Trainer Portrait]
                </p>
              </div>

              <div className="p-6">
                <p className="text-xs font-medium text-[#C8A45C]">{trainer.experience}</p>
                <h3 className="mt-1 font-[var(--font-display)] text-lg font-bold text-[#F5F1EA] leading-snug">
                  {trainer.name}
                </h3>
                <p className="mt-1 text-xs text-[#9A9A9F]">{trainer.role}</p>

                <p className="mt-4 text-sm text-[#9A9A9F] leading-relaxed">{trainer.bio}</p>

                <p className="mt-4 pt-4 border-t border-white/[0.08] text-xs text-[#F5F1EA]/85 leading-relaxed">
                  {trainer.specialties.join(' · ')}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6">
              <Button
                variant="secondary"
                size="sm"
                className="w-full"
                onClick={() => {
                  trackEvent('cta_book_trial_click', {
                    location: 'trainer_card',
                    trainer: trainer.name,
                  });
                  onBookTrainer({
                    goal: 'Personal Training Inquiry',
                    message: `Interested in a training session with ${trainer.name} (${trainer.role}).`,
                    source: 'trainer_card',
                  });
                }}
              >
                <UserCheck className="h-3.5 w-3.5 text-[#C8A45C]" aria-hidden="true" />
                <span>Book a session</span>
              </Button>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
