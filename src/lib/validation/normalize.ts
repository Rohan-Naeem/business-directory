// Pure, dependency-free helpers for business submission validation.
// These run on the server (API route + repository) and are also unit-tested
// directly. They never invent data: they only normalise what was submitted
// so that trivial formatting differences cannot hide a duplicate.

const LEGAL_SUFFIXES = new Set([
  'llc', 'llp', 'inc', 'ltd', 'pvt', 'pte', 'co', 'company', 'corp',
  'corporation', 'group', 'holdings', 'plc', 'lp', 'llp', 'srl', 'gmbh',
]);

const ADDRESS_ABBR: Record<string, string> = {
  st: 'street',
  ave: 'avenue',
  av: 'avenue',
  rd: 'road',
  ste: 'suite',
  blvd: 'boulevard',
  apt: 'apartment',
  fl: 'floor',
  ln: 'lane',
  dr: 'drive',
  ct: 'court',
  pl: 'place',
  hwy: 'highway',
  pkwy: 'parkway',
  sq: 'square',
  e: 'east',
  w: 'west',
  n: 'north',
  s: 'south',
};

/** Trim, strip control characters / null bytes, collapse whitespace. */
export function sanitizeText(value: string): string {
  return (value || '')
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Lowercase, strip punctuation, drop legal suffixes, collapse spaces. */
export function normalizeName(name: string): string {
  const cleaned = sanitizeText(name)
    .toLowerCase()
    .replace(/[''.]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .filter((w) => !LEGAL_SUFFIXES.has(w));
  return cleaned.join(' ');
}

export function normalizeEmail(email: string): string {
  return sanitizeText(email).toLowerCase();
}

const COUNTRY_DIAL: Record<string, string> = {
  pk: '92',
  pakistan: '92',
  us: '1',
  usa: '1',
  'united-states': '1',
  gb: '44',
  uk: '44',
  'united-kingdom': '44',
};

/** Map an internal country id ('cnt-pk') or slug to the dial-key ('pk'). */
export function countryKeyFromId(countryId?: string): string {
  if (!countryId) return '';
  const key = countryId.toLowerCase();
  if (key === 'cnt-pk' || key === 'pakistan' || key === 'pk') return 'pk';
  if (key === 'cnt-us' || key === 'usa' || key === 'us') return 'us';
  if (key === 'cnt-gb' || key === 'uk' || key === 'gb') return 'gb';
  return key;
}

/**
 * Digits only, then strip the country dial code or a leading trunk 0 so
 * "+92 300 1234567", "0300 1234567" and "923001234567" all compare equal.
 * Falls back to digits-only when the country is unknown.
 */
export function normalizePhone(phone: string, countryKey?: string): string {
  const digits = (phone || '').replace(/\D/g, '');
  if (!digits) return '';
  const dial = countryKey ? COUNTRY_DIAL[countryKey.toLowerCase()] : undefined;
  if (dial && digits.startsWith(dial) && digits.length > dial.length + 6) {
    return digits.slice(dial.length);
  }
  if (digits.startsWith('0') && digits.length > 7) return digits.slice(1);
  if (digits.length === 11 && digits.startsWith('1')) return digits.slice(1);
  return digits;
}

/** Lowercase, expand abbreviations, strip punctuation, collapse spaces. */
export function normalizeAddress(address: string): string {
  return sanitizeText(address)
    .toLowerCase()
    .replace(/[''.#]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => ADDRESS_ABBR[w] || w)
    .join(' ');
}

export interface ComparableBusiness {
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  city_id?: string;
  country_id?: string;
  country_slug?: string;
}

/** Street number + street name tokens, for the "same building" signal. */
export function addressStreetKey(address: string): string {
  const norm = normalizeAddress(address);
  const tokens = norm.split(' ');
  const number = tokens.find((t) => /^\d+[a-z]?$/.test(t)) || '';
  const street = tokens.filter((t) => !/^\d+[a-z]?$/.test(t)).slice(0, 2).join(' ');
  return `${number} ${street}`.trim();
}

/**
 * STRONG duplicate: same business re-registering.
 * - same normalised name in the same city, OR
 * - same normalised email + same normalised name, OR
 * - same normalised phone + same normalised name, OR
 * - same normalised email + same normalised phone together.
 * A strong match is blocked outright (no new record).
 */
export function isStrongDuplicate(a: ComparableBusiness, b: ComparableBusiness): boolean {
  const nameA = normalizeName(a.name);
  const nameB = normalizeName(b.name);
  if (!nameA || !nameB) return false;
  const emailA = normalizeEmail(a.email || '');
  const emailB = normalizeEmail(b.email || '');
  const phoneA = normalizePhone(a.phone || '', a.country_slug || a.country_id);
  const phoneB = normalizePhone(b.phone || '', b.country_slug || b.country_id);
  const sameName = nameA === nameB;
  const sameCity = !!a.city_id && a.city_id === b.city_id;
  const sameEmail = !!emailA && emailA === emailB;
  const samePhone = !!phoneA && phoneA === phoneB;
  if (sameName && sameCity) return true;
  if (sameName && sameEmail) return true;
  if (sameName && samePhone) return true;
  if (sameEmail && samePhone) return true;
  return false;
}

/**
 * POSSIBLE duplicate: needs a human to decide. Never auto-blocks.
 * - same normalised name in a different city (could be a new branch), OR
 * - same email alone / same phone alone (shared inbox / switchboard), OR
 * - same street address in the same city with a different name (a building
 *   can hold many unrelated businesses).
 */
export function isPossibleDuplicate(a: ComparableBusiness, b: ComparableBusiness): boolean {
  const nameA = normalizeName(a.name);
  const nameB = normalizeName(b.name);
  if (!nameA || !nameB) return false;
  const emailA = normalizeEmail(a.email || '');
  const emailB = normalizeEmail(b.email || '');
  const phoneA = normalizePhone(a.phone || '', a.country_slug || a.country_id);
  const phoneB = normalizePhone(b.phone || '', b.country_slug || b.country_id);
  const sameName = nameA === nameB;
  const sameCity = !!a.city_id && a.city_id === b.city_id;
  const sameEmail = !!emailA && emailA === emailB;
  const samePhone = !!phoneA && phoneA === phoneB;
  if (sameName && !sameCity) return true;
  if (sameEmail || samePhone) return true;
  const addrA = normalizeAddress(a.address || '');
  const addrB = normalizeAddress(b.address || '');
  if (addrA && addrA === addrB && sameCity) return true;
  const streetA = addressStreetKey(a.address || '');
  const streetB = addressStreetKey(b.address || '');
  if (streetA && streetA === streetB && sameCity) return true;
  return false;
}

/** Which fields matched, for the admin review screen. */
export function matchedFields(a: ComparableBusiness, b: ComparableBusiness): string[] {
  const out: string[] = [];
  if (normalizeName(a.name) === normalizeName(b.name) && normalizeName(a.name)) out.push('name');
  if (normalizeEmail(a.email || '') && normalizeEmail(a.email || '') === normalizeEmail(b.email || '')) out.push('email');
  if (normalizePhone(a.phone || '', a.country_slug || a.country_id) &&
      normalizePhone(a.phone || '', a.country_slug || a.country_id) === normalizePhone(b.phone || '', b.country_slug || b.country_id)) out.push('phone');
  const addrA = normalizeAddress(a.address || '');
  if (addrA && addrA === normalizeAddress(b.address || '')) out.push('address');
  return out;
}
