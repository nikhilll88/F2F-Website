export type DayKey = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export type ClassCategory = 'Zumba' | 'Yoga' | 'Core' | 'Strength' | 'Cardio';

export type BillingCycle = 'monthly' | 'quarterly' | 'halfYearly' | 'yearly';

export interface FacilityTab {
  id: string;
  label: string;
  headline: string;
  caption: string;
  description: string;
  highlights: string[];
  image?: string;
  imageAlt: string;
  isPlaceholderVisual?: boolean;
  placeholderNote?: string;
}

export interface GymClass {
  id: string;
  name: ClassCategory;
  subtitle: string;
  level: string;
  duration: string;
  benefits: string[];
  description: string;
}

export interface TimetableSlot {
  id: string;
  day: Exclude<DayKey, 'Sun'>;
  time: string;
  classType: ClassCategory;
  sessionName: string;
  trainer: string;
  level: string;
}

export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  initials: string;
  experience: string;
  specialties: string[];
  bio: string;
  isPlaceholder: boolean;
}

export interface MembershipPlan {
  id: string;
  name: string;
  tagline: string;
  popular?: boolean;
  prices: Record<BillingCycle, string>;
  perMonthNote: Record<BillingCycle, string>;
  features: string[];
  isPlaceholderPrice: boolean;
}

export interface TestimonialItem {
  id: string;
  memberName: string;
  category: string;
  rating: number;
  sourceLabel: string;
  quote: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  zone: string;
  caption: string;
  image?: string;
  isPlaceholder: boolean;
  aspect: 'tall' | 'wide' | 'square';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BookingPrefill {
  goal?: string;
  level?: string;
  preferredSlot?: string;
  message?: string;
  source?: string;
}
