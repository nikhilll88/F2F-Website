import { useEffect, useRef, useState } from 'react';
import { Calendar, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../data/site';
import type { BookingPrefill, ClassCategory, DayKey } from '../types/site';
import { trackEvent } from '../lib/analytics';
import { Button } from './Button';

interface TimetableModalProps {
  open: boolean;
  selectedCategory: ClassCategory | 'All';
  onCategoryChange: (cat: ClassCategory | 'All') => void;
  onClose: () => void;
  onReserveSpot: (prefill: BookingPrefill) => void;
}

const CATEGORIES: (ClassCategory | 'All')[] = ['All', 'Zumba', 'Yoga', 'Core', 'Strength', 'Cardio'];
const DAYS: (DayKey | 'All')[] = ['All', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function TimetableModal({
  open,
  selectedCategory,
  onCategoryChange,
  onClose,
  onReserveSpot,
}: TimetableModalProps) {
  const [selectedDay, setSelectedDay] = useState<DayKey | 'All'>('All');
  const prefersReduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Preserve scroll position and trap focus while modal is open
  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [open, onClose]);

  const filteredSlots = SITE_CONFIG.timetable.filter((slot) => {
    const matchCategory = selectedCategory === 'All' || slot.classType === selectedCategory;
    const matchDay = selectedDay === 'All' || slot.day === selectedDay;
    return matchCategory && matchDay;
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="timetable-modal-title"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0B0B0D]/85 backdrop-blur-md flex items-center justify-center sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col w-full h-full sm:h-auto sm:max-h-[88vh] sm:max-w-4xl bg-[#16171A] sm:rounded-2xl hairline-border shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-5 border-b border-white/[0.08] shrink-0">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#C8A45C] uppercase">
                  Weekly Schedule
                </p>
                <h2
                  id="timetable-modal-title"
                  className="mt-1 font-[var(--font-display)] text-xl sm:text-2xl font-bold text-[#F5F1EA]"
                >
                  Zumba, Yoga, Core, Cardio &amp; Strength Timetable
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close weekly timetable"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-[#9A9A9F] hover:text-[#F5F1EA] hover:bg-white/[0.06] cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#C8A45C]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Filter Controls */}
            <div className="px-5 sm:px-7 py-4 bg-[#111215] border-b border-white/[0.08] space-y-3 shrink-0">
              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Filter schedule by class type"
              >
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => onCategoryChange(category)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[38px] focus-visible:outline-2 focus-visible:outline-[#C8A45C] ${
                        active
                          ? 'bg-[#C8A45C] text-[#0B0B0D] font-semibold'
                          : 'bg-[#16171A] text-[#9A9A9F] border border-white/[0.08] hover:text-[#F5F1EA]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Filter schedule by day"
              >
                {DAYS.map((day) => {
                  const active = selectedDay === day;
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setSelectedDay(day)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[34px] focus-visible:outline-2 focus-visible:outline-[#C8A45C] ${
                        active
                          ? 'bg-[#F5F1EA] text-[#0B0B0D] font-semibold'
                          : 'bg-white/[0.04] text-[#9A9A9F] hover:text-[#F5F1EA]'
                      }`}
                    >
                      {day === 'All' ? 'All Days' : day}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5">
              {selectedDay === 'Sun' ? (
                <div className="rounded-2xl bg-[#0B0B0D] hairline-border p-8 text-center">
                  <Calendar className="h-7 w-7 text-[#C8A45C] mx-auto mb-3" aria-hidden="true" />
                  <h3 className="font-[var(--font-display)] text-xl font-semibold text-[#F5F1EA]">
                    Closed on Sundays
                  </h3>
                  <p className="mt-2 text-sm text-[#9A9A9F] max-w-md mx-auto">
                    Fitless 2 Fitness is open Monday through Saturday from 6:00 AM to 10:30 PM. Sundays are reserved for equipment deep-cleaning and rest.
                  </p>
                </div>
              ) : filteredSlots.length === 0 ? (
                <div className="rounded-2xl bg-[#0B0B0D] hairline-border p-8 text-center">
                  <p className="text-sm text-[#9A9A9F]">
                    No {selectedCategory} classes scheduled on {selectedDay}. Try selecting &ldquo;All Days&rdquo;.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {filteredSlots.map((slot) => (
                    <div
                      key={slot.id}
                      className="rounded-xl bg-[#0B0B0D] hairline-border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 hover:border-white/[0.16] transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#9A9A9F]">
                          <span className="font-[var(--font-mono)] font-medium text-[#C8A45C] tabular-nums">
                            {slot.day} · {slot.time}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{slot.classType}</span>
                          <span aria-hidden="true">·</span>
                          <span>{slot.level}</span>
                        </div>
                        <h3 className="mt-1 font-[var(--font-display)] text-base font-semibold text-[#F5F1EA] truncate">
                          {slot.sessionName}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#9A9A9F]">Coach: {slot.trainer}</p>
                      </div>

                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          trackEvent('timetable_reserve_click', {
                            classType: slot.classType,
                            day: slot.day,
                          });
                          onClose();
                          onReserveSpot({
                            goal:
                              slot.classType === 'Zumba' ||
                              slot.classType === 'Yoga' ||
                              slot.classType === 'Core'
                                ? 'Zumba / Yoga / Core Classes'
                                : 'General Fitness & Stamina',
                            preferredSlot: slot.time.includes('AM')
                              ? 'Morning (6:00 AM – 10:00 AM)'
                              : 'Evening (4:00 PM – 8:00 PM)',
                            message: `Reserve trial spot for ${slot.sessionName} (${slot.day} at ${slot.time}).`,
                            source: 'timetable',
                          });
                        }}
                      >
                        Reserve spot
                      </Button>
                    </div>
                  ))}
                </div>
              )}

              <p className="mt-5 text-xs text-[#9A9A9F]">
                Placeholder batch timings shown above can be updated in{' '}
                <code className="text-[#C8A45C]">src/data/site.ts</code>. Confirm active slots at reception or WhatsApp.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
