import { SITE_CONFIG } from '../data/site';

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encoded}`;
}

export function buildTrialWhatsAppMessage(params: {
  name?: string;
  phone?: string;
  goal?: string;
  preferredSlot?: string;
  message?: string;
}): string {
  const lines = ['Hi Fitless 2 Fitness team, I would like to book a Free Trial in Dayalbagh.'];
  if (params.name) lines.push(`Name: ${params.name}`);
  if (params.phone) lines.push(`Phone: ${params.phone}`);
  if (params.goal) lines.push(`Goal: ${params.goal}`);
  if (params.preferredSlot) lines.push(`Preferred Time: ${params.preferredSlot}`);
  if (params.message) lines.push(`Note: ${params.message}`);
  return lines.join('\n');
}
