import { SITE_CONFIG } from '../data/site';

export interface LiveHoursStatus {
  isOpen: boolean;
  label: string;
  detail: string;
}

/**
 * Computes real-time open/closed status for Dayalbagh, Agra (Asia/Kolkata, IST)
 * based on Mon–Sat 6:00 AM – 10:30 PM, Sunday closed.
 */
export function getLiveGymStatus(now: Date = new Date()): LiveHoursStatus {
  // Convert to IST reliably regardless of visitor browser timezone
  const istParts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(now);

  const weekdayStr = istParts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hour = Number(istParts.find((p) => p.type === 'hour')?.value ?? '12');
  const minute = Number(istParts.find((p) => p.type === 'minute')?.value ?? '0');

  const isSunday = weekdayStr === 'Sun';
  const minutesSinceMidnight = hour * 60 + minute;
  const openMinutes = SITE_CONFIG.hours.openHour24 * 60 + SITE_CONFIG.hours.openMinute; // 360 (6:00 AM)
  const closeMinutes = SITE_CONFIG.hours.closeHour24 * 60 + SITE_CONFIG.hours.closeMinute; // 1350 (10:30 PM)

  if (isSunday) {
    return {
      isOpen: false,
      label: 'Closed today (Sunday)',
      detail: 'Opens Monday at 6:00 AM IST',
    };
  }

  if (minutesSinceMidnight >= openMinutes && minutesSinceMidnight < closeMinutes) {
    const minsRemaining = closeMinutes - minutesSinceMidnight;
    if (minsRemaining <= 60) {
      return {
        isOpen: true,
        label: `Open now · Closes in ${minsRemaining} min`,
        detail: 'Mon–Sat 6:00 AM – 10:30 PM',
      };
    }
    return {
      isOpen: true,
      label: 'Open today until 10:30 PM',
      detail: 'Mon–Sat 6:00 AM – 10:30 PM',
    };
  }

  if (minutesSinceMidnight < openMinutes) {
    return {
      isOpen: false,
      label: 'Opens today at 6:00 AM',
      detail: 'Hours: 6:00 AM – 10:30 PM',
    };
  }

  // After 10:30 PM
  const nextDayText = weekdayStr === 'Sat' ? 'Opens Monday at 6:00 AM' : 'Opens tomorrow at 6:00 AM';
  return {
    isOpen: false,
    label: `Closed for today · ${nextDayText}`,
    detail: 'Mon–Sat 6:00 AM – 10:30 PM',
  };
}
