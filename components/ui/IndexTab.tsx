import Link from "next/link";
import type { ComponentPropsWithRef, ReactNode } from "react";

/*
 * IndexTab (task 2.8): a binder index tab sticking out of the page edge.
 *
 *   <IndexTab color="petrol" active>שירותים</IndexTab>             // <button>
 *   <IndexTab href="/gallery" color="mint">גלריה</IndexTab>        // next/link
 *
 * Shape: a trapezoid (slanted shoulders) cut with clip-path on two
 * decorative layers (ink outline + paper fill), so the element itself is
 * never clipped and the global petrol focus ring stays visible.
 *
 * States
 *   inactive — paper-2 insert with a thin colour strip on the outer edge,
 *              pushed back toward the page (half hidden behind it).
 *   hover    — rises halfway out.
 *   active   — full colour, sticks out further ("elongated"), open toward the
 *              page so it merges with the sheet below (see Tabs).
 *
 * The parent decides what the tab sits on. Tabs.tsx overlaps the sheet so
 * the pushed-back part of inactive tabs is hidden; standalone, the tab is
 * just a closed shape.
 *
 * Volt is never a tab colour (it is reserved for the primary call action).
 */

export type IndexTabColor = "paper" | "kraft" | "mint" | "petrol" | "signal" | "ink";
export type IndexTabOrientation = "horizontal" | "vertical";

type OwnProps = {
  /** Selected / current tab: full colour and sticks out further. */
  active?: boolean;
  /** Paper stock of the tab. Default "kraft". */
  color?: IndexTabColor;
  /**
   * horizontal: tab stands on top of the page (top edge).
   * vertical: tab sticks out of the page's inline-start edge (right in RTL).
   */
  orientation?: IndexTabOrientation;
  className?: string;
  children: ReactNode;
};

type AsButton = OwnProps &
  Omit<ComponentPropsWithRef<"button">, keyof OwnProps | "color"> & { href?: undefined };
type AsLink = OwnProps &
  Omit<ComponentPropsWithRef<"a">, keyof OwnProps | "href" | "color"> & { href: string };

export type IndexTabProps = AsButton | AsLink;

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/* Full-colour fill + readable text (white only on signal/petrol/ink).
   Exported so Tabs can colour its sheet to match the active tab. */
export const indexTabBg: Record<IndexTabColor, string> = {
  paper: "bg-paper",
  kraft: "bg-kraft",
  mint: "bg-mint",
  petrol: "bg-petrol",
  signal: "bg-signal",
  ink: "bg-ink",
};
const indexTabText: Record<IndexTabColor, string> = {
  paper: "text-ink",
  kraft: "text-ink",
  mint: "text-ink",
  petrol: "text-white",
  signal: "text-white",
  ink: "text-white",
};

/* Colour strip on an inactive tab (paper on paper-2 would vanish → kraft). */
const strip: Record<IndexTabColor, string> = {
  paper: "bg-kraft",
  kraft: "bg-kraft",
  mint: "bg-mint",
  petrol: "bg-petrol",
  signal: "bg-signal",
  ink: "bg-ink",
};

/*
 * --tab-rule  : outline thickness (half of --space-1 = the 2px of --rule).
 * --tab-cut   : how far the shoulders slant in.
 * --tab-shape : the trapezoid, outer edge narrower. Physical coordinates, so
 *               the vertical shape is mirrored per direction.
 */
const shape: Record<IndexTabOrientation, string> = {
  horizontal:
    "[--tab-shape:polygon(var(--tab-cut)_0,calc(100%_-_var(--tab-cut))_0,100%_100%,0_100%)]",
  vertical: cx(
    "rtl:[--tab-shape:polygon(0_0,100%_var(--tab-cut),100%_calc(100%_-_var(--tab-cut)),0_100%)]",
    "ltr:[--tab-shape:polygon(100%_0,0_var(--tab-cut),0_calc(100%_-_var(--tab-cut)),100%_100%)]",
  ),
};

/* Inactive tabs are pushed toward the page; hover/keyboard focus lifts them.
   The active tab rises one step further out ("elongated"). */
const offset: Record<IndexTabOrientation, { active: string; inactive: string }> = {
  horizontal: {
    active: "-translate-y-1",
    inactive: "translate-y-1 hover:translate-y-0 focus-visible:translate-y-0",
  },
  vertical: {
    active: "rtl:translate-x-1 ltr:-translate-x-1",
    inactive: cx(
      "rtl:-translate-x-1 rtl:hover:translate-x-0 rtl:focus-visible:translate-x-0",
      "ltr:translate-x-1 ltr:hover:translate-x-0 ltr:focus-visible:translate-x-0",
    ),
  },
};

/* Inner fill layer: inset by the rule on the outer sides; open toward the
   page when active (no ink line where the tab meets its sheet). */
const fillInset: Record<IndexTabOrientation, { active: string; inactive: string }> = {
  horizontal: {
    active: "inset-x-(--tab-rule) top-(--tab-rule) bottom-0",
    inactive: "inset-(--tab-rule)",
  },
  vertical: {
    active: "inset-y-(--tab-rule) start-(--tab-rule) end-0",
    inactive: "inset-(--tab-rule)",
  },
};

const stripPos: Record<IndexTabOrientation, string> = {
  horizontal: "inset-x-0 top-0 h-1",
  vertical: "inset-y-0 start-0 w-1",
};

const box: Record<IndexTabOrientation, string> = {
  // The page-side padding (pb-5 / pe-6) is the part that tucks under the
  // sheet in Tabs; what stays visible is still ≥ 44px tall.
  horizontal: "min-h-touch justify-center px-5 pt-4 pb-5",
  vertical: "min-h-touch w-full justify-start ps-5 pe-7 py-3",
};

export function IndexTab(props: IndexTabProps) {
  const {
    active = false,
    color = "kraft",
    orientation = "horizontal",
    className,
    children,
    ...rest
  } = props;

  const classes = cx(
    "group/tab relative isolate inline-flex shrink-0 items-center select-none",
    "[--tab-rule:calc(var(--space-1)/2)] [--tab-cut:var(--space-3)]",
    shape[orientation],
    box[orientation],
    "font-label text-sm leading-tight font-bold tracking-label whitespace-nowrap no-underline",
    "cursor-pointer transition-[translate] duration-hover ease-paper",
    "disabled:cursor-not-allowed disabled:opacity-60",
    active ? cx("z-raised", indexTabText[color]) : "text-ink",
    active ? offset[orientation].active : offset[orientation].inactive,
    className,
  );

  const layers = (
    <>
      {/* ink outline */}
      <span aria-hidden className="absolute inset-0 bg-ink [clip-path:var(--tab-shape)]" />
      {/* paper fill */}
      <span
        aria-hidden
        className={cx(
          "absolute overflow-hidden [clip-path:var(--tab-shape)]",
          active ? fillInset[orientation].active : fillInset[orientation].inactive,
          active ? indexTabBg[color] : "bg-paper-2",
        )}
      >
        {!active && <span className={cx("absolute", stripPos[orientation], strip[color])} />}
      </span>
      <span className="relative">{children}</span>
    </>
  );

  if (rest.href !== undefined) {
    const { href, ...linkRest } = rest as Omit<AsLink, keyof OwnProps>;
    return (
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        {...linkRest}
        className={classes}
      >
        {layers}
      </Link>
    );
  }

  const { type = "button", ...buttonRest } = rest as Omit<AsButton, keyof OwnProps>;
  return (
    <button type={type} {...buttonRest} className={classes}>
      {layers}
    </button>
  );
}
