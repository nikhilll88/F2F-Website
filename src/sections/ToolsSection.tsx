import { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { Section, SectionHeader } from '../components/Section';

export function ToolsSection() {
  // BMI Calculator State
  const [heightCm, setHeightCm] = useState(172);
  const [weightKg, setWeightKg] = useState(72);

  // Calorie & Protein Calculator State
  const [age, setAge] = useState(28);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [activity, setActivity] = useState<'sedentary' | 'light' | 'moderate' | 'active'>('moderate');
  const [goalMode, setGoalMode] = useState<'lose' | 'maintain' | 'gain'>('lose');

  const bmiResult = useMemo(() => {
    const hMeters = Math.max(heightCm, 100) / 100;
    const bmi = weightKg / (hMeters * hMeters);
    // Asian-Indian clinical reference brackets alongside standard WHO note
    let category = 'Healthy Range';
    if (bmi < 18.5) category = 'Underweight';
    else if (bmi < 23) category = 'Healthy (Indian Ref.)';
    else if (bmi < 25) category = 'Borderline / Overweight (Asian Ref.)';
    else if (bmi < 30) category = 'Elevated BMI';
    else category = 'High BMI';

    return { value: bmi.toFixed(1), category };
  }, [heightCm, weightKg]);

  const nutritionResult = useMemo(() => {
    // Mifflin-St Jeor BMR
    const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
    const bmr = sex === 'male' ? base + 5 : base - 161;
    const multipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
    };
    const tdee = Math.round(bmr * multipliers[activity]);
    const targetCalories =
      goalMode === 'lose'
        ? Math.max(1200, tdee - 400)
        : goalMode === 'gain'
        ? tdee + 300
        : tdee;

    const proteinPerKg = goalMode === 'gain' ? 1.8 : goalMode === 'lose' ? 1.6 : 1.4;
    const proteinGrams = Math.round(weightKg * proteinPerKg);

    return { tdee, targetCalories, proteinGrams };
  }, [age, sex, activity, goalMode, heightCm, weightKg]);

  return (
    <Section id="tools" tone="graphite">
      <SectionHeader
        eyebrow="Free Fitness Calculators"
        title="Check your baseline numbers before your trial."
        description="Estimate your BMI and daily calorie & protein targets. Adjust the sliders or inputs below—values update immediately."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* BMI Card */}
        <div className="rounded-2xl bg-[#16171A] hairline-border p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#C8A45C] uppercase tracking-wider mb-2">
              <Calculator className="h-4 w-4" aria-hidden="true" />
              <span>BMI Estimator</span>
            </div>
            <h3 className="font-[var(--font-display)] text-2xl font-bold text-[#F5F1EA]">
              Body Mass Index
            </h3>

            <div className="mt-6 space-y-5">
              <div>
                <div className="flex justify-between text-xs sm:text-sm mb-2">
                  <label htmlFor="bmi-height" className="text-[#9A9A9F]">
                    Height (cm)
                  </label>
                  <span className="font-[var(--font-mono)] font-medium text-[#F5F1EA] tabular-nums">
                    {heightCm} cm
                  </span>
                </div>
                <input
                  id="bmi-height"
                  type="range"
                  min={135}
                  max={210}
                  value={heightCm}
                  onChange={(e) => {
                    setHeightCm(Number(e.target.value));
                    trackEvent('calculator_used', { tool: 'bmi' });
                  }}
                  className="w-full accent-[#C8A45C] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs sm:text-sm mb-2">
                  <label htmlFor="bmi-weight" className="text-[#9A9A9F]">
                    Weight (kg)
                  </label>
                  <span className="font-[var(--font-mono)] font-medium text-[#F5F1EA] tabular-nums">
                    {weightKg} kg
                  </span>
                </div>
                <input
                  id="bmi-weight"
                  type="range"
                  min={35}
                  max={150}
                  value={weightKg}
                  onChange={(e) => {
                    setWeightKg(Number(e.target.value));
                    trackEvent('calculator_used', { tool: 'bmi' });
                  }}
                  className="w-full accent-[#C8A45C] cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-xl bg-[#0B0B0D] hairline-border p-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[#9A9A9F]">Estimated BMI</p>
              <p className="mt-1 font-[var(--font-display)] text-3xl font-extrabold text-[#C8A45C] tabular-nums">
                {bmiResult.value}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-[#9A9A9F]">Reference Bracket</p>
              <p className="mt-1 text-sm font-semibold text-[#F5F1EA]">{bmiResult.category}</p>
            </div>
          </div>
        </div>

        {/* Daily Calorie & Protein Card */}
        <div className="rounded-2xl bg-[#16171A] hairline-border p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#C8A45C] uppercase tracking-wider mb-2">
              <Calculator className="h-4 w-4" aria-hidden="true" />
              <span>Daily Nutrition Targets</span>
            </div>
            <h3 className="font-[var(--font-display)] text-2xl font-bold text-[#F5F1EA]">
              Calories &amp; Protein
            </h3>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="calc-age" className="block text-xs text-[#9A9A9F] mb-1.5">
                  Age (years)
                </label>
                <input
                  id="calc-age"
                  type="number"
                  min={14}
                  max={80}
                  value={age}
                  onChange={(e) => {
                    setAge(Math.max(14, Math.min(80, Number(e.target.value) || 25)));
                    trackEvent('calculator_used', { tool: 'calories' });
                  }}
                  className="w-full rounded-xl bg-[#0B0B0D] border border-white/10 px-3.5 py-2.5 text-sm text-[#F5F1EA] tabular-nums focus:outline-2 focus:outline-[#C8A45C]"
                />
              </div>

              <div>
                <label htmlFor="calc-sex" className="block text-xs text-[#9A9A9F] mb-1.5">
                  Biological Sex
                </label>
                <select
                  id="calc-sex"
                  value={sex}
                  onChange={(e) => setSex(e.target.value as 'male' | 'female')}
                  className="w-full rounded-xl bg-[#0B0B0D] border border-white/10 px-3.5 py-2.5 text-sm text-[#F5F1EA] focus:outline-2 focus:outline-[#C8A45C]"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>

              <div>
                <label htmlFor="calc-activity" className="block text-xs text-[#9A9A9F] mb-1.5">
                  Weekly Activity
                </label>
                <select
                  id="calc-activity"
                  value={activity}
                  onChange={(e) =>
                    setActivity(
                      e.target.value as 'sedentary' | 'light' | 'moderate' | 'active'
                    )
                  }
                  className="w-full rounded-xl bg-[#0B0B0D] border border-white/10 px-3.5 py-2.5 text-sm text-[#F5F1EA] focus:outline-2 focus:outline-[#C8A45C]"
                >
                  <option value="sedentary">Desk / Minimal</option>
                  <option value="light">1–3 Workouts / wk</option>
                  <option value="moderate">3–5 Workouts / wk</option>
                  <option value="active">6+ Workouts / wk</option>
                </select>
              </div>

              <div>
                <label htmlFor="calc-goal" className="block text-xs text-[#9A9A9F] mb-1.5">
                  Goal
                </label>
                <select
                  id="calc-goal"
                  value={goalMode}
                  onChange={(e) => setGoalMode(e.target.value as 'lose' | 'maintain' | 'gain')}
                  className="w-full rounded-xl bg-[#0B0B0D] border border-white/10 px-3.5 py-2.5 text-sm text-[#F5F1EA] focus:outline-2 focus:outline-[#C8A45C]"
                >
                  <option value="lose">Fat Loss</option>
                  <option value="maintain">Maintain</option>
                  <option value="gain">Lean Muscle Gain</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 rounded-xl bg-[#0B0B0D] hairline-border p-5">
            <div>
              <p className="text-[11px] text-[#9A9A9F]">Maintenance</p>
              <p className="mt-1 font-[var(--font-mono)] text-lg sm:text-xl font-semibold text-[#F5F1EA] tabular-nums">
                {nutritionResult.tdee}
              </p>
              <p className="text-[11px] text-[#9A9A9F]">kcal / day</p>
            </div>
            <div>
              <p className="text-[11px] text-[#9A9A9F]">Target Intake</p>
              <p className="mt-1 font-[var(--font-mono)] text-lg sm:text-xl font-semibold text-[#C8A45C] tabular-nums">
                {nutritionResult.targetCalories}
              </p>
              <p className="text-[11px] text-[#9A9A9F]">kcal / day</p>
            </div>
            <div>
              <p className="text-[11px] text-[#9A9A9F]">Protein Goal</p>
              <p className="mt-1 font-[var(--font-mono)] text-lg sm:text-xl font-semibold text-[#F5F1EA] tabular-nums">
                {nutritionResult.proteinGrams}g
              </p>
              <p className="text-[11px] text-[#9A9A9F]">per day</p>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-5 text-xs text-[#9A9A9F]">
        Uses your shared height ({heightCm} cm) &amp; weight ({weightKg} kg). Estimates are informational only—our trainers help refine targets based on body composition.
      </p>
    </Section>
  );
}
