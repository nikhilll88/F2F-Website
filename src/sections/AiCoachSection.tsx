import React, { useState } from 'react';
import { Sparkles, Lock, AlertCircle, ArrowRight } from 'lucide-react';
import type { BookingPrefill } from '../types/site';
import { trackEvent } from '../lib/analytics';
import {
  generateDeterministicBlueprint,
  type GeneratedBlueprint,
  type PlannerDiet,
  type PlannerGoal,
  type PlannerLevel,
} from '../lib/planner';
import { Section, SectionHeader } from '../components/Section';
import { Button } from '../components/Button';

interface AiCoachSectionProps {
  onBookTrainer: (prefill: BookingPrefill) => void;
}

const VALID_GOALS: PlannerGoal[] = [
  'Fat Loss & Conditioning',
  'Muscle Gain & Strength',
  'General Fitness & Stamina',
  'Core Stability & Mobility',
];

const VALID_LEVELS: PlannerLevel[] = ['Beginner', 'Intermediate', 'Advanced'];
const VALID_DIETS: PlannerDiet[] = ['Vegetarian', 'Eggetarian', 'Non-Vegetarian'];

function mapPlannerGoalToBookingGoal(goal: PlannerGoal): string {
  if (goal === 'Fat Loss & Conditioning') return 'Fat Loss & Conditioning';
  if (goal === 'Muscle Gain & Strength') return 'Muscle Gain & Strength';
  if (goal === 'Core Stability & Mobility') return 'Zumba / Yoga / Core Classes';
  return 'General Fitness & Stamina';
}

export function AiCoachSection({ onBookTrainer }: AiCoachSectionProps) {
  const [goal, setGoal] = useState<PlannerGoal | ''>('Fat Loss & Conditioning');
  const [level, setLevel] = useState<PlannerLevel | ''>('Beginner');
  const [daysPerWeek, setDaysPerWeek] = useState<3 | 4 | 5 | 6>(4);
  const [diet, setDiet] = useState<PlannerDiet | ''>('Vegetarian');

  const [validationError, setValidationError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [blueprint, setBlueprint] = useState<GeneratedBlueprint | null>(null);
  const [coachNote, setCoachNote] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!goal || !VALID_GOALS.includes(goal as PlannerGoal)) {
      setValidationError('Please choose your primary fitness goal before generating.');
      return;
    }
    if (!level || !VALID_LEVELS.includes(level as PlannerLevel)) {
      setValidationError('Please select your current fitness experience level.');
      return;
    }
    if (!diet || !VALID_DIETS.includes(diet as PlannerDiet)) {
      setValidationError('Please select your meal preference (Vegetarian, Eggetarian, or Non-Vegetarian).');
      return;
    }

    setLoading(true);
    setCoachNote(null);

    const validatedInput = {
      goal: goal as PlannerGoal,
      level: level as PlannerLevel,
      daysPerWeek,
      diet: diet as PlannerDiet,
    };

    trackEvent('ai_coach_generate', {
      goal: validatedInput.goal,
      level: validatedInput.level,
      daysPerWeek: validatedInput.daysPerWeek,
      diet: validatedInput.diet,
    });

    // Always build the deterministic blueprint locally so the planner never fails
    const localPlan = generateDeterministicBlueprint(validatedInput);

    // Minimum ~1.2s skeleton shimmer while optionally attempting silent Gemini summary enhancement
    const delayPromise = new Promise<void>((resolve) => window.setTimeout(resolve, 1200));

    const enhancePromise = (async () => {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 2200);
      try {
        const res = await fetch('/api/coach/enhance', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(validatedInput),
          signal: controller.signal,
        });
        if (res.ok) {
          const data = (await res.json()) as { enhanced?: boolean; summaryNote?: string | null };
          if (data?.enhanced && typeof data.summaryNote === 'string' && data.summaryNote.trim()) {
            return data.summaryNote.trim();
          }
        }
      } catch {
        // Silent fallback to local deterministic plan
      } finally {
        window.clearTimeout(timeoutId);
      }
      return null;
    })();

    const [, optionalNote] = await Promise.all([delayPromise, enhancePromise]);

    setBlueprint(localPlan);
    setCoachNote(optionalNote);
    setLoading(false);
  };

  const handleUnlockClick = () => {
    const selectedGoal = (goal || 'Fat Loss & Conditioning') as PlannerGoal;
    const selectedLevel = (level || 'Beginner') as PlannerLevel;

    trackEvent('cta_book_trial_click', {
      location: 'ai_planner_unlock',
      goal: selectedGoal,
      level: selectedLevel,
    });

    onBookTrainer({
      goal: mapPlannerGoalToBookingGoal(selectedGoal),
      level: selectedLevel,
      message: `Request: Full 7-day blueprint (${selectedLevel} · ${daysPerWeek} days/wk · ${diet || 'Vegetarian'} Indian diet).`,
      source: 'ai_planner',
    });
  };

  return (
    <Section id="ai-coach" tone="obsidian">
      <SectionHeader
        eyebrow="Interactive Fitness Planner"
        title="Preview your 7-day sample workout & Indian meal guide."
        description="Select your goal, training days, and diet preference to generate a realistic starter routine built around Fitless 2 Fitness’s gym floor and home-cooked Indian meals."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <form
          onSubmit={handleGenerate}
          noValidate
          className="lg:col-span-5 rounded-2xl bg-[#16171A] hairline-border p-6 sm:p-8 flex flex-col justify-between space-y-5"
        >
          <div className="space-y-4">
            {validationError && (
              <div
                role="alert"
                className="rounded-xl bg-amber-500/10 border border-amber-500/30 px-4 py-3 text-xs sm:text-sm text-[#F5F1EA] flex items-start gap-2.5"
              >
                <AlertCircle className="h-4 w-4 text-[#C8A45C] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{validationError}</span>
              </div>
            )}

            <div>
              <label htmlFor="coach-goal" className="block text-xs font-medium text-[#9A9A9F] mb-2">
                Primary Goal
              </label>
              <select
                id="coach-goal"
                value={goal}
                onChange={(e) => {
                  setGoal(e.target.value as PlannerGoal | '');
                  setValidationError(null);
                }}
                className="w-full rounded-xl bg-[#0B0B0D] border border-white/10 px-4 py-3 text-sm text-[#F5F1EA] focus:outline-2 focus:outline-[#C8A45C]"
              >
                <option value="">Select a goal...</option>
                {VALID_GOALS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="coach-level" className="block text-xs font-medium text-[#9A9A9F] mb-2">
                Experience Level
              </label>
              <select
                id="coach-level"
                value={level}
                onChange={(e) => {
                  setLevel(e.target.value as PlannerLevel | '');
                  setValidationError(null);
                }}
                className="w-full rounded-xl bg-[#0B0B0D] border border-white/10 px-4 py-3 text-sm text-[#F5F1EA] focus:outline-2 focus:outline-[#C8A45C]"
              >
                <option value="">Select level...</option>
                <option value="Beginner">Beginner (0–6 months)</option>
                <option value="Intermediate">Intermediate (6–24 months)</option>
                <option value="Advanced">Advanced (2+ years)</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="coach-days" className="block text-xs font-medium text-[#9A9A9F] mb-2">
                  Days / Week
                </label>
                <select
                  id="coach-days"
                  value={daysPerWeek}
                  onChange={(e) => setDaysPerWeek(Number(e.target.value) as 3 | 4 | 5 | 6)}
                  className="w-full rounded-xl bg-[#0B0B0D] border border-white/10 px-4 py-3 text-sm text-[#F5F1EA] focus:outline-2 focus:outline-[#C8A45C]"
                >
                  <option value={3}>3 Days / wk</option>
                  <option value={4}>4 Days / wk</option>
                  <option value={5}>5 Days / wk</option>
                  <option value={6}>6 Days / wk</option>
                </select>
              </div>

              <div>
                <label htmlFor="coach-diet" className="block text-xs font-medium text-[#9A9A9F] mb-2">
                  Diet Preference
                </label>
                <select
                  id="coach-diet"
                  value={diet}
                  onChange={(e) => {
                    setDiet(e.target.value as PlannerDiet | '');
                    setValidationError(null);
                  }}
                  className="w-full rounded-xl bg-[#0B0B0D] border border-white/10 px-4 py-3 text-sm text-[#F5F1EA] focus:outline-2 focus:outline-[#C8A45C]"
                >
                  <option value="">Select diet...</option>
                  <option value="Vegetarian">Vegetarian</option>
                  <option value="Eggetarian">Eggetarian</option>
                  <option value="Non-Vegetarian">Non-Vegetarian</option>
                </select>
              </div>
            </div>
          </div>

          <div className="pt-2 space-y-4">
            <Button type="submit" size="lg" className="w-full" disabled={loading}>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{loading ? 'Building Blueprint...' : 'Generate 7-Day Preview'}</span>
            </Button>

            <p className="text-xs text-[#9A9A9F] leading-relaxed">
              General guidance, not medical advice.
            </p>
          </div>
        </form>

        {/* Preview Blueprint Output */}
        <div className="lg:col-span-7 rounded-2xl bg-[#16171A] hairline-border p-6 sm:p-8 flex flex-col justify-between min-h-[380px]">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
              <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#F5F1EA]">
                Your 7-Day Sample Blueprint
              </h3>
              <span className="text-xs font-medium text-[#C8A45C]">
                {loading
                  ? 'Preparing split...'
                  : blueprint
                  ? 'Days 1–2 Preview · Days 3–7 Locked'
                  : 'Instant Preview'}
              </span>
            </div>

            {loading ? (
              <div className="mt-6 space-y-4 animate-pulse" aria-busy="true" aria-label="Generating sample blueprint">
                <div className="h-4 w-3/4 rounded bg-white/[0.08]" />
                <div className="rounded-xl bg-[#0B0B0D] hairline-border p-5 space-y-3">
                  <div className="h-4 w-1/2 rounded bg-white/[0.1]" />
                  <div className="h-3 w-full rounded bg-white/[0.06]" />
                  <div className="h-3 w-5/6 rounded bg-white/[0.06]" />
                  <div className="h-3 w-2/3 rounded bg-white/[0.06]" />
                </div>
                <div className="rounded-xl bg-[#0B0B0D] hairline-border p-5 space-y-3">
                  <div className="h-4 w-2/5 rounded bg-white/[0.1]" />
                  <div className="h-3 w-4/5 rounded bg-white/[0.06]" />
                  <div className="h-3 w-3/4 rounded bg-white/[0.06]" />
                </div>
              </div>
            ) : blueprint ? (
              <div className="mt-5 space-y-4">
                <p className="text-xs sm:text-sm text-[#9A9A9F] leading-relaxed">
                  {coachNote || blueprint.summary}
                </p>

                {/* Day 1 & Day 2: Fully Visible */}
                <div className="space-y-4">
                  {blueprint.days.slice(0, 2).map((day) => (
                    <div
                      key={day.dayNumber}
                      className="rounded-xl bg-[#0B0B0D] hairline-border p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-[var(--font-display)] text-base font-bold text-[#F5F1EA]">
                          {day.title}
                        </h4>
                        <span className="text-xs text-[#C8A45C] font-medium">
                          {day.dayName}
                        </span>
                      </div>

                      <ul className="space-y-1.5 text-xs sm:text-sm">
                        {day.exercises.map((ex) => (
                          <li
                            key={ex.name}
                            className="flex items-center justify-between gap-3 py-1 border-b border-white/[0.05] last:border-0"
                          >
                            <span className="text-[#E6E2DA]">{ex.name}</span>
                            <span className="font-[var(--font-mono)] text-xs text-[#C8A45C] tabular-nums shrink-0">
                              {ex.prescription}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <p className="pt-1 text-xs text-[#9A9A9F] leading-relaxed">
                        <span className="font-semibold text-[#F5F1EA]/90">Indian Diet Tip:</span>{' '}
                        {day.dietTip}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Days 3 to 7: Title/Focus visible, details blurred & locked */}
                <div className="space-y-2.5 pt-1">
                  {blueprint.days.slice(2).map((day) => (
                    <div
                      key={day.dayNumber}
                      className="relative rounded-xl bg-[#0B0B0D] hairline-border p-4 overflow-hidden"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <h4 className="font-[var(--font-display)] text-sm font-semibold text-[#F5F1EA]">
                          {day.title}
                        </h4>
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C8A45C] shrink-0">
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Locked</span>
                        </span>
                      </div>

                      <div
                        aria-hidden="true"
                        className="mt-2.5 space-y-1.5 blur-[4px] select-none pointer-events-none opacity-55"
                      >
                        {day.exercises.slice(0, 3).map((ex) => (
                          <div key={ex.name} className="flex justify-between text-xs text-[#9A9A9F]">
                            <span>{ex.name}</span>
                            <span>{ex.prescription}</span>
                          </div>
                        ))}
                        <p className="text-[11px] text-[#9A9A9F]">{day.dietTip}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Unlock CTA Card */}
                <div className="mt-4 rounded-xl bg-gradient-to-br from-[#1C1D22] to-[#111215] border border-[#C8A45C]/35 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-[var(--font-display)] text-base font-bold text-[#F5F1EA]">
                      Unlock your full 7-day blueprint with a personalised plan from our trainers
                    </p>
                    <p className="mt-1 text-xs text-[#9A9A9F]">
                      Get exact weights, posture cues, and your full weekly meal guide on WhatsApp or at your trial.
                    </p>
                  </div>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={handleUnlockClick}
                    className="shrink-0"
                  >
                    <span>Book a Free Trial</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="mt-8 space-y-4 text-sm text-[#9A9A9F]">
                <p>
                  Choose your training profile on the left and click{' '}
                  <span className="text-[#F5F1EA] font-medium">Generate 7-Day Preview</span> to see:
                </p>
                <ul className="space-y-2 pt-1">
                  <li>— Complete Day 1 &amp; Day 2 workouts with sets, reps, and Indian meal tips</li>
                  <li>— Full weekly split outline for Days 3–7 matched to your schedule</li>
                  <li>— Sunday active recovery protocol aligned with our Mon–Sat gym hours</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
