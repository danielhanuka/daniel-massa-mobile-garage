"use client";

import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";

/*
 * Drawer (task 2.9): an accordion drawn as a card-file cabinet. Each item is
 * a drawer front (label holder with a typed number, the title, a cup pull);
 * opening it pulls an index card out from behind the front.
 *
 *   <Drawer items={completeFaq.map((f, i) => ({ id: `faq-${i}`, title: f.q, content: f.a }))} />
 *
 * Semantics (WAI-ARIA accordion): every front is
 *   <hN><button aria-expanded aria-controls>title</button></hN>
 * and the card is a region labelled by its button. Enter / Space toggle
 * (native button); Tab moves between fronts and into an open card.
 *
 * Closed cards use hidden="until-found": the text stays in the page, the
 * browser's find-in-page can reach it, and doing so opens the drawer
 * (beforematch). Browsers without until-found treat it as plain `hidden`.
 *
 * Motion: the card is re-mounted when it opens, so @starting-style plays a
 * clip-path reveal + slide (transform/opacity/clip-path only). Under reduced
 * motion it only fades in.
 */

export type DrawerItem = {
  id: string;
  title: ReactNode;
  content: ReactNode;
};

export type DrawerProps = {
  items: DrawerItem[];
  /** single (default): opening one closes the others. multiple: independent. */
  type?: "single" | "multiple";
  /** Ids open on first render. */
  defaultOpen?: string[];
  /** Heading level of each drawer front. Default 3. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** Show typed numbers ("01", "02" …) in the label holders. Default true. */
  numbered?: boolean;
  className?: string;
};

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/* Cup pull with a chevron stamped in it; the chevron turns when pulled out. */
function DrawerPull({ open }: { open: boolean }) {
  return (
    <span aria-hidden className="relative flex h-touch w-8 shrink-0 items-center justify-center">
      <svg viewBox="0 0 40 24" className="absolute inset-0 m-auto w-full fill-none stroke-ink">
        {/* back plate */}
        <rect x="2" y="3" width="36" height="18" rx="1" className="fill-paper" strokeWidth="2" />
        {/* cup */}
        <path d="M7 8 H33 V12 Q33 18 20 18 Q7 18 7 12 Z" className="fill-ink" strokeWidth="2" />
        {/* rivets */}
        <circle cx="4.5" cy="12" r="1" className="fill-ink" stroke="none" />
        <circle cx="35.5" cy="12" r="1" className="fill-ink" stroke="none" />
      </svg>
      <svg
        viewBox="0 0 12 12"
        className={cx(
          "relative size-2 translate-y-px fill-none stroke-paper",
          "transition-[rotate] duration-hover ease-paper",
          open && "rotate-180",
        )}
      >
        <path d="M2 4 L6 8 L10 4" strokeWidth="2.5" strokeLinecap="square" />
      </svg>
    </span>
  );
}

type FrontProps = {
  item: DrawerItem;
  index: number;
  open: boolean;
  onToggle: () => void;
  headingLevel: NonNullable<DrawerProps["headingLevel"]>;
  numbered: boolean;
  buttonId: string;
  panelId: string;
};

function DrawerRow({
  item,
  index,
  open,
  onToggle,
  headingLevel,
  numbered,
  buttonId,
  panelId,
}: FrontProps) {
  const Heading = `h${headingLevel}` as const;
  const panelRef = useRef<HTMLDivElement>(null);

  // React only writes boolean `hidden`; upgrade a closed card to
  // hidden="until-found" so find-in-page can reach it and open the drawer.
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel || open) return;
    panel.setAttribute("hidden", "until-found");
    const onMatch = () => onToggle();
    panel.addEventListener("beforematch", onMatch);
    return () => panel.removeEventListener("beforematch", onMatch);
  }, [open, onToggle]);

  return (
    <div className={cx("relative", open && "z-raised")}>
      <Heading className="m-0">
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className={cx(
            "group/front relative flex min-h-touch w-full cursor-pointer items-center gap-4 px-4 py-4 text-start md:px-5",
            "border-t-0 font-body text-lg leading-tight font-bold text-ink rule",
            "transition-[translate] duration-hover ease-paper",
            open
              ? "bg-kraft shadow-lift-2"
              : "bg-paper-2 hover:-translate-y-1 hover:shadow-lift-1 focus-visible:-translate-y-1",
          )}
        >
          {numbered && (
            // Label holder: a small framed card slot with a typed number.
            <span
              aria-hidden
              className={cx(
                "flex shrink-0 items-center bg-paper px-2 py-1 rule",
                "font-label text-xs font-bold tracking-label text-ink",
              )}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
          )}
          <span className="min-w-0 flex-1">{item.title}</span>
          <DrawerPull open={open} />
        </button>
      </Heading>

      <div ref={panelRef} id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
        {/* Index card pulled out of the drawer. Keyed so it re-mounts (and
            replays its entrance) each time the drawer opens. */}
        <div
          key={open ? "open" : "closed"}
          className={cx(
            "relative mx-3 -mt-1 mb-4 bg-paper px-5 pt-5 pb-5 shadow-lift-1 md:mx-6",
            "border-t-0 rule",
            "transition-[opacity,translate,clip-path] duration-enter ease-paper starting:opacity-0",
            // Final clip leaves room for the shadow; the start clip hides the
            // whole card, so it is revealed top-down as it slides out.
            "[clip-path:inset(0_calc(-1*var(--space-6))_calc(-1*var(--space-6)))]",
            "motion-safe:starting:-translate-y-4 motion-safe:starting:[clip-path:inset(0_0_100%)]",
          )}
        >
          {/* the red header line of an index card */}
          <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-signal" />
          <div className="max-w-measure text-base leading-body text-ink">{item.content}</div>
        </div>
      </div>
    </div>
  );
}

export function Drawer({
  items,
  type = "single",
  defaultOpen = [],
  headingLevel = 3,
  numbered = true,
  className,
}: DrawerProps) {
  const baseId = useId();
  const [openIds, setOpenIds] = useState<string[]>(() =>
    type === "single" ? defaultOpen.slice(0, 1) : defaultOpen,
  );

  function toggle(id: string) {
    setOpenIds((current) => {
      const isOpen = current.includes(id);
      if (type === "single") return isOpen ? [] : [id];
      return isOpen ? current.filter((x) => x !== id) : [...current, id];
    });
  }

  return (
    // The cabinet: top rule + stacked drawer fronts.
    <div className={cx("flex flex-col rule-t", className)}>
      {items.map((item, index) => (
        <DrawerRow
          key={item.id}
          item={item}
          index={index}
          open={openIds.includes(item.id)}
          onToggle={() => toggle(item.id)}
          headingLevel={headingLevel}
          numbered={numbered}
          buttonId={`${baseId}-drawer-${item.id}`}
          panelId={`${baseId}-card-${item.id}`}
        />
      ))}
    </div>
  );
}
