import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { trackEvent } from '../lib/analytics';

interface AnnouncementBarProps {
  onBookTrial: () => void;
}

export function AnnouncementBar({ onBookTrial }: AnnouncementBarProps) {
  const [dismissed, setDismissed] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(
    SITE_CONFIG.announcement.countdownHoursFromNow * 3600
  );

  useEffect(() => {
    if (dismissed) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [dismissed]);

  if (!SITE_CONFIG.announcement.enabled || dismissed) return null;

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="relative bg-[#16171A] border-b border-white/[0.08] text-[#F5F1EA] text-xs">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 py-2.5 flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
          <span className="text-[#F5F1EA]/90 truncate">
            {SITE_CONFIG.announcement.text}
          </span>
          <span
            className="font-[var(--font-mono)] tabular-nums text-[#C8A45C] whitespace-nowrap"
            aria-label="Offer countdown"
          >
            {days}d : {pad(hours)}h : {pad(mins)}m : {pad(secs)}s
          </span>
          <button
            type="button"
            onClick={() => {
              trackEvent('cta_book_trial_click', { location: 'announcement_bar' });
              onBookTrial();
            }}
            className="font-semibold text-[#C8A45C] hover:text-[#DDBB78] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8A45C]"
          >
            {SITE_CONFIG.announcement.ctaLabel}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss offer announcement"
          className="p-1.5 text-[#9A9A9F] hover:text-[#F5F1EA] transition-colors shrink-0 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-[#C8A45C]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
