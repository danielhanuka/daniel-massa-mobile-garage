import type { Metadata } from "next";
import { getService, services } from "@/lib/content";
import { illustrations, textureUrl } from "@/lib/media";
import { JobCard } from "@/components/ui/JobCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CallButton } from "@/components/ui/ContactButtons";
import { Tape } from "@/components/ui/Tape";
import { cx, type Tilt } from "@/components/ui/Sticker";
import { Unfold } from "@/components/motion/Unfold";

/*
 * /services (task 4.3): the binder's index of job cards. Not a uniform grid:
 * the two featured cards are large, the rest are laid out at different
 * widths, heights and angles, like work orders pinned in a binder.
 */

export const metadata: Metadata = {
  title: "השירותים: מצברים, פנצ'רים, חשמל רכב ומוסך נייד",
  description:
    "מוסך שלם על גלגלים: התנעה והחלפת מצבר, תיקון פנצ'ר והחלפת גלגל, אבחון תקלות, חשמל רכב, ביטול קודניות, שאיבת תדלוק שגוי וחילוץ דרכים. רוב התקלות נפתרות במקום.",
  alternates: { canonical: "/services" },
};

/** Desktop placement per card, in file order (01 … 09). */
const LAYOUT: { span: string; tilt: Tilt }[] = [
  { span: "lg:col-span-7", tilt: -1 },
  { span: "lg:col-span-5 lg:mt-9", tilt: 2 },
  { span: "lg:col-span-4", tilt: 1 },
  { span: "lg:col-span-4 lg:mt-7", tilt: -2 },
  { span: "lg:col-span-4 lg:-mt-4", tilt: 1 },
  { span: "lg:col-span-5", tilt: -1 },
  { span: "lg:col-span-7 lg:mt-6", tilt: 1 },
  { span: "lg:col-span-6", tilt: -1 },
  { span: "lg:col-span-6 lg:mt-7", tilt: 2 },
];

export default function ServicesIndexPage() {
  const rescue = getService("roadside-rescue");
  return (
    <div className="overflow-x-clip">
      <div className="mx-auto max-w-content px-gutter pt-8 pb-9 lg:pt-9">
        <SectionHeader
          as="h1"
          size="hero"
          label="תיק 02 · מה אני עושה"
          page="02"
          title="הכול מגיע אליך"
          lead="מוסך שלם על גלגלים. רוב התקלות נפתרות במקום, בלי גרר ובלי לחכות לתור."
        />

        <ol className="mt-8 grid gap-7 md:grid-cols-2 lg:mt-9 lg:grid-cols-12 lg:gap-x-7 lg:gap-y-8">
          {services.map((s, i) => {
            const place = LAYOUT[i] ?? { span: "lg:col-span-6", tilt: 0 as Tilt };
            return (
              <li key={s.slug} className={cx(s.featured && "md:col-span-2", place.span)}>
                <JobCard
                  service={s}
                  tilt={place.tilt}
                  headingLevel="h2"
                  illustration={illustrations[`service-${s.slug}`]}
                  className="h-full"
                />
              </li>
            );
          })}
        </ol>
      </div>

      {/* closing sheet: the one primary action on this page */}
      <section
        aria-labelledby="services-cta"
        className="bg-paper-2 py-9 rule-t"
        style={{ backgroundImage: textureUrl("paper-graph") }}
      >
        <div className="mx-auto max-w-content px-gutter">
          <Unfold>
            <div className="relative mx-auto max-w-measure -rotate-tilt-1 bg-paper p-6 shadow-lift-3 rule-thick md:p-7">
              <Tape position="top" size="lg" />
              <h2
                id="services-cta"
                className="font-display text-2xl leading-display font-bold text-ink"
              >
                {rescue?.cardLine ?? "נתקעת? אני בדרך."}
              </h2>
              <div className="mt-6">
                <CallButton source="services_index" size="lg" showNumber />
              </div>
            </div>
          </Unfold>
        </div>
      </section>
    </div>
  );
}
