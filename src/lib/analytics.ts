declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export type AnalyticsEventName =
  | 'cta_book_trial_click'
  | 'whatsapp_click'
  | 'call_click'
  | 'directions_click'
  | 'lead_form_submit'
  | 'ai_coach_generate'
  | 'plan_cycle_change'
  | 'timetable_reserve_click'
  | 'calculator_used';

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;

  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
    if (typeof window.fbq === 'function') {
      window.fbq('trackCustom', eventName, params);
    }
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...params });
    }
  } catch {
    // Non-blocking analytics hook
  }
}
