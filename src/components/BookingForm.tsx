import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, AlertCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import type { BookingPrefill } from '../types/site';
import { trackEvent } from '../lib/analytics';
import { buildTrialWhatsAppMessage, buildWhatsAppUrl } from '../lib/whatsapp';
import { Button } from './Button';

interface BookingFormProps {
  prefill?: BookingPrefill;
  compact?: boolean;
  onSuccess?: () => void;
}

const RATE_LIMIT_KEY = 'fitless2fitness_last_lead_submit_ts';
const COOLDOWN_MS = 30_000;

function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

export function BookingForm({ prefill, compact = false, onSuccess }: BookingFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState(prefill?.goal || SITE_CONFIG.bookingOptions.goals[0]);
  const [preferredSlot, setPreferredSlot] = useState(
    prefill?.preferredSlot || SITE_CONFIG.bookingOptions.timeSlots[0]
  );
  const [message, setMessage] = useState(prefill?.message || '');
  // Honeypot field for bot filtering
  const [websiteUrl, setWebsiteUrl] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    whatsappHref: string;
    isBlueprintRequest: boolean;
  } | null>(null);

  useEffect(() => {
    if (prefill?.goal) setGoal(prefill.goal);
    if (prefill?.preferredSlot) setPreferredSlot(prefill.preferredSlot);
    if (prefill?.message !== undefined) setMessage(prefill.message);
  }, [prefill]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const isBlueprintRequest =
      prefill?.source === 'ai_planner' ||
      message.toLowerCase().includes('full 7-day blueprint');

    // Silent honeypot check
    if (websiteUrl.trim().length > 0) {
      setSubmittedData({
        name: name || 'Guest',
        whatsappHref: buildWhatsAppUrl(buildTrialWhatsAppMessage({ goal, preferredSlot })),
        isBlueprintRequest,
      });
      return;
    }

    // Rate limiting check
    try {
      const lastTs = Number(window.localStorage.getItem(RATE_LIMIT_KEY) || '0');
      if (Date.now() - lastTs < COOLDOWN_MS) {
        const waitSec = Math.ceil((COOLDOWN_MS - (Date.now() - lastTs)) / 1000);
        setError(`Please wait ${waitSec}s before submitting another request.`);
        return;
      }
    } catch {
      // Ignore storage failures
    }

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const cleanPhone = normalizeIndianPhone(phone);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setError('Please enter a valid 10-digit Indian mobile number (starting with 6–9).');
      return;
    }

    setSubmitting(true);

    const payload = {
      name: name.trim(),
      phone: `+91${cleanPhone}`,
      goal,
      level: prefill?.level || undefined,
      preferredSlot,
      message: message.trim(),
      source: prefill?.source || 'website_form',
      submittedAt: new Date().toISOString(),
    };

    // POST to configurable Google Apps Script / Sheet webhook if configured
    const webhookUrl = SITE_CONFIG.leadWebhookUrl;
    const isRealWebhook =
      Boolean(webhookUrl) &&
      !webhookUrl.includes('REPLACE_WITH_YOUR_APPS_SCRIPT_ID') &&
      webhookUrl.startsWith('https://');

    if (isRealWebhook) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } catch {
        // Proceed gracefully to WhatsApp confirmation even if third-party webhook fails
      }
    }

    try {
      window.localStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
    } catch {
      // Ignore storage failures
    }

    trackEvent('lead_form_submit', { goal, preferredSlot });

    const levelPrefix = prefill?.level ? `Level: ${prefill.level}\n` : '';
    const waUrl = buildWhatsAppUrl(
      buildTrialWhatsAppMessage({
        name: payload.name,
        phone: payload.phone,
        goal: payload.goal,
        preferredSlot: payload.preferredSlot,
        message: `${levelPrefix}${payload.message}`.trim(),
      })
    );

    setSubmitting(false);
    setSubmittedData({
      name: payload.name,
      whatsappHref: waUrl,
      isBlueprintRequest,
    });
    onSuccess?.();

    // Open WhatsApp handoff inside user-initiated flow (popup blockers safe)
    try {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch {
      // Fallback link is shown in confirmation card
    }
  };

  if (submittedData) {
    return (
      <div className="rounded-2xl bg-[#16171A] hairline-border p-6 sm:p-8 text-center space-y-4">
        <CheckCircle2 className="h-10 w-10 text-[#C8A45C] mx-auto" aria-hidden="true" />
        <h3 className="font-[var(--font-display)] text-2xl font-bold text-[#F5F1EA]">
          Trial Request Confirmed, {submittedData.name}
        </h3>
        <p className="text-sm text-[#9A9A9F] leading-relaxed max-w-md mx-auto">
          {submittedData.isBlueprintRequest
            ? 'Our coaching team has received your trial request. Your trainer will share your unlocked full 7-day blueprint on WhatsApp and review it with you during your free trial session.'
            : 'Your free trial slot details are prepared. If WhatsApp did not open automatically, tap below to confirm directly with our Dayalbagh desk.'}
        </p>
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={submittedData.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'booking_success' })}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C8A45C] text-[#0B0B0D] hover:bg-[#DDBB78] font-semibold px-6 py-3 text-sm min-h-[44px] w-full sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Send on WhatsApp</span>
          </a>
          <Button
            variant="secondary"
            size="md"
            onClick={() => setSubmittedData(null)}
            className="w-full sm:w-auto"
          >
            Book Another Slot
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_url">Website</label>
        <input
          id="website_url"
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      {prefill?.level && (
        <div className="rounded-xl bg-[#0B0B0D] hairline-border px-4 py-2.5 text-xs text-[#9A9A9F]">
          Planner level attached:{' '}
          <span className="font-semibold text-[#C8A45C]">{prefill.level}</span>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-xl bg-amber-500/10 border border-amber-500/30 px-4 py-3 text-xs sm:text-sm text-[#F5F1EA] flex items-start gap-2.5"
        >
          <AlertCircle className="h-4 w-4 text-[#C8A45C] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className={compact ? 'space-y-4' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <div>
          <label htmlFor="lead-name" className="block text-xs font-medium text-[#9A9A9F] mb-1.5">
            Full Name *
          </label>
          <input
            id="lead-name"
            type="text"
            required
            placeholder="e.g. Aarav Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl bg-[#0B0B0D] border border-white/12 px-4 py-3 text-sm text-[#F5F1EA] placeholder:text-[#9A9A9F]/50 focus:outline-2 focus:outline-[#C8A45C]"
          />
        </div>

        <div>
          <label htmlFor="lead-phone" className="block text-xs font-medium text-[#9A9A9F] mb-1.5">
            Mobile Number (10-digit India) *
          </label>
          <input
            id="lead-phone"
            type="tel"
            inputMode="numeric"
            required
            placeholder="e.g. 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl bg-[#0B0B0D] border border-white/12 px-4 py-3 text-sm text-[#F5F1EA] placeholder:text-[#9A9A9F]/50 tabular-nums focus:outline-2 focus:outline-[#C8A45C]"
          />
        </div>
      </div>

      <div className={compact ? 'space-y-4' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <div>
          <label htmlFor="lead-goal" className="block text-xs font-medium text-[#9A9A9F] mb-1.5">
            Fitness Goal
          </label>
          <select
            id="lead-goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="w-full rounded-xl bg-[#0B0B0D] border border-white/12 px-4 py-3 text-sm text-[#F5F1EA] focus:outline-2 focus:outline-[#C8A45C]"
          >
            {SITE_CONFIG.bookingOptions.goals.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="lead-slot" className="block text-xs font-medium text-[#9A9A9F] mb-1.5">
            Preferred Time Slot
          </label>
          <select
            id="lead-slot"
            value={preferredSlot}
            onChange={(e) => setPreferredSlot(e.target.value)}
            className="w-full rounded-xl bg-[#0B0B0D] border border-white/12 px-4 py-3 text-sm text-[#F5F1EA] focus:outline-2 focus:outline-[#C8A45C]"
          >
            {SITE_CONFIG.bookingOptions.timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="lead-message" className="block text-xs font-medium text-[#9A9A9F] mb-1.5">
          Optional Note (classes, blueprint request, or questions)
        </label>
        <textarea
          id="lead-message"
          rows={compact ? 2 : 3}
          placeholder="Tell us if you'd like a tour, Zumba/Yoga batch info, or trainer guidance..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl bg-[#0B0B0D] border border-white/12 px-4 py-3 text-sm text-[#F5F1EA] placeholder:text-[#9A9A9F]/50 focus:outline-2 focus:outline-[#C8A45C]"
        />
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        <span>{submitting ? 'Confirming...' : 'Book Free Trial & Open WhatsApp'}</span>
      </Button>

      <p className="text-[11px] text-[#9A9A9F] text-center">
        Open Mon–Sat 6:00 AM – 10:30 PM · Pushpanjali Heights, 100 Feet Road, Dayalbagh
      </p>
    </form>
  );
}
