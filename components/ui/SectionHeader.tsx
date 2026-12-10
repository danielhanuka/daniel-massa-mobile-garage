import type { ReactNode } from "react";
import { cx } from "@/components/ui/Sticker";

/*
 * Section header (task 2.3): a binder file label on a kraft tab, a magazine
 * page number on the same cut line, a very large Karantina headline and an
 * optional lead.
 *
 *   <SectionHeader label="תיק 02 · מה אני עושה" page="02" title="הכול מגיע אליך"
 *     lead="מוסך שלם על גלגלים. …" />
 */

type SectionHeaderProps = {
  /** File label, e.g. "תיק 02 · מה אני עושה" (Miriam Libre). */
  label?: string;
  title: ReactNode;
  /** Heading level; default h2. */
  as?: "h1" | "h2" | "h3" | "h4";
  /** Page number shown at the end of the label row, e.g. "02". */
  page?: string | number;
  lead?: ReactNode;
  /** id for the heading (use with aria-labelledby on the section). */
  id?: string;
  /** Headline size; "hero" only for a page's cover. */
  size?: "md" | "lg" | "hero";
  className?: string;
};

const titleSizes = {
  md: "text-2xl",
  lg: "text-3xl",
  hero: "text-hero",
} as const;

export function SectionHeader({
  label,
  title,
  as: Heading = "h2",
  page,
  lead,
  id,
  size = "lg",
  className,
}: SectionHeaderProps) {
  const hasRow = Boolean(label) || page != null;
  return (
    <header className={cx("flex flex-col gap-4", className)}>
      {hasRow && (
        <div className="flex items-end gap-3 rule-b">
          {label && (
            <p className="relative -mb-px rounded-t-paper border-b-0 bg-kraft px-3 pt-2 pb-1 font-label text-xs font-bold tracking-label text-ink rule">
              {label}
            </p>
          )}
          {page != null && (
            <p className="ms-auto flex items-baseline gap-2 pb-1 font-label text-xs tracking-label text-ink-soft">
              <span className="sr-only">עמוד</span>
              <span aria-hidden="true">עמ׳</span>
              <span dir="ltr" className="text-sm font-bold text-ink">
                {String(page)}
              </span>
            </p>
          )}
        </div>
      )}
      <Heading
        id={id}
        className={cx("font-display leading-display font-bold text-ink", titleSizes[size])}
      >
        {title}
      </Heading>
      {lead && <p className="max-w-measure text-lg leading-body text-ink-soft">{lead}</p>}
    </header>
  );
}
