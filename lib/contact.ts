/*
 * Call / WhatsApp links built from content/site.json.
 *
 * Every helper returns null when the number is missing ("[למלא…" or empty).
 * Callers MUST hide the element on null — never render a dead link:
 *
 *   const href = telHref();
 *   if (!href) return null;
 *   return <a href={href}>…<span dir="ltr">{phoneDisplay()}</span></a>;
 *
 * DEV-ONLY FALLBACK: when NEXT_PUBLIC_DEV_PLACEHOLDER_CONTACT === "1" (set in
 * .env.development, so only `npm run dev` has it) the helpers use an obviously
 * fake number so the UI can be built and tested before Daniel's real number
 * is in site.json. Production builds never load .env.development, so without
 * a real number the call/WhatsApp elements are hidden there.
 */

import { present, site } from "@/lib/content";

export const DEV_PLACEHOLDER_CONTACT = {
  phoneDisplay: "050-0000000",
  phoneE164: "+972500000000",
  whatsappE164: "972500000000",
} as const;

/** True when the dev-only fake number is in effect (never in production). */
export function usingDevPlaceholderContact(): boolean {
  // Must stay a literal `process.env.NEXT_PUBLIC_…` read so Next inlines it.
  return process.env.NEXT_PUBLIC_DEV_PLACEHOLDER_CONTACT === "1";
}

function pick(value: string, key: keyof typeof DEV_PLACEHOLDER_CONTACT): string | null {
  const real = present(value);
  if (real) return real;
  return usingDevPlaceholderContact() ? DEV_PLACEHOLDER_CONTACT[key] : null;
}

/** "tel:+972…" or null. */
export function telHref(): string | null {
  const e164 = pick(site.phoneE164, "phoneE164");
  if (!e164) return null;
  const normalized = e164.replace(/[^\d+]/g, "");
  return /^\+\d{8,15}$/.test(normalized) ? `tel:${normalized}` : null;
}

/**
 * "https://wa.me/972…" or null.
 * With `text`, adds ?text=<text + " " + site.whatsappSuffix> (URL-encoded).
 * Without `text`, opens an empty chat.
 */
export function whatsappHref(text?: string): string | null {
  const raw = pick(site.whatsappE164, "whatsappE164");
  if (!raw) return null;
  const digits = raw.replace(/\D/g, "");
  if (!/^\d{8,15}$/.test(digits)) return null;

  const base = `https://wa.me/${digits}`;
  const message = present(text);
  if (!message) return base;

  const suffix = present(site.whatsappSuffix);
  const full = suffix ? `${message} ${suffix}` : message;
  return `${base}?text=${encodeURIComponent(full)}`;
}

/** Display form of the phone ("050-…") or null. Render inside dir="ltr". */
export function phoneDisplay(): string | null {
  return pick(site.phoneDisplay, "phoneDisplay");
}
