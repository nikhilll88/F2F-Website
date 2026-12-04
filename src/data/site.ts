import type {
  BillingCycle,
  FaqItem,
  FacilityTab,
  GalleryItem,
  GymClass,
  MembershipPlan,
  TestimonialItem,
  TimetableSlot,
  TrainerProfile,
} from '../types/site';

/**
 * CENTRALIZED CONTENT CONFIGURATION — Fitless 2 Fitness
 * ---------------------------------------------------------------------------
 * Update prices, timings, trainer names, class schedules, offers, and
 * webhook URLs here without touching component code.
 * Items marked `[Placeholder]` should be replaced with verified club details.
 */
export const SITE_CONFIG = {
  brand: {
    shortName: 'Fitless 2 Fitness',
    fullName: 'Fitless 2 Fitness',
    locationSublabel: 'Dayalbagh, Agra',
    tagline: 'Walk in tired. Walk out stronger.',
    subheadline:
      'A recently renovated, spacious fitness club in Dayalbagh, Agra—built with a large weight-training floor, dedicated cardio deck, modern machines, and group studios in a clean, ladies-friendly setting.',
  },

  contact: {
    phoneDisplay: '+91 86300 49249',
    phoneHref: 'tel:+918630049249',
    whatsappNumber: '918630049249',
    addressLine1: 'Shop No 3, Pushpanjali Heights, 100 Feet Road',
    addressLine2: 'Opposite Jatin Resort, Mangalam Estate, Dayalbagh',
    cityStatePin: 'Agra, UP 282005',
    fullAddress:
      'Shop No 3, Pushpanjali Heights, 100 Feet Road, opposite Jatin Resort, Mangalam Estate, Dayalbagh, Agra, UP 282005',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=Pushpanjali+Heights+100+Feet+Road+Dayalbagh+Agra+282005&output=embed',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shop+No+3+Pushpanjali+Heights+100+Feet+Road+Dayalbagh+Agra+282005',
    googleReviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=Fitless+2+Fitness+Dayalbagh+Agra', // Placeholder — replace with direct Google Reviews URL
    instagramUrl: 'https://instagram.com/fitless2fitness_placeholder', // Placeholder — replace with real Instagram handle
    facebookUrl: 'https://facebook.com/fitless2fitness_placeholder', // Placeholder — replace with real Facebook page
  },

  /**
   * Google Apps Script / Sheet Webhook URL for Lead Capture.
   * Replace with your deployed Google Apps Script Web App URL.
   * Leave as placeholder to skip remote POST cleanly while still opening WhatsApp.
   */
  leadWebhookUrl: 'https://script.google.com/macros/s/REPLACE_WITH_YOUR_APPS_SCRIPT_ID/exec',

  hours: {
    summary: 'Mon–Sat: 6:00 AM – 10:30 PM · Sunday Closed',
    openHour24: 6,
    openMinute: 0,
    closeHour24: 22,
    closeMinute: 30,
    closedDayIndex: 0, // 0 = Sunday
    scheduleTable: [
      { days: 'Monday – Saturday', hours: '6:00 AM – 10:30 PM', isOpen: true },
      { days: 'Sunday', hours: 'Closed', isOpen: false },
    ],
  },

  announcement: {
    enabled: true,
    text: '[Placeholder Offer] Complimentary 1-Day Trial Pass + Zero Joining Fee on Annual Plans this week',
    ctaLabel: 'Claim Free Trial',
    countdownHoursFromNow: 72,
  },

  trustStrip: [
    {
      label: 'Google Rating',
      value: '4.9 ⭐ Google Rating',
      note: 'Verified member reviews in Dayalbagh, Agra',
    },
    {
      label: 'Established Local Club',
      value: '5+ Years Dayalbagh Presence',
      note: 'Serving Pushpanjali Heights, Mangalam Estate & Khandari',
    },
  ],

  whyFeatures: [
    {
      number: '01',
      title: 'Recently Renovated Spacious Floor',
      description:
        'One of the larger fitness floors in Agra—redesigned with open walkways, clear sightlines, and zero cramped corners during peak morning or evening hours.',
    },
    {
      number: '02',
      title: 'Expansive Weight-Training Zone',
      description:
        'A generous free-weight and plate-loaded area stocked with calibrated barbells, squat racks, benches, and heavy dumbbell runs for uninterrupted strength work.',
    },
    {
      number: '03',
      title: 'Dedicated Large Cardio Section',
      description:
        'Well-maintained commercial treadmills, ellipticals, and cycle stations arranged in a dedicated cardio bay so you rarely have to wait for a machine.',
    },
    {
      number: '04',
      title: 'Supportive, Knowledgeable Trainers',
      description:
        'Friendly coaches on the floor who check form, guide beginners patiently, and keep experienced lifters accountable without intimidating energy.',
    },
    {
      number: '05',
      title: 'Clean, Hygienic & Ladies-Friendly',
      description:
        'Sanitized machines, tidy locker rooms, fresh ventilation, and a respectful, comfortable atmosphere welcoming women, seniors, and first-time gym-goers.',
    },
    {
      number: '06',
      title: 'Zumba, Yoga & Core Group Classes',
      description:
        'High-energy Zumba, restorative yoga, and targeted core sessions included in guided studio batches to keep weekly training varied and motivating.',
    },
  ],

  facilities: [
    {
      id: 'strength',
      label: 'Strength Zone',
      headline: 'Big Weight-Training Floor',
      caption: 'Recently upgraded racks, benches, and plate-loaded machines',
      description:
        'Built for progressive overload without bottlenecks. Multiple power stations, wide dumbbell racks, cable crossovers, and ergonomic selectorized machines kept clean and aligned.',
      highlights: [
        'Full free-weight & Olympic barbell stations',
        'Wide dumbbell range for all strength levels',
        'Smooth cable & plate-loaded isolation machines',
      ],
      image: '/src/assets/images/facility_strength_zone_1796291524603.jpg',
      imageAlt: 'Expansive weight-training zone with dumbbell racks and benches at Fitless 2 Fitness Dayalbagh',
    },
    {
      id: 'cardio',
      label: 'Cardio Zone',
      headline: 'Large Commercial Cardio Section',
      caption: 'Well-maintained treadmills, cross-trainers, and bikes',
      description:
        'A dedicated endurance deck designed for fat loss, heart health, and warm-ups. Every machine is serviced regularly for quiet belts, accurate metrics, and smooth resistance.',
      highlights: [
        'Multiple commercial-grade treadmills',
        'Low-impact ellipticals & upright/spin bikes',
        'Well-ventilated bay with generous spacing',
      ],
      image: '/src/assets/images/facility_cardio_studio_1796291525478.jpg',
      imageAlt: 'Large modern cardio section with treadmills and bikes at Fitless 2 Fitness Agra',
    },
    {
      id: 'functional',
      label: 'Functional & Core',
      headline: 'Functional Movement & Core Bay',
      caption: '[Placeholder Photo Slot] Open turf & mat space for mobility and core',
      description:
        'Open floor space dedicated to kettlebell conditioning, bodyweight strength, stretching, and core stability—ideal for athletes, beginners, and active older adults alike.',
      highlights: [
        'Kettlebells, medicine balls & resistance bands',
        'Dedicated abdominal & lower-back conditioning area',
        'Safe, cushioned flooring for joint-friendly movement',
      ],
      imageAlt: 'Functional and core training zone illustration',
      isPlaceholderVisual: true,
      placeholderNote: 'Replace with real photo of Fitless 2 Fitness Functional & Core floor',
    },
    {
      id: 'studio',
      label: 'Zumba & Yoga Studio',
      headline: 'Dedicated Group Fitness Studio',
      caption: 'Zumba, Yoga & guided Core batches in an uplifting studio',
      description:
        'Step away from the main weight floor into a dedicated studio environment for rhythm-driven Zumba sessions, breath-led Yoga flows, and coached core conditioning.',
      highlights: [
        'High-energy Zumba fitness batches',
        'Morning & evening Yoga for flexibility and posture',
        'Welcoming group energy for beginners and ladies',
      ],
      image: '/src/assets/images/facility_group_studio_1796291526006.jpg',
      imageAlt: 'Minimalist studio for Zumba, yoga, and core classes at Fitless 2 Fitness Dayalbagh',
    },
    {
      id: 'hygiene',
      label: 'Changing & Hygiene',
      headline: 'Clean, Hygienic & Ladies-Friendly Amenities',
      caption: '[Placeholder Photo Slot] Fresh lockers, sanitized washrooms & drinking water',
      description:
        'Hygiene is non-negotiable at Fitless 2 Fitness. Equipment pads are wiped down routinely, changing rooms are kept spotless, and the entire floor maintains a respectful, comfortable environment for women.',
      highlights: [
        'Clean, well-lit changing rooms & storage',
        'Routine daily equipment sanitization',
        'Safe, comfortable & welcoming for ladies',
      ],
      imageAlt: 'Clean changing area and hygiene standards diagram',
      isPlaceholderVisual: true,
      placeholderNote: 'Replace with real photo of Fitless 2 Fitness reception & changing facilities',
    },
  ] satisfies FacilityTab[],

  classes: [
    {
      id: 'zumba',
      name: 'Zumba',
      subtitle: 'Dance-Cardio Conditioning',
      level: 'All Levels · Ladies-Friendly',
      duration: '50 min',
      benefits: ['High calorie burn', 'Coordination & stamina', 'Mood-lifting group rhythm'],
      description:
        'Upbeat, easy-to-follow choreography that turns cardio into the best hour of your day—no dance background needed.',
    },
    {
      id: 'yoga',
      name: 'Yoga',
      subtitle: 'Mobility, Breath & Balance',
      level: 'Beginner to Advanced',
      duration: '55 min',
      benefits: ['Joint flexibility', 'Posture & stress relief', 'Controlled breathing'],
      description:
        'Structured asana and pranayama sequences suited for desk professionals, homemakers, and lifters improving recovery.',
    },
    {
      id: 'core',
      name: 'Core',
      subtitle: 'Midsection & Stability',
      level: 'All Ages & Levels',
      duration: '35 min',
      benefits: ['Stronger lower back', 'Deep abdominal control', 'Better lifting posture'],
      description:
        'Targeted planks, rotational stability, and functional core drills designed to protect your spine and tighten posture.',
    },
    {
      id: 'strength',
      name: 'Strength',
      subtitle: 'Coached Resistance Training',
      level: 'Beginner to Intermediate',
      duration: '60 min',
      benefits: ['Lean muscle tone', 'Bone density & strength', 'Form-focused coaching'],
      description:
        'Guided compound movements using dumbbells, barbells, and modern machines with trainers watching your technique.',
    },
    {
      id: 'cardio',
      name: 'Cardio',
      subtitle: 'Endurance & Conditioning',
      level: 'All Levels',
      duration: '45 min',
      benefits: ['Heart & lung capacity', 'Sustainable fat loss', 'Interval pacing'],
      description:
        'Structured treadmill intervals, elliptical pacing, and circuit conditioning tailored to your starting fitness level.',
    },
  ] satisfies GymClass[],

  timetable: [
    { id: 't1', day: 'Mon', time: '6:30 AM', classType: 'Yoga', sessionName: 'Morning Mobility & Yoga', trainer: '[Yoga Instructor]', level: 'All Levels' },
    { id: 't2', day: 'Mon', time: '7:30 AM', classType: 'Strength', sessionName: 'Guided Strength Foundations', trainer: '[Head Coach]', level: 'Beginner–Int.' },
    { id: 't3', day: 'Mon', time: '5:30 PM', classType: 'Zumba', sessionName: 'Evening Zumba Burn', trainer: '[Zumba Coach]', level: 'All Levels' },
    { id: 't4', day: 'Mon', time: '7:00 PM', classType: 'Core', sessionName: 'Core & Posture Lab', trainer: '[Floor Trainer]', level: 'All Levels' },

    { id: 't5', day: 'Tue', time: '6:30 AM', classType: 'Cardio', sessionName: 'Sunrise Cardio Intervals', trainer: '[Cardio Coach]', level: 'All Levels' },
    { id: 't6', day: 'Tue', time: '10:00 AM', classType: 'Zumba', sessionName: 'Ladies Morning Zumba', trainer: '[Zumba Coach]', level: 'Ladies Batch' },
    { id: 't7', day: 'Tue', time: '6:00 PM', classType: 'Strength', sessionName: 'Upper Body & Push/Pull', trainer: '[Head Coach]', level: 'Intermediate' },
    { id: 't8', day: 'Tue', time: '7:30 PM', classType: 'Yoga', sessionName: 'Evening De-Stress Yoga', trainer: '[Yoga Instructor]', level: 'All Levels' },

    { id: 't9', day: 'Wed', time: '6:30 AM', classType: 'Yoga', sessionName: 'Morning Mobility & Yoga', trainer: '[Yoga Instructor]', level: 'All Levels' },
    { id: 't10', day: 'Wed', time: '5:30 PM', classType: 'Zumba', sessionName: 'Rhythm & Sweat Zumba', trainer: '[Zumba Coach]', level: 'All Levels' },
    { id: 't11', day: 'Wed', time: '6:45 PM', classType: 'Core', sessionName: 'Midsection Stability', trainer: '[Floor Trainer]', level: 'All Levels' },
    { id: 't12', day: 'Wed', time: '8:00 PM', classType: 'Cardio', sessionName: 'Metabolic Conditioning', trainer: '[Cardio Coach]', level: 'All Levels' },

    { id: 't13', day: 'Thu', time: '7:00 AM', classType: 'Strength', sessionName: 'Lower Body & Glute Focus', trainer: '[Head Coach]', level: 'All Levels' },
    { id: 't14', day: 'Thu', time: '10:00 AM', classType: 'Yoga', sessionName: 'Ladies Mid-Morning Yoga', trainer: '[Yoga Instructor]', level: 'Ladies Batch' },
    { id: 't15', day: 'Thu', time: '6:00 PM', classType: 'Cardio', sessionName: 'Endurance Deck Circuit', trainer: '[Cardio Coach]', level: 'All Levels' },
    { id: 't16', day: 'Thu', time: '7:15 PM', classType: 'Core', sessionName: 'Core & Balance Flow', trainer: '[Floor Trainer]', level: 'All Levels' },

    { id: 't17', day: 'Fri', time: '6:30 AM', classType: 'Yoga', sessionName: 'Hatha & Breathwork', trainer: '[Yoga Instructor]', level: 'All Levels' },
    { id: 't18', day: 'Fri', time: '5:30 PM', classType: 'Zumba', sessionName: 'Friday Zumba Party', trainer: '[Zumba Coach]', level: 'All Levels' },
    { id: 't19', day: 'Fri', time: '7:00 PM', classType: 'Strength', sessionName: 'Full-Body Strength Lab', trainer: '[Head Coach]', level: 'All Levels' },

    { id: 't20', day: 'Sat', time: '7:00 AM', classType: 'Core', sessionName: 'Weekend Core & Stretch', trainer: '[Floor Trainer]', level: 'All Levels' },
    { id: 't21', day: 'Sat', time: '10:00 AM', classType: 'Zumba', sessionName: 'Saturday Community Zumba', trainer: '[Zumba Coach]', level: 'All Levels' },
    { id: 't22', day: 'Sat', time: '5:30 PM', classType: 'Yoga', sessionName: 'Restorative Weekend Yoga', trainer: '[Yoga Instructor]', level: 'All Levels' },
  ] satisfies TimetableSlot[],

  trainers: [
    {
      id: 'tr1',
      name: '[Trainer Name 1 — Placeholder]',
      role: 'Head Strength & Conditioning Coach',
      initials: 'T1',
      experience: '[X+ Years Experience]',
      specialties: ['Hypertrophy', 'Form Correction', 'Beginner Onboarding'],
      bio: 'Known for calm, attentive floor coaching—helping beginners master squats, presses, and machine form safely from day one.',
      isPlaceholder: true,
    },
    {
      id: 'tr2',
      name: '[Trainer Name 2 — Placeholder]',
      role: 'Female Fitness & Fat-Loss Coach',
      initials: 'T2',
      experience: '[X+ Years Experience]',
      specialties: ['Women’s Strength', 'Core Conditioning', 'Lifestyle Toning'],
      bio: 'Specializes in creating a supportive, confidence-building environment for women starting strength and cardio routines.',
      isPlaceholder: true,
    },
    {
      id: 'tr3',
      name: '[Trainer Name 3 — Placeholder]',
      role: 'Zumba & Cardio Conditioning Lead',
      initials: 'T3',
      experience: '[X+ Years Experience]',
      specialties: ['Zumba Choreography', 'Stamina Building', 'Weight Management'],
      bio: 'Brings infectious energy to group classes while adjusting intensity levels so every age group keeps moving comfortably.',
      isPlaceholder: true,
    },
    {
      id: 'tr4',
      name: '[Trainer Name 4 — Placeholder]',
      role: 'Yoga & Mobility Instructor',
      initials: 'T4',
      experience: '[X+ Years Experience]',
      specialties: ['Hatha Yoga', 'Back & Joint Mobility', 'Breathwork'],
      bio: 'Guides structured flexibility and recovery sessions tailored for desk workers, seniors, and active strength athletes.',
      isPlaceholder: true,
    },
  ] satisfies TrainerProfile[],

  billingCycles: [
    { id: 'monthly', label: 'Monthly', badge: '' },
    { id: 'quarterly', label: 'Quarterly', badge: 'Save 15% [Placeholder]' },
    { id: 'halfYearly', label: 'Half-Yearly', badge: 'Save 25% [Placeholder]' },
    { id: 'yearly', label: 'Yearly', badge: 'Best Value [Placeholder]' },
  ] as { id: BillingCycle; label: string; badge: string }[],

  plans: [
    {
      id: 'floor-access',
      name: 'Gym Floor Access',
      tagline: 'Full access to our newly renovated weights & cardio floor.',
      prices: {
        monthly: '₹X,XXX',
        quarterly: '₹X,XXX',
        halfYearly: '₹X,XXX',
        yearly: '₹XX,XXX',
      },
      perMonthNote: {
        monthly: 'Placeholder rate · billed monthly',
        quarterly: 'Placeholder rate · 3 months upfront',
        halfYearly: 'Placeholder rate · 6 months upfront',
        yearly: 'Placeholder rate · 12 months upfront',
      },
      features: [
        'Unlimited Weight-Training & Cardio Zone access',
        'Mon–Sat 6:00 AM – 10:30 PM flexible hours',
        'Initial floor orientation & machine walkthrough',
        'Locker & clean changing room access',
      ],
      isPlaceholderPrice: true,
    },
    {
      id: 'all-access',
      name: 'All-Access + Classes',
      tagline: 'Weights, cardio, plus unlimited Zumba, Yoga & Core batches.',
      popular: true,
      prices: {
        monthly: '₹X,XXX',
        quarterly: '₹X,XXX',
        halfYearly: '₹XX,XXX',
        yearly: '₹XX,XXX',
      },
      perMonthNote: {
        monthly: 'Placeholder rate · billed monthly',
        quarterly: 'Placeholder rate · 3 months upfront',
        halfYearly: 'Placeholder rate · 6 months upfront',
        yearly: 'Placeholder rate · 12 months upfront',
      },
      features: [
        'Everything in Gym Floor Access',
        'Unlimited Zumba, Yoga & Core studio classes',
        'Monthly body-composition & progress check-in',
        'Priority booking for evening & morning batches',
        'Complimentary 1 guest pass per month [Placeholder]',
      ],
      isPlaceholderPrice: true,
    },
    {
      id: 'couple-student',
      name: 'Duo / Student Plan',
      tagline: 'Special rates for training partners, families & Dayalbagh students.',
      prices: {
        monthly: '₹X,XXX',
        quarterly: '₹X,XXX',
        halfYearly: '₹X,XXX',
        yearly: '₹XX,XXX',
      },
      perMonthNote: {
        monthly: 'Placeholder rate · per person / duo',
        quarterly: 'Placeholder rate · 3 months upfront',
        halfYearly: 'Placeholder rate · 6 months upfront',
        yearly: 'Placeholder rate · 12 months upfront',
      },
      features: [
        'Full Weight & Cardio floor access',
        'Group classes included (Zumba, Yoga, Core)',
        'Flexible morning or midday student slots',
        'Supportive floor trainer check-ins',
      ],
      isPlaceholderPrice: true,
    },
  ] satisfies MembershipPlan[],

  personalTrainingAddon: {
    title: 'Personal Training Add-On',
    pricePlaceholder: '+ ₹X,XXX / month [Placeholder]',
    description:
      'Dedicated 1-on-1 coaching sessions, customized workout splits, weekly accountability, and Indian meal habit guidance.',
  },

  joiningOfferNote:
    '[Placeholder Joining Offer] Zero admission fee on Quarterly, Half-Yearly & Yearly memberships + 1 Free Trial Session before you commit.',

  testimonials: [
    {
      id: 'rev1',
      category: 'Equipment Variety & Space',
      rating: 5,
      sourceLabel: 'Google Review',
      memberName: 'Disha Yadav',
      quote:
        'Unlike most gyms that feel overcrowded, here you always have enough room to train freely without waiting in line for equipment.',
    },
    {
      id: 'rev2',
      category: 'Clean, Hygienic & Welcoming',
      rating: 5,
      sourceLabel: 'Google Review',
      memberName: 'Arpit Sharma',
      quote:
        'The atmosphere and hygiene are top-notch too! Easily one of the best-equipped gyms in Agra.',
    },
    {
      id: 'rev3',
      category: 'Supportive Trainers & Atmosphere',
      rating: 5,
      sourceLabel: 'Google Review',
      memberName: 'Rohit Baghel',
      quote:
        "The trainers are super supportive, push you in the right way, and make sure you're doing things correctly.",
    },
    {
      id: 'rev4',
      category: 'Classes & Modern Machines',
      rating: 5,
      sourceLabel: 'Google Review',
      memberName: 'Arish Shariq',
      quote:
        "The machines are top-notch and modern, covering every workout need, whether it's cardio, functional training, or strength building.",
    },
    {
      id: 'rev5',
      category: 'Zumba & Group Classes',
      rating: 5,
      sourceLabel: 'Google Review',
      memberName: 'Param Walia',
      quote:
        'Great variety of classes, from Zumba and HIIT to yoga, all led by highly knowledgeable instructors. Friendly staff and a welcoming, motivating vibe.',
    },
  ] satisfies TestimonialItem[],

  transformationDemo: {
    beforeImage: '/src/assets/images/transformation_before_1796291526135.jpg',
    afterImage: '/src/assets/images/transformation_after_1796291526863.jpg',
    memberLabel: '[Sample Member — Replace with Real Consenting Member Photo]',
    timeframe: '[XX Weeks · Placeholder Timeline]',
    summary:
      'Consistent 4x/week strength training + cardio deck progression with guidance from Fitless 2 Fitness floor trainers.',
    consentNote:
      'Illustrative placeholder preview. Real member transformation photos are published only with explicit written member consent and realistic, sustainable timelines.',
  },

  gallery: [
    {
      id: 'g1',
      title: 'Main Strength Floor',
      zone: 'Weight-Training Zone',
      caption: 'Recently renovated racks, Olympic bars, and spacious rubber flooring',
      image: '/src/assets/images/hero_gym_floor_1796291524452.jpg',
      isPlaceholder: false,
      aspect: 'wide',
    },
    {
      id: 'g2',
      title: 'Dumbbell & Plate-Loaded Row',
      zone: 'Strength Area',
      caption: 'Well-maintained benches and full dumbbell rack progression',
      image: '/src/assets/images/facility_strength_zone_1796291524603.jpg',
      isPlaceholder: false,
      aspect: 'square',
    },
    {
      id: 'g3',
      title: 'Cardio Training Deck',
      zone: 'Cardio Section',
      caption: 'Large cardio bay with modern treadmills, bikes, and cross-trainers',
      image: '/src/assets/images/facility_cardio_studio_1796291525478.jpg',
      isPlaceholder: false,
      aspect: 'tall',
    },
    {
      id: 'g4',
      title: 'Zumba, Yoga & Core Studio',
      zone: 'Group Studio',
      caption: 'Dedicated studio floor for energetic group batches',
      image: '/src/assets/images/facility_group_studio_1796291526006.jpg',
      isPlaceholder: false,
      aspect: 'square',
    },
    {
      id: 'g5',
      title: 'Reception & Hygiene Standards',
      zone: 'Pushpanjali Heights · Dayalbagh',
      caption: '[Placeholder Slot — Add real photo of Fitless 2 Fitness entrance & sanitized reception]',
      isPlaceholder: true,
      aspect: 'square',
    },
    {
      id: 'g6',
      title: 'Evening Community Batch',
      zone: 'Member Atmosphere',
      caption: '[Placeholder Slot — Add real photo of Zumba / group training energy]',
      isPlaceholder: true,
      aspect: 'wide',
    },
  ] satisfies GalleryItem[],

  faqs: [
    {
      id: 'timings',
      question: 'What are Fitless 2 Fitness opening hours?',
      answer:
        'We are open Monday through Saturday from 6:00 AM to 10:30 PM. The gym is closed on Sundays for deep maintenance and weekly recovery.',
    },
    {
      id: 'trial',
      question: 'How does the Free Trial pass work?',
      answer:
        'Book your slot through this website or WhatsApp (+91 86300 49249). Walk in at your chosen time with clean sports shoes, get a guided tour of the renovated floor, and complete a full trial workout with trainer assistance.',
    },
    {
      id: 'ladies',
      question: 'Is Fitless 2 Fitness comfortable and safe for women?',
      answer:
        'Yes. Fitless 2 Fitness is known in Dayalbagh for a respectful, clean, ladies-friendly atmosphere. We maintain strict hygiene, attentive trainers, and dedicated morning/evening group classes like Zumba, Yoga, and Core.',
    },
    {
      id: 'trainers',
      question: 'Will trainers guide me if I am a complete beginner?',
      answer:
        'Absolutely. Our floor trainers are friendly, approachable, and help every new member learn proper machine setup, free-weight posture, and a safe starting routine—no prior gym experience needed.',
    },
    {
      id: 'payment',
      question: 'What payment options do you accept?',
      answer:
        'We accept UPI (Google Pay, PhonePe, Paytm), debit/credit cards, and cash at the front desk in Pushpanjali Heights. Ask about multi-month plans during your visit.',
    },
    {
      id: 'freeze',
      question: 'Can I freeze or pause my membership if I travel?',
      answer:
        '[Placeholder Policy — Confirm with Owner] Quarterly, Half-Yearly, and Yearly memberships include an option to pause for extended travel or medical reasons. Speak to the front desk for exact freeze-day terms.',
    },
    {
      id: 'parking',
      question: 'Is parking available near Pushpanjali Heights?',
      answer:
        'Yes. Convenient two-wheeler and four-wheeler parking is available along 100 Feet Road outside Pushpanjali Heights, opposite Jatin Resort in Mangalam Estate, Dayalbagh.',
    },
    {
      id: 'bring',
      question: 'What should I bring for my workout or trial session?',
      answer:
        'Bring a pair of clean indoor workout shoes, comfortable athletic wear, a small hand towel, and a water bottle. Lockers are available on site.',
    },
  ] satisfies FaqItem[],

  bookingOptions: {
    goals: [
      'Fat Loss & Conditioning',
      'Muscle Gain & Strength',
      'Zumba / Yoga / Core Classes',
      'General Fitness & Stamina',
      'Personal Training Inquiry',
    ],
    timeSlots: [
      'Morning (6:00 AM – 10:00 AM)',
      'Midday (10:00 AM – 4:00 PM)',
      'Evening (4:00 PM – 8:00 PM)',
      'Late Evening (8:00 PM – 10:30 PM)',
    ],
  },
};
