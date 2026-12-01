import { WeddingEvent } from '../config/weddingConfig';

export interface RsvpFormState {
  guestName: string;
  mobileNumber: string;
  attending: 'yes' | 'no' | '';
  guestCount: number;
  events: string[];
  wishes: string;
}

export function isPlaceholderValue(value: string | undefined | null): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  return trimmed.length === 0 || (trimmed.startsWith('[') && trimmed.endsWith(']'));
}

export function getCoupleInitials(
  brideName: string,
  groomName: string,
  custom?: { bride?: string; groom?: string }
): { left: string; right: string; combined: string } {
  const extractInitial = (name: string, fallback: string) => {
    if (isPlaceholderValue(name)) return fallback;
    const match = name.trim().match(/[A-Za-z\u0900-\u097F]/);
    return match ? match[0].toUpperCase() : fallback;
  };

  const left = custom?.bride?.trim() || extractInitial(brideName, 'B');
  const right = custom?.groom?.trim() || extractInitial(groomName, 'G');
  return {
    left,
    right,
    combined: `${left} & ${right}`,
  };
}

export function resolveMapsUrl(
  mapsUrl: string,
  venueName: string,
  venueAddress: string
): string {
  if (!isPlaceholderValue(mapsUrl) && /^https?:\/\//i.test(mapsUrl.trim())) {
    return mapsUrl.trim();
  }
  const parts = [venueName, venueAddress].filter((p) => !isPlaceholderValue(p));
  if (parts.length > 0) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(parts.join(', '))}`;
  }
  return 'https://www.google.com/maps';
}

function formatIcsDateUTC(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    date.getUTCFullYear().toString() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    'T' +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    'Z'
  );
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function downloadEventIcs(event: WeddingEvent, coupleLabel: string): void {
  const parseKolkataIso = (iso?: string): Date | null => {
    if (!iso || isPlaceholderValue(iso)) return null;
    const normalized = /[Z+-]\d{2}:?\d{2}$/.test(iso.trim())
      ? iso.trim()
      : `${iso.trim()}+05:30`;
    const parsed = new Date(normalized);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  };

  const startDate =
    parseKolkataIso(event.isoStart) ??
    new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  const endDate =
    parseKolkataIso(event.isoEnd) ??
    new Date(startDate.getTime() + 3 * 60 * 60 * 1000);

  const now = new Date();
  const uid = `${event.id}-${now.getTime()}@royal-indian-wedding`;
  const locationParts = [event.venue, event.address].filter(Boolean).join(', ');
  const description = [
    `${event.name} — Celebrating ${coupleLabel}`,
    `Date: ${event.date} | Time: ${event.time}`,
    `Dress Code: ${event.dressCode}`,
    event.description,
    !isPlaceholderValue(event.mapsUrl) ? `Directions: ${event.mapsUrl}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Indian Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${formatIcsDateUTC(now)}`,
    `DTSTART:${formatIcsDateUTC(startDate)}`,
    `DTEND:${formatIcsDateUTC(endDate)}`,
    `SUMMARY:${escapeIcsText(`${event.name} - ${coupleLabel}`)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(locationParts)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}-wedding-event.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function buildWhatsAppUrl(
  whatsappNumber: string,
  form: RsvpFormState,
  coupleLabel: string
): { url: string; hasConfiguredNumber: boolean } {
  const digitsOnly = isPlaceholderValue(whatsappNumber)
    ? ''
    : whatsappNumber.replace(/\D/g, '');

  const attendanceLabel =
    form.attending === 'yes'
      ? 'Joyfully Attending'
      : form.attending === 'no'
        ? 'Regretfully Unable to Attend'
        : 'Pending';

  const eventsList =
    form.events.length > 0 ? form.events.join(', ') : 'Not specified';

  const lines = [
    `Namaste! Wedding RSVP for ${coupleLabel}`,
    '',
    `Guest Name: ${form.guestName.trim()}`,
    `Mobile Number: ${form.mobileNumber.trim()}`,
    `Response: ${attendanceLabel}`,
    ...(form.attending === 'yes'
      ? [`Number of Guests: ${form.guestCount}`, `Events Attending: ${eventsList}`]
      : []),
    ...(form.wishes.trim() ? [`Blessings & Wishes: "${form.wishes.trim()}"`] : []),
  ];

  const encoded = encodeURIComponent(lines.join('\n'));
  const base = digitsOnly ? `https://wa.me/${digitsOnly}` : 'https://wa.me/';
  return {
    url: `${base}?text=${encoded}`,
    hasConfiguredNumber: digitsOnly.length >= 7,
  };
}

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isStarted: boolean;
  isPreview: boolean;
}

export function computeKolkataCountdown(
  weddingDateTimeISO: string,
  previewTargetMs: number
): CountdownState {
  let targetMs = previewTargetMs;
  let isPreview = true;

  if (!isPlaceholderValue(weddingDateTimeISO)) {
    const trimmed = weddingDateTimeISO.trim();
    const withTz = /[Z+-]\d{2}:?\d{2}$/.test(trimmed)
      ? trimmed
      : `${trimmed}+05:30`;
    const parsed = Date.parse(withTz);
    if (!Number.isNaN(parsed)) {
      targetMs = parsed;
      isPreview = false;
    }
  }

  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isStarted: true,
      isPreview,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isStarted: false,
    isPreview,
  };
}
