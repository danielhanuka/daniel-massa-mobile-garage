/*
 * Typed access to content/*.json.
 *
 * Import data from here, never from the JSON files directly:
 *   import { site, services, faq, gallery, reviews, present } from "@/lib/content";
 *
 * Missing data: any string that is empty or starts with "[למלא" is a
 * placeholder for information Daniel has not supplied yet. It must never be
 * shown. Use present(value) and hide the element when it returns null.
 */

import siteJson from "@/content/site.json";
import servicesJson from "@/content/services.json";
import faqJson from "@/content/faq.json";
import galleryJson from "@/content/gallery.json";
import reviewsJson from "@/content/reviews.json";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type NavItem = { label: string; href: string };

export type OpeningHours = {
  /** schema.org day names, e.g. ["Sunday", "Monday"] */
  days: string[];
  /** "HH:MM" */
  opens: string;
  closes: string;
};

export type Site = {
  businessName: string;
  tagline: string;
  owner: string;
  ownerTitle: string;
  /** Local display format, e.g. "050-0000000" */
  phoneDisplay: string;
  /** E.164 with +, e.g. "+972500000000" */
  phoneE164: string;
  /** E.164 digits without +, e.g. "972500000000" */
  whatsappE164: string;
  email: string;
  serviceArea: string;
  serviceAreaList: string[];
  hours: string;
  openingHours: OpeningHours[];
  domain: string;
  social: {
    googleBusiness: string;
    googleReviewLink: string;
    instagram: string;
    facebook: string;
    facebookSecondary?: string;
    tiktok: string;
  };
  /** Appended to every prepared WhatsApp message. */
  whatsappSuffix: string;
  nav: NavItem[];
};

export type ServiceSlug =
  | "battery"
  | "mobile-garage"
  | "puncture"
  | "wheel-change"
  | "diagnostics"
  | "electrical"
  | "immobilizer"
  | "wrong-fuel"
  | "roadside-rescue";

export type Service = {
  slug: ServiceSlug;
  /** Two-digit job-card number, "01" … "09" */
  number: string;
  title: string;
  featured: boolean;
  cardLine: string;
  intro: string;
  signs: string[];
  steps: string[];
  untilArrival: string;
  /** Label in the "מה קרה?" picker; null = not in the picker. */
  pickerLabel: string | null;
  whatsappText: string;
  related: ServiceSlug[];
};

export type FaqItem = { q: string; a: string };

export type GalleryCategory = "cars" | "motorcycles" | "classics" | "field";

export type GalleryItem = {
  type: "photo" | "loop";
  /** Path under public/, e.g. "media/photos-color/car-01.jpg". Use mediaSrc() for the URL. */
  src: string;
  /** Optional black-and-white version for the colour reveal. */
  bw?: string | null;
  /** Poster image for loops. */
  poster?: string | null;
  category: GalleryCategory;
  model: string;
  year: string;
  work: string;
  alt: string;
  featured: boolean;
};

export type Review = {
  text: string;
  name: string;
  city: string;
  service: ServiceSlug;
  /** "YYYY-MM" */
  date: string;
  source: "google" | "whatsapp" | "other";
  style: "note" | "receipt" | "photo";
  /** Only for style "photo"; path under public/. */
  image?: string;
};

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

// JSON imports widen literals (slugs, enums) to string, so the files are cast
// to their types here. Keep the types above in sync when a JSON shape changes.
export const site: Site = siteJson as Site;
export const services: Service[] = servicesJson as Service[];
export const faq: FaqItem[] = faqJson satisfies FaqItem[];
export const gallery: GalleryItem[] = galleryJson.items as GalleryItem[];
export const reviews: Review[] = reviewsJson as Review[];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/** Services shown as tabs in the "מה קרה?" picker, in file order. */
export const pickerServices = services.filter(
  (s): s is Service & { pickerLabel: string } => s.pickerLabel !== null,
);

/* ------------------------------------------------------------------ */
/* Missing-data helpers                                                */
/* ------------------------------------------------------------------ */

export const MISSING_MARKER = "[למלא";

/** True for null/undefined, empty/whitespace strings and "[למלא…" placeholders. */
export function isMissing(value: string | null | undefined): boolean {
  if (value == null) return true;
  const v = value.trim();
  return v === "" || v.startsWith(MISSING_MARKER);
}

/** The value if it is real data, otherwise null. Render nothing on null. */
export function present(value: string | null | undefined): string | null {
  return value == null || isMissing(value) ? null : value.trim();
}

/**
 * True if the text contains a placeholder anywhere (e.g. a FAQ answer that
 * starts with real text but embeds "[למלא: …]"). Use to hide whole items.
 */
export function containsMissing(value: string | null | undefined): boolean {
  return value == null || value.trim() === "" || value.includes(MISSING_MARKER);
}

/** FAQ items whose question and answer are complete (no placeholders). */
export const completeFaq = faq.filter(
  (item) => !containsMissing(item.q) && !containsMissing(item.a),
);

/** Public URL for a media path stored in JSON ("media/x.jpg" → "/media/x.jpg"). */
export function mediaSrc(path: string): string {
  return path.startsWith("/") ? path : `/${path}`;
}

/* ------------------------------------------------------------------ */
/* Service pages (task 4.2): full content for /services/[slug]          */
/* Built on services.json; adds the longer text for each service page. */
/* ------------------------------------------------------------------ */

import servicePagesJson from "@/content/service-pages.json";

export type ServicePage = {
  slug: ServiceSlug;
  /** Page h1: carries the main search phrase (docs/07-seo.md). */
  h1: string;
  /** <title> without the business name (the layout template adds it). */
  seoTitle: string;
  metaDescription: string;
  /** Fuller explanation; the first paragraph carries the main phrase. */
  explanation: string[];
  /** Short paragraph introducing the signs list. */
  signsNote: string;
  /** One paragraph per entry of service.steps, same order. */
  stepDetails: string[];
  /** Extra safety tips, shown after service.untilArrival. */
  safety: string[];
  /** 2–3 service-specific questions. */
  faq: FaqItem[];
};

export const servicePages: ServicePage[] = servicePagesJson as ServicePage[];

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((p) => p.slug === slug);
}
