export type PlannerGoal =
  | 'Fat Loss & Conditioning'
  | 'Muscle Gain & Strength'
  | 'General Fitness & Stamina'
  | 'Core Stability & Mobility';

export type PlannerLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type PlannerDiet = 'Vegetarian' | 'Eggetarian' | 'Non-Vegetarian';

export interface PlannerInput {
  goal: PlannerGoal;
  level: PlannerLevel;
  daysPerWeek: 3 | 4 | 5 | 6;
  diet: PlannerDiet;
}

export interface ExercisePrescription {
  name: string;
  prescription: string;
}

export interface BlueprintDay {
  dayNumber: number;
  dayName: string;
  title: string;
  focusLabel: string;
  isRestDay: boolean;
  exercises: ExercisePrescription[];
  dietTip: string;
}

export interface GeneratedBlueprint {
  summary: string;
  days: BlueprintDay[];
}

const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const DIET_TIPS: Record<PlannerDiet, string[]> = {
  Vegetarian: [
    'Start with soaked almonds + sprouts/poha; include 100g paneer or soya chunks with lunch dal-roti for steady protein.',
    'Pair 2 multigrain rotis with rajma/chole and a bowl of curd; keep dinner light with moong dal chilla and sauteed sabzi.',
    'Post-workout: roasted chana + buttermilk (chaas) or a bowl of thick dahi with chia seeds and seasonal fruit.',
    'Include besan chilla or paneer bhurji at breakfast; aim for 3–3.5L water across the day.',
    'Swap fried snacks for roasted makhana; combine palak paneer or dal tadka with steamed rice at lunch.',
    'Weekend recovery meal: vegetable khichdi with ghee, curd, and fresh cucumber-tomato kachumber salad.',
    'Sunday prep: soak lentils/sprouts for the week and keep seasonal fruits ready for quick pre-workout fuel.',
  ],
  Eggetarian: [
    'Breakfast: 3 boiled/scrambled egg whites + 1 whole egg with 2 brown-bread toasts or vegetable oats.',
    'Lunch: dal, 2 rotis, seasonal sabzi, and salad; post-workout add 2 boiled eggs or paneer cubes.',
    'Pre-workout: 1 banana + black coffee/tea; dinner: egg bhurji with 2 phulkas and clear vegetable soup.',
    'Mid-morning: roasted chana + buttermilk; include Greek yogurt/hung curd alongside evening snacks.',
    'Lunch bowl: rajma-chawal or soya-paneer curry with kachumber; keep oil minimal in dinner tadka.',
    'Saturday fuel: masala omelette with spinach + 2 rotis and warm turmeric milk before bed.',
    'Sunday recovery: light moong dal khichdi with curd, hydration, and 20-minute outdoor walk.',
  ],
  'Non-Vegetarian': [
    'Breakfast: 3-egg omelette with veggies; lunch: 120–150g grilled chicken breast or tandoori fish with 2 rotis and salad.',
    'Post-workout: lean chicken/egg whites + 1 banana; dinner: dal, sauteed green beans, and curd.',
    'Include home-style chicken curry (low oil) with steamed rice and cucumber-onion salad for balanced macros.',
    'Mid-day protein boost: boiled eggs or paneer tikka; stay hydrated with nimbu pani (no excess sugar).',
    'Breakfast: oats or poha + 2 boiled eggs; dinner: grilled fish/chicken with roasted vegetables and soup.',
    'Saturday recovery: balanced thali with dal, sabzi, curd, and lean protein portion without deep-fried sides.',
    'Sunday rest nutrition: light home meals, plenty of water, and high-fiber vegetables for digestion.',
  ],
};

function scalePrescription(
  baseSets: number,
  reps: string,
  level: PlannerLevel
): string {
  const sets =
    level === 'Beginner'
      ? Math.max(2, baseSets - 1)
      : level === 'Advanced'
      ? baseSets + 1
      : baseSets;
  return `${sets} sets × ${reps}`;
}

function buildTrainingSession(
  slotType: 'upper' | 'lower' | 'cardio_core' | 'full_body' | 'push_pull' | 'studio_class',
  input: PlannerInput
): { focus: string; exercises: ExercisePrescription[] } {
  const { goal, level } = input;

  switch (slotType) {
    case 'full_body':
      return {
        focus: 'Full-Body Strength & Form Foundations',
        exercises: [
          { name: 'Goblet Squat or Leg Press', prescription: scalePrescription(3, '10–12 reps', level) },
          { name: 'Dumbbell Chest Press', prescription: scalePrescription(3, '10–12 reps', level) },
          { name: 'Lat Pulldown (Wide Grip)', prescription: scalePrescription(3, '10–12 reps', level) },
          { name: 'Forearm Plank Hold', prescription: scalePrescription(3, '30–45 sec', level) },
          { name: 'Incline Treadmill Walk', prescription: level === 'Beginner' ? '12 min steady' : '18 min steady' },
        ],
      };

    case 'upper':
      return {
        focus:
          goal === 'Muscle Gain & Strength'
            ? 'Upper Body Strength & Hypertrophy'
            : 'Upper Body Tone & Posture',
        exercises: [
          { name: 'Incline Dumbbell Press', prescription: scalePrescription(3, '8–12 reps', level) },
          { name: 'Seated Cable Row', prescription: scalePrescription(3, '10–12 reps', level) },
          { name: 'Overhead Dumbbell Shoulder Press', prescription: scalePrescription(3, '10 reps', level) },
          { name: 'Cable Rope Triceps Pushdown', prescription: scalePrescription(3, '12–15 reps', level) },
          { name: 'Alternating Dumbbell Bicep Curl', prescription: scalePrescription(3, '12 reps', level) },
        ],
      };

    case 'lower':
      return {
        focus: 'Lower Body Strength & Glute Conditioning',
        exercises: [
          { name: 'Barbell Squat or Smith Squat', prescription: scalePrescription(3, '8–10 reps', level) },
          { name: 'Dumbbell Romanian Deadlift', prescription: scalePrescription(3, '10–12 reps', level) },
          { name: 'Walking Lunges', prescription: scalePrescription(3, '10 each leg', level) },
          { name: 'Seated Leg Curl', prescription: scalePrescription(3, '12 reps', level) },
          { name: 'Standing Calf Raises', prescription: scalePrescription(3, '15 reps', level) },
        ],
      };

    case 'cardio_core':
      return {
        focus:
          goal === 'Core Stability & Mobility'
            ? 'Core Stability & Mobility Flow'
            : 'Cardio Intervals & Core Conditioning',
        exercises: [
          {
            name: 'Treadmill or Elliptical Intervals',
            prescription: level === 'Beginner' ? '18 min (1m brisk / 1m easy)' : '25 min intervals',
          },
          { name: 'Dead Bug & Bird-Dog Drill', prescription: scalePrescription(3, '10 each side', level) },
          { name: 'Cable Pallof Press', prescription: scalePrescription(3, '12 each side', level) },
          { name: 'Hanging or Supported Knee Raises', prescription: scalePrescription(3, '12–15 reps', level) },
        ],
      };

    case 'push_pull':
      return {
        focus: 'Push-Pull Conditioning & Back Health',
        exercises: [
          { name: 'Flat Machine Chest Press', prescription: scalePrescription(3, '10–12 reps', level) },
          { name: 'Single-Arm Dumbbell Row', prescription: scalePrescription(3, '10 each side', level) },
          { name: 'Face Pulls (Posture Control)', prescription: scalePrescription(3, '15 reps', level) },
          { name: 'Lateral Dumbbell Raises', prescription: scalePrescription(3, '12–15 reps', level) },
        ],
      };

    case 'studio_class':
      return {
        focus:
          goal === 'Core Stability & Mobility'
            ? 'Studio Yoga & Guided Core Batch'
            : 'Zumba / HIIT & Mobility Studio Session',
        exercises: [
          { name: 'Studio Warm-up & Joint Mobility', prescription: '10 min continuous' },
          {
            name:
              goal === 'Muscle Gain & Strength'
                ? 'Kettlebell Swings & Functional Circuit'
                : 'Guided Zumba / Cardio Rhythm Class',
            prescription: '30–40 min guided',
          },
          { name: 'Russian Twists & Side Planks', prescription: scalePrescription(3, '30 sec each', level) },
          { name: 'Hamstring & Hip-Flexor Cool-down', prescription: '8 min static stretch' },
        ],
      };
  }
}

export function generateDeterministicBlueprint(input: PlannerInput): GeneratedBlueprint {
  // Fitless 2 Fitness is closed on Sunday, so Day 7 is always Rest & Recovery.
  const schedules: Record<
    3 | 4 | 5 | 6,
    ('upper' | 'lower' | 'cardio_core' | 'full_body' | 'push_pull' | 'studio_class' | 'rest')[]
  > = {
    3: ['full_body', 'rest', 'cardio_core', 'rest', 'full_body', 'rest', 'rest'],
    4: ['upper', 'lower', 'rest', 'cardio_core', 'push_pull', 'rest', 'rest'],
    5: ['upper', 'lower', 'studio_class', 'push_pull', 'cardio_core', 'rest', 'rest'],
    6: ['upper', 'lower', 'studio_class', 'push_pull', 'lower', 'cardio_core', 'rest'],
  };

  const pattern = schedules[input.daysPerWeek];
  const dietList = DIET_TIPS[input.diet];

  const days: BlueprintDay[] = pattern.map((slot, index) => {
    const dayNum = index + 1;
    const dayName = WEEK_DAYS[index];

    if (slot === 'rest') {
      return {
        dayNumber: dayNum,
        dayName,
        title: `Day ${dayNum} - Active Recovery & Mobility`,
        focusLabel: dayNum === 7 ? 'Sunday Rest (Club Closed)' : 'Rest & Step Goal',
        isRestDay: true,
        exercises: [
          { name: 'Easy Outdoor Walk', prescription: '25–30 min light pace' },
          { name: 'Thoracic & Hip Mobility Stretch', prescription: '10 min gentle flow' },
          { name: 'Deep Breathing & Hydration Reset', prescription: '7–8 hrs sleep target' },
        ],
        dietTip: dietList[index],
      };
    }

    const built = buildTrainingSession(slot, input);
    return {
      dayNumber: dayNum,
      dayName,
      title: `Day ${dayNum} - ${built.focus}`,
      focusLabel: built.focus,
      isRestDay: false,
      exercises: built.exercises,
      dietTip: dietList[index],
    };
  });

  return {
    summary: `${input.daysPerWeek}-day ${input.level.toLowerCase()} blueprint tailored for ${input.goal.toLowerCase()} with ${input.diet.toLowerCase()} Indian meal guidance (Mon–Sat gym schedule, Sunday recovery).`,
    days,
  };
}
