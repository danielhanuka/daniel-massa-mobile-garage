import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/*
 * Text link with a hand-drawn underline (two inline-SVG strokes).
 * At rest the first stroke shows; on hover / keyboard focus it fades and a
 * second, slightly different stroke is redrawn from the start edge (right in
 * RTL) with a clip-path wipe. Reduced motion: the strokes simply swap.
 *
 * Put `HandUnderline` inside any element that has the `group` class and a
 * `relative` text span to reuse the effect (Button variant "text" does).
 */

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function HandUnderline({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cx("pointer-events-none absolute inset-x-0 top-full -mt-1 h-2", className)}
    >
      {/* resting stroke */}
      <svg
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        focusable="false"
        className="absolute inset-0 size-full overflow-visible transition-opacity duration-press group-hover:opacity-0 group-focus-visible:opacity-0"
      >
        <path
          d="M2 7.5 C 28 4.5, 54 9.5, 88 6.5 S 150 3.5, 198 7"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {/* redrawn stroke: wiped in from the start edge on hover/focus */}
      <svg
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        focusable="false"
        className="absolute inset-0 size-full overflow-visible transition-[clip-path] duration-enter ease-paper [clip-path:inset(0_0_0_100%)] group-hover:[clip-path:inset(0)] group-focus-visible:[clip-path:inset(0)] motion-reduce:transition-none"
      >
        <path
          d="M3 6 C 36 9.5, 66 3, 104 6.5 S 168 9, 197 4.5 M150 9.5 C 166 8.5, 182 8, 194 8.5"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}

type TextLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href" | "children"> & {
  href: string;
  children: ReactNode;
  /** In running text: no 44px min-height box (the paragraph line gives the target). */
  inline?: boolean;
  className?: string;
};

function isInternal(href: string) {
  return href.startsWith("/") || href.startsWith("#");
}

export function TextLink({ href, children, inline = false, className, ...rest }: TextLinkProps) {
  const classes = cx(
    "group font-bold text-link no-underline",
    inline ? "relative inline" : "inline-flex min-h-touch items-center",
    className,
  );
  const content = (
    <span className="relative inline-block pb-1">
      {children}
      <HandUnderline />
    </span>
  );

  if (isInternal(href)) {
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...rest}>
      {content}
    </a>
  );
}
