// =============================================================================
// Yumme Momos — single source of truth for all editable content.
// Editable content lives in ./content.json and is managed through the local
// admin panel: run `npm run admin` (or `npm run dev` and open /admin).
// This module re-exports it with types so component imports stay unchanged.
// =============================================================================

import content from './content.json';

export type Product = {
  slug: string;
  name: string;
  veg: boolean;
  jain?: boolean;
  desc: string;
  featured?: boolean;
  /** Site-root path, e.g. /images/uploads/veg-momo.jpg (set via the admin panel) */
  image?: string;
};

export type Franchise = {
  city: string;
  state: string;
  partner: string;
  address: string;
  /** Dial value with country code, e.g. 919142081374. Blank → falls back to the head-office line. */
  phone?: string;
  /** Dial value with country code for WhatsApp. Blank → falls back to the franchise line. */
  whatsapp?: string;
  /** Site-root path, e.g. /images/uploads/durgapur.jpg (set via the admin panel) */
  image?: string;
};

export type Award = {
  title: string;
  by?: string;
  date?: string;
  iso?: string;
  /** Site-root path, e.g. /images/uploads/award-2024.jpg (set via the admin panel) */
  image?: string;
};

/** A landline / fixed support line. Dial value keeps the STD code, no spaces. */
export type Landline = {
  /** As printed on the site, e.g. 0657-2345678 */
  label: string;
  /** Dial value, digits only, e.g. 06572345678 */
  value: string;
  /** Staffed hours shown beside the number. */
  note?: string;
};

/**
 * One slide of the home-page "top target achievers" time-lapse.
 * Managed from the admin panel — add, reorder and photograph each achiever.
 */
export type Achiever = {
  name: string;
  /** What they achieved, e.g. "Highest monthly target — 1,240 boxes" */
  achievement?: string;
  /** When, e.g. "Mar 2026" — shown as the time-lapse caption. */
  period?: string;
  /**
   * Photos for this achiever, in the order they rotate. Site-root paths,
   * e.g. /images/uploads/achiever.jpg (set via the admin panel).
   */
  images?: string[];
  /**
   * Legacy single photo, kept so content saved before galleries existed
   * still renders. `photosOf()` folds it into the gallery list.
   */
  image?: string;
};

/**
 * Every photo for one achiever, oldest field last: the gallery if present,
 * otherwise the legacy single `image`. Blank entries are dropped so a
 * half-filled row in the admin panel never renders an empty frame.
 */
export const photosOf = (a: Achiever): string[] => {
  const list = Array.isArray(a.images) ? a.images : [];
  const all = list.length ? list : a.image ? [a.image] : [];
  return all.map((s) => (s || '').trim()).filter(Boolean);
};

export const site = content.site;
export const pillars = content.pillars;
export const products: Product[] = content.products;
export const awards: Award[] = content.awards;
/** Home-page time-lapse of the firm's highest target achievers. */
export const achievers: Achiever[] = content.achievers ?? [];
/**
 * Customer-support landline, or undefined when it hasn't been filled in.
 * The admin panel keeps blank boxes rather than dropping the key, so an
 * empty label/value counts as "not set" and the site hides the line entirely.
 */
const rawLandline = (content.site as { landline?: Partial<Landline> }).landline;
export const landline: Landline | undefined =
  rawLandline?.label?.trim() && rawLandline?.value?.trim()
    ? {
        label: rawLandline.label.trim(),
        value: rawLandline.value.replace(/[^\d+]/g, ''),
        note: rawLandline.note?.trim() || undefined,
      }
    : undefined;
export const videos = content.videos;
export const faqs = content.faqs;
export const franchise: Franchise[] = content.franchise;

// --- Navigation (structural — edit here, not in the admin panel) ---
export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'About', href: '/about' },
  { label: 'Franchise', href: '/franchise' },
  { label: 'Achievements', href: '/achievements' },
  { label: 'Contact', href: '/contact' },
];
