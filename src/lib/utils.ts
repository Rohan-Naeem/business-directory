import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { BusinessHour } from './types';
import { BUSINESS_LOGOS } from './data/business-logos';
import { BUSINESS_COVERS, BUSINESS_BUILDING_PHOTOS } from './data/business-covers';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  try {
    const d = new Date(dateString);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateString;
  }
}

export function formatTime(timeStr?: string): string {
  if (!timeStr) return '';
  const [hours, minutes] = timeStr.split(':');
  const h = parseInt(hours, 10);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const displayH = h % 12 || 12;
  return `${displayH}:${minutes} ${ampm}`;
}

export interface BusinessOpenStatus {
  isOpen: boolean;
  message: string;
  nextChange?: string;
}

// IANA timezones for the directory's 30 cities (Day 5: badge must use the
// business's own timezone, never the server's local time).
const US_CITY_TIMEZONES: Record<string, string> = {
  'cty-us-la': 'America/Los_Angeles',
  'cty-us-sf': 'America/Los_Angeles',
  'cty-us-sd': 'America/Los_Angeles',
  'cty-us-sea': 'America/Los_Angeles',
  'cty-us-nyc': 'America/New_York',
  'cty-us-buf': 'America/New_York',
  'cty-us-hou': 'America/Chicago',
  'cty-us-aus': 'America/Chicago',
  'cty-us-dal': 'America/Chicago',
  'cty-us-chi': 'America/Chicago',
};

export function getBusinessTimezone(business: { city_id?: string; country_id?: string }): string | undefined {
  if (business.city_id && US_CITY_TIMEZONES[business.city_id]) {
    return US_CITY_TIMEZONES[business.city_id];
  }
  if (business.city_id?.startsWith('cty-pk-')) return 'Asia/Karachi';
  if (business.city_id?.startsWith('cty-gb-')) return 'Europe/London';
  if (business.country_id === 'cnt-pk') return 'Asia/Karachi';
  if (business.country_id === 'cnt-gb') return 'Europe/London';
  if (business.country_id === 'cnt-us') return 'America/New_York';
  return undefined;
}

// Current day-of-week (0 = Sunday) and minutes since midnight, in the given
// IANA timezone. Falls back to the server's local time when no zone is given.
export function getNowInTimezone(timeZone?: string): { day: number; minutes: number } {
  const now = new Date();
  if (!timeZone) {
    return { day: now.getDay(), minutes: now.getHours() * 60 + now.getMinutes() };
  }
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(now);
  const get = (type: string) => parts.find(p => p.type === type)?.value;
  const dayMap: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const weekday = get('weekday') || 'Sun';
  // hour12:false can return 24 for midnight — wrap it.
  const hour = parseInt(get('hour') || '0', 10) % 24;
  const minute = parseInt(get('minute') || '0', 10);
  return { day: dayMap[weekday] ?? now.getDay(), minutes: hour * 60 + minute };
}

export function checkBusinessOpenStatus(hours?: BusinessHour[], timeZone?: string): BusinessOpenStatus {
  if (!hours || hours.length === 0) {
    return { isOpen: false, message: 'Hours not specified' };
  }

  const { day: currentDay, minutes: currentTimeMinutes } = getNowInTimezone(timeZone);

  const todaySchedule = hours.find(h => h.day_of_week === currentDay);

  if (!todaySchedule || todaySchedule.is_closed) {
    return { isOpen: false, message: 'Closed Today' };
  }

  const [openH, openM] = todaySchedule.opens_at.split(':').map(Number);
  const [closeH, closeM] = todaySchedule.closes_at.split(':').map(Number);

  const openTimeMinutes = openH * 60 + openM;
  const closeTimeMinutes = closeH * 60 + closeM;

  if (currentTimeMinutes >= openTimeMinutes && currentTimeMinutes < closeTimeMinutes) {
    return {
      isOpen: true,
      message: `Open Now (until ${formatTime(todaySchedule.closes_at)})`,
    };
  } else if (currentTimeMinutes < openTimeMinutes) {
    return {
      isOpen: false,
      message: `Closed (Opens at ${formatTime(todaySchedule.opens_at)})`,
    };
  } else {
    return {
      isOpen: false,
      message: 'Closed for today',
    };
  }
}

export function getCategoryIconName(categorySlug: string): string {
  const map: Record<string, string> = {
    'it-software': 'Laptop',
    'healthcare': 'Stethoscope',
    'banking-finance': 'Building2',
    'construction-real-estate': 'HardHat',
    'restaurants-food': 'UtensilsCrossed',
    'legal-services': 'Scale',
    'education': 'GraduationCap',
    'hotels-travel': 'Hotel',
    'automotive': 'Car',
    'manufacturing': 'Factory',
    'shopping-retail': 'ShoppingBag',
    'home-services': 'Wrench',
  };
  return map[categorySlug] || 'Building2';
}

export function truncateText(text: string, maxLength: number): string {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

/**
 * The business's own logo, from its official website domain via Google's
 * favicon service (128px PNG). Returns null when the listing has no website,
 * so the caller keeps the category-icon placeholder. Nothing is invented:
 * the image is the domain's own published favicon/logo. Pure function —
 * safe to call from server components.
 */
export function getBusinessLogoUrl(business: { website?: string }): string | null {
  const site = (business.website || '').trim();
  if (!site) return null;
  try {
    const host = new URL(site.startsWith('http') ? site : `https://${site}`).hostname.toLowerCase();
    if (!host || !host.includes('.')) return null;
    // Real 180px logo published by the business itself (verified 3 Dec 2026).
    const bare = host.replace(/^www\./, '');
    const realLogo = BUSINESS_LOGOS[host] || BUSINESS_LOGOS[bare] || BUSINESS_LOGOS[`www.${bare}`];
    if (realLogo) return realLogo;
    // Fallback: the business's favicon via Google's favicon service.
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(bare)}&sz=128`;
  } catch {
    return null;
  }
}

/**
 * Cover photo for a business card / business page. Priority: a real photo OF
 * the place (verified Wikimedia photo, by slug) first, then the business's own
 * og:image banner (by website domain). Returns null when neither exists — the
 * caller then shows the logo tile instead. Never a stock or guessed photo.
 */
export function getBusinessCoverUrl(business: { slug: string; website?: string }): string | null {
  const photo = BUSINESS_BUILDING_PHOTOS[business.slug];
  if (photo) return photo;
  const site = (business.website || '').trim();
  if (!site) return null;
  try {
    const host = new URL(site.startsWith('http') ? site : `https://${site}`).hostname.toLowerCase();
    if (!host || !host.includes('.')) return null;
    const bare = host.replace(/^www\./, '');
    return BUSINESS_COVERS[host] || BUSINESS_COVERS[bare] || BUSINESS_COVERS[`www.${bare}`] || null;
  } catch {
    return null;
  }
}

/** Two-letter initials from a business name, e.g. "Shaukat Khanum" -> "SK". */
export function getBusinessInitials(name: string): string {
  const stop = new Set(['the', 'and', 'of', 'for', 'a', 'an', '&']);
  const words = (name || '')
    .replace(/[^A-Za-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w && !stop.has(w.toLowerCase()));
  if (words.length === 0) return 'B';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}
