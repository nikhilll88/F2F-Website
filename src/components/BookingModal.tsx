import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { BookingPrefill } from '../types/site';
import { BookingForm } from './BookingForm';

interface BookingModalProps {
  open: boolean;
  prefill?: BookingPrefill;
  onClose: () => void;
}

export function BookingModal({ open, prefill, onClose }: BookingModalProps) {
  const prefersReduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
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

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0B0B0D]/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <motion.div
            ref={dialogRef}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl bg-[#16171A] hairline-border p-6 sm:p-8 shadow-2xl my-8"
          >
            <div className="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-white/[0.08]">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#C8A45C] uppercase">
                  Complimentary Visit
                </p>
                <h2
                  id="booking-modal-title"
                  className="mt-1 font-[var(--font-display)] text-2xl font-bold text-[#F5F1EA]"
                >
                  Book Your Free Trial
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close booking modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-[#9A9A9F] hover:text-[#F5F1EA] hover:bg-white/[0.06] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8A45C]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <BookingForm prefill={prefill} compact />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
