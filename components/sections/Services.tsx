import { services, type ServiceSlug } from "@/lib/content";
import { illustrations } from "@/lib/media";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { JobCard } from "@/components/ui/JobCard";
import { TextLink } from "@/components/ui/TextLink";
import type { Tilt } from "@/components/ui/Sticker";

/*
 * 3 · Services as job cards (task 3.3). Mobile: one column, small alternating
 * tilts (≤ 2°). Desktop: a scattered pile on a 12-column grid with different
 * widths, tilts and vertical offsets that overlap a little. The two featured
 * cards are bigger; battery is the focal point (widest, two rows tall,
 * highest sheet).
 */

type Placement = { className: string; tilt: Tilt };

const PILE: Record<ServiceSlug, Placement> = {
  battery: { className: "lg:col-span-5 lg:row-span-2 lg:z-raised lg:mt-4", tilt: -1 },
  "mobile-garage": { className: "lg:col-span-4 lg:mt-8", tilt: 2 },
  puncture: { className: "lg:col-span-3 lg:mt-5", tilt: -2 },
  "wheel-change": { className: "lg:col-span-3 lg:-mt-2", tilt: 1 },
  diagnostics: { className: "lg:col-span-4 lg:mt-4", tilt: -1 },
  electrical: { className: "lg:col-span-4 lg:-mt-3", tilt: 2 },
  immobilizer: { className: "lg:col-span-3 lg:mt-6", tilt: -2 },
  "wrong-fuel": { className: "lg:col-span-5 lg:-mt-2", tilt: 1 },
  "roadside-rescue": { className: "lg:col-span-4 lg:col-start-3 lg:mt-4", tilt: -1 },
};

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative overflow-x-clip py-9 md:py-10"
    >
      <div className="mx-auto flex max-w-content flex-col gap-8 px-gutter">
        <SectionHeader
          id="services-title"
          label="תיק 02 · מה אני עושה"
          page="02"
          title="הכול מגיע אליך"
          lead="מוסך שלם על גלגלים. רוב התקלות נפתרות במקום, בלי גרר ובלי לחכות לתור."
        />

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-7">
          {services.map((service) => {
            const place = PILE[service.slug];
            return (
              <li key={service.slug} className={place.className}>
                <JobCard
                  service={service}
                  tilt={place.tilt}
                  illustration={illustrations[`service-${service.slug}`]}
                  className="h-full"
                />
              </li>
            );
          })}
          <li className="flex items-center lg:col-span-4 lg:mt-6">
            <p className="flex flex-col items-start gap-2 bg-paper-2 px-5 py-4 shadow-lift-1 rule-dashed">
              <span className="font-label text-xs tracking-label text-ink-soft">
                כל הפרטים על כל שירות
              </span>
              <TextLink href="/services">לכל השירותים</TextLink>
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
