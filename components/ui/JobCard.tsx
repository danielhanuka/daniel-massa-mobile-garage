import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/content";
import { cx, tiltClass, type Tilt } from "@/components/ui/Sticker";
import { Tape } from "@/components/ui/Tape";

/*
 * Job card (task 2.4): the garage's work order for one service. Number, title,
 * one line, a checkbox form motif and a punched hole in the corner.
 * The whole card is clickable through ONE link (the title, stretched over the
 * card). Hover / keyboard focus lifts the sheet and turns it one degree.
 *
 *   <JobCard service={getService("battery")!} />            // variant from service.featured
 *   <JobCard service={s} variant="regular" tilt={-1} />
 */

export type JobCardVariant = "regular" | "featured";

type JobCardProps = {
  service: Service;
  /** Default: "featured" when service.featured. */
  variant?: JobCardVariant;
  tilt?: Tilt;
  /** Heading level for the title; default h3. */
  headingLevel?: "h2" | "h3" | "h4";
  /** Default `/services/<slug>`. */
  href?: string;
  className?: string;
  /** Optional paper-cut illustration beside the title (decorative). */
  illustration?: { src: string; width: number; height: number };
  /** next/image sizes for the illustration. */
  illustrationSizes?: string;
};

function PunchHole() {
  // Binder hole with a reinforcement ring; the inner arc is darker at the top
  // (the hole's upper wall in shadow, light from above).
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute start-3 top-3 size-6"
    >
      <circle
        cx="16"
        cy="16"
        r="13"
        className="fill-paper stroke-ink-soft"
        strokeWidth={1}
        opacity={0.9}
      />
      <circle cx="16" cy="16" r="6.5" className="fill-bg stroke-ink" strokeWidth={1} />
      <path
        d="M10.2 14.2 A 6.5 6.5 0 0 1 21.8 14.2"
        fill="none"
        className="stroke-ink"
        strokeWidth={2.4}
        opacity={0.35}
      />
    </svg>
  );
}

function CheckRow({ featured }: { featured: boolean }) {
  // Form motif: three tick boxes with blank write-in lines; one is ticked
  // in red pencil. Purely decorative.
  return (
    <div aria-hidden="true" className="flex items-center gap-4">
      {[0, 1, 2].map((i) => (
        <span key={i} className="flex flex-1 items-end gap-2">
          <svg viewBox="0 0 20 20" focusable="false" className="size-4 shrink-0 overflow-visible">
            <rect
              x="2"
              y="2"
              width="16"
              height="16"
              fill="none"
              className="stroke-ink"
              strokeWidth={1.6}
            />
            {i === (featured ? 0 : 2) && (
              <path
                d="M4.5 10.5 L8.5 15 L19 1.5"
                fill="none"
                className="stroke-signal"
                strokeWidth={2.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </svg>
          <span className="mb-1 block flex-1 opacity-40 rule-dashed-b" />
        </span>
      ))}
    </div>
  );
}

function Arrow() {
  // Drawn pointing right ("forward" in LTR); mirrored in RTL.
  return (
    <svg
      viewBox="0 0 28 16"
      aria-hidden="true"
      focusable="false"
      className="h-4 w-6 shrink-0 rtl:-scale-x-100"
    >
      <path
        d="M2 8.5 C 9 7.5, 16 8.8, 24 8 M18.5 3 L 25 8 L 18.8 13.2"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function JobCard({
  service,
  variant,
  tilt = 0,
  headingLevel: Heading = "h3",
  href,
  className,
  illustration,
  illustrationSizes,
}: JobCardProps) {
  const featured = (variant ?? (service.featured ? "featured" : "regular")) === "featured";
  const link = href ?? `/services/${service.slug}`;

  return (
    <div className={cx("relative", tiltClass(tilt), className)}>
      <article
        className={cx(
          "group relative flex h-full flex-col rounded-paper text-ink",
          "transition-transform duration-hover ease-paper motion-reduce:transition-none",
          "focus-within:-translate-y-1 focus-within:rotate-tilt-1 hover:-translate-y-1 hover:rotate-tilt-1",
          "motion-reduce:focus-within:translate-y-0 motion-reduce:focus-within:rotate-0 motion-reduce:hover:translate-y-0 motion-reduce:hover:rotate-0",
          featured ? "gap-5 bg-paper p-6 rule-thick" : "gap-4 bg-paper-2 p-5 rule",
        )}
      >
        {/* layered lift: resting shadow fades into a higher one (opacity only) */}
        <span
          aria-hidden="true"
          className={cx(
            "pointer-events-none absolute inset-0 -z-1 rounded-paper transition-opacity duration-hover group-focus-within:opacity-0 group-hover:opacity-0",
            featured ? "shadow-lift-3" : "shadow-lift-2",
          )}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-1 rounded-paper opacity-0 shadow-lift-4 transition-opacity duration-hover group-focus-within:opacity-100 group-hover:opacity-100"
        />

        {featured && <Tape position="top" size="md" tilt={2} />}
        <PunchHole />

        {/* form header: "work order no." + the number */}
        <div className="flex items-start justify-between gap-3 ps-7 pb-3 rule-dashed-b">
          <p className="pt-1 font-label text-xs tracking-label text-ink-soft">כרטיס עבודה</p>
          <p
            className={cx(
              "font-display leading-display font-bold",
              featured ? "text-3xl text-signal" : "text-2xl text-ink",
            )}
          >
            <span className="sr-only">מספר </span>
            <span dir="ltr">{service.number}</span>
          </p>
        </div>

        <div className="flex items-start gap-3">
          <Heading
            className={cx(
              "flex-1 font-display leading-display font-bold",
              featured ? "text-3xl" : "text-2xl",
            )}
          >
            <Link
              href={link}
              className="text-ink no-underline after:absolute after:inset-0 after:z-raised after:content-['']"
            >
              {service.title}
            </Link>
          </Heading>
          {illustration && (
            <Image
              src={illustration.src}
              width={illustration.width}
              height={illustration.height}
              alt=""
              sizes={illustrationSizes ?? (featured ? "8rem" : "4rem")}
              className={cx(
                "pointer-events-none -mt-3 h-auto shrink-0 -rotate-tilt-2 transition-transform duration-hover ease-paper group-hover:rotate-tilt-1 motion-reduce:transition-none",
                featured ? "w-9 lg:w-10" : "w-8",
              )}
            />
          )}
        </div>

        <p className={cx("leading-body", featured ? "text-base" : "text-sm")}>{service.cardLine}</p>

        <div className="mt-auto flex flex-col gap-4">
          <CheckRow featured={featured} />
          <p
            aria-hidden="true"
            className="flex items-center justify-end gap-2 font-label text-xs font-bold tracking-label text-link"
          >
            <span className="transition-transform duration-hover ease-paper group-hover:-translate-x-1 motion-reduce:transition-none ltr:group-hover:translate-x-1">
              <Arrow />
            </span>
          </p>
        </div>
      </article>
    </div>
  );
}
