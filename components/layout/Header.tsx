"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useId } from "react";
import { present, reviews, site, type NavItem } from "@/lib/content";
import { phoneDisplay } from "@/lib/contact";
import { ContactLink } from "@/components/layout/EmergencyBar";
import { PhoneGlyph } from "@/components/ui/ContactButtons";
import { NavDrawer, isActiveHref } from "@/components/layout/NavDrawer";

/*
 * Site header (task 2.11): the top edge of a ring binder.
 *  - business name as an ink stamp → home (falls back to the tagline)
 *  - md+: index tabs from site.nav (active tab: petrol, taller, aria-current)
 *         and the phone number (Heebo 700, LTR, tracked tel: link)
 *  - below md: "תפריט" button that opens NavDrawer
 * "ביקורות" is dropped from the nav while reviews.json is empty (the
 * section is hidden then).
 */

/** site.nav without items whose target is hidden or whose data is missing. */
export const headerNav: NavItem[] = site.nav.filter(
  (item) =>
    present(item.label) &&
    present(item.href) &&
    !(item.href.includes("#reviews") && reviews.length === 0),
);

const stampName = present(site.businessName);
const stampTitle = stampName ?? present(site.tagline);

/* A row of binder rings along the top edge (decorative). */
function BinderRings() {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-x-0 top-0 h-3 w-full"
    >
      <defs>
        <pattern id={id} width="112" height="12" patternUnits="userSpaceOnUse">
          {/* a punched hole with the binder ring passing through it */}
          <circle cx="56" cy="7" r="4" className="fill-paper stroke-ink" strokeWidth="1.5" />
          <path d="M56 0v7" className="stroke-ink-soft" strokeWidth="3.5" strokeLinecap="round" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/* Business name as a rubber stamp. Speckles = worn ink. */
function Stamp() {
  if (!stampTitle) return null;
  return (
    <Link
      href="/"
      className="relative inline-flex shrink-0 -rotate-tilt-1 flex-col items-start rule-thick border-signal bg-paper-2 px-3 py-1 text-signal no-underline transition-transform duration-hover ease-paper hover:rotate-0"
    >
      <span className="font-display text-xl leading-display font-bold md:text-2xl">
        {stampTitle}
      </span>
      {stampName && present(site.tagline) && (
        <span className="font-label text-xs leading-tight text-ink">{site.tagline}</span>
      )}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 100 40"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 size-full"
      >
        <g className="fill-paper-2">
          <circle cx="12" cy="9" r="1.4" />
          <circle cx="47" cy="31" r="1.1" />
          <circle cx="71" cy="12" r="1.6" />
          <circle cx="88" cy="27" r="1" />
          <circle cx="29" cy="22" r="0.9" />
        </g>
      </svg>
    </Link>
  );
}

type NavTabsProps = { items: NavItem[]; pathname: string | null };

/** Desktop index tabs. Also rendered statically in /styleguide. */
export function NavTabs({ items, pathname }: NavTabsProps) {
  return (
    <ul className="flex items-end gap-1 lg:gap-2">
      {items.map((item, i) => {
        const active = isActiveHref(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-touch flex-col items-start rounded-t-paper rule-t rule-s rule-e px-3 pb-2 no-underline transition-transform duration-hover ease-paper lg:px-4 ${
                active
                  ? "bg-petrol pt-4 text-white shadow-lift-2"
                  : "bg-paper pt-2 text-ink shadow-lift-1 hover:-translate-y-1"
              }`}
            >
              <span className="font-label text-xs tracking-label" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-xl leading-display">{item.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function HeaderNav({ pathname }: { pathname: string | null }) {
  return (
    <>
      <nav aria-label="ראשי" className="hidden self-end md:block">
        <NavTabs items={headerNav} pathname={pathname} />
      </nav>
      <NavDrawer items={headerNav} pathname={pathname} title={stampTitle} />
    </>
  );
}

function HeaderNavWithPath() {
  return <HeaderNav pathname={usePathname()} />;
}

export function Header() {
  const phone = phoneDisplay();
  return (
    <header className="relative z-header rule-b bg-paper-2">
      <BinderRings />
      <div className="mx-auto flex min-h-header max-w-content items-center justify-between gap-4 px-gutter pt-4 pb-2 md:items-end md:gap-5 md:pt-5 md:pb-0">
        <div className="md:pb-3">
          <Stamp />
        </div>

        <Suspense fallback={<HeaderNav pathname={null} />}>
          <HeaderNavWithPath />
        </Suspense>

        {phone && (
          <ContactLink
            kind="call"
            source="header"
            className="group hidden shrink-0 flex-col items-end pb-3 text-ink no-underline md:flex"
          >
            <span className="flex items-center gap-1 font-label text-xs tracking-label text-ink-soft">
              <PhoneGlyph className="size-4" />
              חייג עכשיו
            </span>
            <span
              dir="ltr"
              className="font-body text-xl leading-tight font-bold underline decoration-transparent group-hover:decoration-signal"
            >
              {phone}
            </span>
          </ContactLink>
        )}
      </div>
    </header>
  );
}
