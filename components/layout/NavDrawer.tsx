"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { present, reviews, site, type NavItem } from "@/lib/content";
import { CallButton, WhatsAppButton } from "@/components/ui/ContactButtons";

/*
 * Mobile navigation (task 2.11): a "תפריט" button that opens a full-screen
 * binder drawer of index tabs.
 *
 * Native <dialog> + showModal(): the rest of the page is inert (focus stays
 * inside), Esc closes, and focus is returned to the trigger. While open the
 * page does not scroll. Closes on navigation and when the viewport grows to
 * `md` (the desktop tabs take over there).
 *
 * Motion: the dialog fades in; the tabs slide out of the binder spine one by
 * one (transform, staggered). Reduced motion: opacity only.
 */

/**
 * site.nav without items whose data is missing, and without "ביקורות"
 * (/#reviews) while reviews.json is empty (that section is hidden then).
 */
export const visibleNav: NavItem[] = site.nav.filter(
  (item) =>
    present(item.label) &&
    present(item.href) &&
    !(item.href.includes("#reviews") && reviews.length === 0),
);

/** True when `href` is the current route (or a page below it). Hash links never are. */
export function isActiveHref(pathname: string | null, href: string): boolean {
  if (!pathname || href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/* Each tab sticks out a little less than the one above: a stepped index. */
const TAB_STEP = ["me-0", "me-3", "me-5", "me-6", "me-7", "me-8"] as const;
/* Paper stock per tab (ink text on all of them). */
const TAB_STOCK = ["bg-paper", "bg-mint", "bg-paper-2", "bg-kraft", "bg-paper", "bg-mint"] as const;

type DrawerTabsProps = {
  items?: NavItem[];
  pathname: string | null;
  onNavigate?: () => void;
};

/** The drawer's stack of index tabs. Also rendered statically in /styleguide. */
export function DrawerTabs({ items = visibleNav, pathname, onNavigate }: DrawerTabsProps) {
  return (
    <ul className="flex flex-col">
      {items.map((item, i) => {
        const active = isActiveHref(pathname, item.href);
        return (
          <li
            key={item.href}
            className={`-mt-px motion-safe:transition-transform motion-safe:duration-enter motion-safe:ease-paper motion-safe:starting:translate-x-full ${active ? "-me-2" : TAB_STEP[i % TAB_STEP.length]}`}
            style={{ transitionDelay: `calc(var(--stagger) * ${i + 1})` }}
          >
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={onNavigate}
              className={`flex min-h-touch items-baseline gap-4 rounded-e-paper py-3 ps-5 pe-4 no-underline rule ${
                active
                  ? "relative z-raised bg-petrol text-white shadow-lift-3"
                  : `${TAB_STOCK[i % TAB_STOCK.length]} text-ink shadow-lift-1`
              }`}
            >
              <span className="font-label text-xs tracking-label" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-2xl leading-display">{item.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/* A column of binder rings down the spine (start edge). */
function SpineRings() {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-y-0 start-0 h-full w-5"
    >
      <defs>
        <pattern id={id} width="20" height="72" patternUnits="userSpaceOnUse">
          {/* punched hole + the ring running out over the page edge */}
          <circle cx="9" cy="36" r="4" className="fill-paper stroke-ink" strokeWidth="1.5" />
          <path d="M9 36h11" className="stroke-ink-soft" strokeWidth="3.5" strokeLinecap="round" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

function TabsGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="size-5">
      <path d="M3 5h12v3H3zM3 10.5h15v3H3zM3 16h18v3H3z" fill="currentColor" />
    </svg>
  );
}

function CloseGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="size-5">
      <path
        d="M5.5 5.5l13 13M18.5 5.5l-13 13"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

type NavDrawerProps = {
  items: NavItem[];
  pathname: string | null;
  /** Stamp shown at the top of the drawer (business name or tagline). */
  title: string | null;
};

export function NavDrawer({ items, pathname, title }: NavDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const dialogId = useId();
  const titleId = useId();

  const close = useCallback(() => dialogRef.current?.close(), []);

  const show = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    setOpen(true);
  };

  // Fires for Esc, the close button and navigation alike.
  const handleClose = () => {
    document.documentElement.style.overflow = "";
    setOpen(false);
    triggerRef.current?.focus();
  };

  // Close on navigation (also covers back/forward).
  useEffect(() => {
    close();
  }, [pathname, close]);

  // The drawer is mobile-only: close it if the viewport grows to `md`.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 48rem)");
    const onChange = () => query.matches && close();
    query.addEventListener("change", onChange);
    return () => {
      query.removeEventListener("change", onChange);
      document.documentElement.style.overflow = "";
    };
  }, [close]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={dialogId}
        className="inline-flex min-h-touch items-center gap-2 rounded-paper bg-paper px-4 font-bold text-ink shadow-lift-1 transition-transform duration-press rule active:translate-y-px md:hidden"
      >
        <TabsGlyph />
        תפריט
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-labelledby={titleId}
        onClose={handleClose}
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-paper-2 p-0 text-ink transition-opacity duration-enter ease-press backdrop:bg-transparent starting:open:opacity-0"
      >
        <div className="relative flex min-h-full flex-col ps-6 pe-gutter pb-6">
          <SpineRings />

          <div className="flex min-h-header items-center justify-between gap-4 rule-b">
            <p
              id={titleId}
              className="-rotate-tilt-1 border-signal px-3 py-1 font-display text-xl leading-display text-signal rule-thick"
            >
              {title ?? "תפריט"}
              <span className="sr-only"> · תפריט</span>
            </p>
            <button
              type="button"
              onClick={close}
              className="inline-flex min-h-touch items-center gap-2 rounded-paper bg-paper px-4 font-bold text-ink shadow-lift-1 rule"
            >
              <CloseGlyph />
              סגור
            </button>
          </div>

          <nav aria-label="תפריט ראשי" className="-me-gutter pt-6">
            <DrawerTabs items={items} pathname={pathname} onNavigate={close} />
          </nav>

          <div className="mt-auto flex flex-col gap-4 pt-7">
            <CallButton source="nav_drawer" showNumber className="w-full" />
            <WhatsAppButton source="nav_drawer" variant="secondary" className="w-full" />
          </div>
        </div>
      </dialog>
    </>
  );
}
