import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getService,
  getServicePage,
  services,
  type Service,
  type ServicePage,
  type ServiceSlug,
} from "@/lib/content";
import { illustrations, photos, textureUrl } from "@/lib/media";
import { CallButton, WhatsAppButton } from "@/components/ui/ContactButtons";
import { JobCard } from "@/components/ui/JobCard";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Drawer } from "@/components/ui/Drawer";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tape } from "@/components/ui/Tape";
import { cx, type Tilt } from "@/components/ui/Sticker";
import { Unfold } from "@/components/motion/Unfold";
import { Parallax } from "@/components/motion/Parallax";

/*
 * /services/[slug] (task 4.1): one job card per service, in the seven parts
 * of docs/03-site-structure.md. Text: services.json + service-pages.json.
 */

/** Honest descriptions of the temporary mood photos (what is seen, no people named). */
const PHOTO_ALT: Record<ServiceSlug, string> = {
  battery: "ידיים בכפפות עבודה מחברות כבל התנעה אדום למצבר, מתחת למכסה מנוע פתוח",
  "mobile-garage":
    "רכב עבודה עם דלתות אחוריות פתוחות ומדפי כלים וציוד בפנים, חונה ליד בניין מגורים",
  puncture: "ידיים מתקנות נקב בצמיג של רכב שמורם על ג'ק",
  "wheel-change": "מפתח צלב על ברגי גלגל של רכב מורם, וגלגל נוסף מונח לידו בשולי הכביש",
  diagnostics: "יד מחזיקה מכשיר אבחון שמחובר בכבל לשקע מתחת להגה",
  electrical: "ידיים בודקות קופסת פיוזים עם מכשיר מדידה, מתחת למכסה מנוע פתוח",
  immobilizer: "יד עובדת עם מברג ליד לוח מקשים מתחת להגה של רכב",
  "wrong-fuel": "דלק נשאב בצינור מפתח המכל של רכב אל ג'ריקן",
  "roadside-rescue": "משולש אזהרה אדום על הכביש, מאחורי רכבים שעומדים בשול ליד מעקה בטיחות",
};

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};
  return {
    title: page.seoTitle,
    description: page.metaDescription,
    alternates: { canonical: `/services/${slug}` },
    openGraph: { title: page.seoTitle, description: page.metaDescription },
  };
}

export default async function ServicePageRoute({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  const page = getServicePage(slug);
  if (!service || !page) notFound();

  return (
    <article className="overflow-x-clip">
      <Cover service={service} page={page} />
      <WhenSection service={service} page={page} />
      <StepsSection service={service} page={page} />
      <UntilSection service={service} page={page} />
      <FaqSection service={service} page={page} />
      <RelatedSection service={service} />
      <CtaSection service={service} />
    </article>
  );
}

type Props = { service: Service; page: ServicePage };

/* ---------------------------------------------------------------- */
/* 1. Job-card cover                                                 */
/* ---------------------------------------------------------------- */

function Cover({ service, page }: Props) {
  const art = illustrations[`service-${service.slug}`];
  return (
    <header className="relative mx-auto grid max-w-content gap-7 px-gutter pt-8 pb-8 lg:grid-cols-12 lg:items-center lg:pt-9">
      {/* the job number, huge and cropped by the page edge */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -end-6 top-0 font-display text-hero leading-display font-bold text-ink opacity-10 select-none lg:-end-8 lg:-top-4"
      >
        <span dir="ltr">{service.number}</span>
      </p>

      <div className="relative z-raised lg:col-span-8">
        <div className="relative rounded-paper bg-paper-2 p-5 pt-6 shadow-lift-3 rule-thick md:p-7">
          <Tape position="top-start" size="lg" />
          <nav
            aria-label="מיקום באתר"
            className="mb-5 flex flex-wrap items-center gap-2 pb-3 rule-dashed-b"
          >
            <Link
              href="/services"
              className="inline-flex min-h-touch items-center font-label text-xs font-bold tracking-label text-link"
            >
              שירותים
            </Link>
            <span aria-hidden="true" className="font-label text-xs text-ink-soft">
              /
            </span>
            <span aria-current="page" className="font-label text-xs tracking-label text-ink-soft">
              כרטיס עבודה <span dir="ltr">{service.number}</span> · {service.title}
            </span>
          </nav>

          <h1 className="max-w-full font-display text-hero leading-display font-bold text-balance text-ink">
            {page.h1}
          </h1>
          <p className="mt-5 max-w-measure text-lg leading-body text-ink">{service.intro}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <CallButton source={`service_${service.slug}`} size="lg" showNumber />
            <WhatsAppButton
              source={`service_${service.slug}`}
              text={service.whatsappText}
              variant="secondary"
            />
          </div>
        </div>
      </div>

      <div className="relative ms-auto -mt-9 w-9 sm:w-10 lg:col-span-4 lg:ms-0 lg:mt-0 lg:w-full">
        <Parallax height={2}>
          <Image
            src={art.src}
            width={art.width}
            height={art.height}
            alt=""
            sizes="(min-width: 64rem) 30vw, 8rem"
            className="h-auto w-full -rotate-tilt-2 lg:-rotate-tilt-3"
          />
        </Parallax>
      </div>
    </header>
  );
}

/* ---------------------------------------------------------------- */
/* Explanation + 2. signs                                            */
/* ---------------------------------------------------------------- */

function TickBox() {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      focusable="false"
      className="mt-1 size-5 shrink-0 overflow-visible"
    >
      <rect
        x="2"
        y="2"
        width="16"
        height="16"
        fill="none"
        className="stroke-ink"
        strokeWidth={1.8}
      />
      <path
        d="M4.5 10.5 L8.5 15 L19 1.5"
        fill="none"
        className="stroke-signal"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhenSection({ service, page }: Props) {
  const [first, ...rest] = page.explanation;
  const headingId = `when-${service.slug}`;
  return (
    <div className="mx-auto grid max-w-content gap-8 px-gutter py-8 lg:grid-cols-12 lg:gap-7">
      <div className="flex flex-col gap-5 lg:col-span-6">
        <p className="max-w-measure font-serif text-xl leading-tight text-ink">{first}</p>
        {rest.map((p, i) => (
          <p key={i} className="max-w-measure text-base leading-body text-ink">
            {p}
          </p>
        ))}
      </div>

      <section aria-labelledby={headingId} className="lg:col-span-5 lg:col-start-8">
        <Unfold>
          <div
            className="relative rotate-tilt-1 bg-paper p-5 shadow-lift-2 rule md:p-6"
            style={{ backgroundImage: textureUrl("paper-lined") }}
          >
            <Tape position="top" size="md" tilt={-2} />
            <h2 id={headingId} className="font-display text-2xl leading-display font-bold text-ink">
              מתי צריך את זה
            </h2>
            <p className="mt-3 text-sm leading-body text-ink-soft">{page.signsNote}</p>
            <ul className="mt-5 flex flex-col gap-3">
              {service.signs.map((sign) => (
                <li
                  key={sign}
                  className="flex items-start gap-3 bg-paper/80 py-1 text-base leading-tight font-medium text-ink"
                >
                  <TickBox />
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </div>
        </Unfold>
      </section>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* 3. What I do on the spot                                          */
/* ---------------------------------------------------------------- */

const STEP_TILT: Tilt[] = [-1, 1, 0, -1];
const STEP_OFFSET = ["", "md:mt-8", "md:-mt-4", "md:mt-4"];

function StepsSection({ service, page }: Props) {
  const headingId = `steps-${service.slug}`;
  return (
    <section
      aria-labelledby={headingId}
      className="bg-paper-2 py-9 rule-b rule-t"
      style={{ backgroundImage: textureUrl("paper-graph") }}
    >
      <div className="mx-auto max-w-content px-gutter">
        <SectionHeader
          id={headingId}
          label={`כרטיס עבודה ${service.number} · שלבים`}
          title="מה אני עושה במקום"
          className="bg-paper-2/90"
        />
        <ol className="mt-8 grid gap-6 md:grid-cols-2 md:gap-x-7">
          {service.steps.map((step, i) => (
            <li
              key={step}
              className={cx(
                "relative bg-paper p-5 shadow-lift-2 rule md:p-6",
                STEP_OFFSET[i],
                STEP_TILT[i] === 1 && "md:rotate-tilt-1",
                STEP_TILT[i] === -1 && "md:-rotate-tilt-1",
              )}
            >
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="font-display text-3xl leading-display font-bold text-signal"
                >
                  <span dir="ltr">{i + 1}</span>
                </span>
                <div className="flex flex-col gap-2 pt-1">
                  <h3 className="text-lg leading-tight font-bold text-ink">
                    <span className="sr-only">שלב {i + 1}: </span>
                    {step}
                  </h3>
                  {page.stepDetails[i] && (
                    <p className="text-base leading-body text-ink-soft">{page.stepDetails[i]}</p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* 4. Until I arrive + 5. work photo                                 */
/* ---------------------------------------------------------------- */

function WarningGlyph() {
  // Hand-cut warning triangle, like the one in the boot.
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="mt-1 size-5 shrink-0">
      <path d="M12.2 2.6 22.4 20.8 1.8 21.2Z" className="fill-signal" />
      <path d="M12.1 8.4 17.3 18 6.9 18.2Z" className="fill-paper" />
    </svg>
  );
}

function UntilSection({ service, page }: Props) {
  const headingId = `until-${service.slug}`;
  const photo = photos[`service-${service.slug}`];
  return (
    <section aria-labelledby={headingId} className="mx-auto max-w-content px-gutter py-9">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-7">
        <Unfold className="lg:col-span-6">
          <div className="relative -rotate-tilt-1 bg-paper shadow-lift-3 rule-thick">
            <h2
              id={headingId}
              className="bg-signal px-5 pt-4 pb-3 font-display text-2xl leading-display font-bold text-white md:px-6"
            >
              מה כדאי לעשות עד שאגיע
            </h2>
            <ul className="flex flex-col gap-4 p-5 md:p-6">
              <li className="flex items-start gap-3 pb-4 text-lg leading-tight font-bold text-ink rule-dashed-b">
                <WarningGlyph />
                <span>{service.untilArrival}</span>
              </li>
              {page.safety.map((tip) => (
                <li key={tip} className="flex items-start gap-3 text-base leading-body text-ink">
                  <WarningGlyph />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </Unfold>

        <div className="lg:col-span-6 lg:mt-8">
          <PhotoFrame
            src={photo.src}
            alt={PHOTO_ALT[service.slug]}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 64rem) 40vw, 90vw"
            holder="corners"
            tilt={2}
            lift={2}
            cut={((Number(service.number) % 3) + 1) as 1 | 2 | 3}
          />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* 6. Service FAQ                                                     */
/* ---------------------------------------------------------------- */

function FaqSection({ service, page }: Props) {
  const headingId = `faq-${service.slug}`;
  if (page.faq.length === 0) return null;
  return (
    <section aria-labelledby={headingId} className="mx-auto max-w-content px-gutter py-8">
      <div className="lg:w-2/3">
        <SectionHeader
          id={headingId}
          label="שאלות ותשובות"
          title={`שואלים אותי על ${service.title}`}
          size="md"
        />
        <Drawer
          className="mt-6"
          items={page.faq.map((f, i) => ({
            id: `${service.slug}-q${i}`,
            title: f.q,
            content: f.a,
          }))}
        />
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* 7. Related services + CTA                                          */
/* ---------------------------------------------------------------- */

const RELATED_TILT: Tilt[] = [-1, 2];

function RelatedSection({ service }: { service: Service }) {
  const related = service.related
    .map((slug) => getService(slug))
    .filter((s): s is Service => Boolean(s));
  if (related.length === 0) return null;
  const headingId = `related-${service.slug}`;
  return (
    <section aria-labelledby={headingId} className="mx-auto max-w-content px-gutter py-8">
      <h2 id={headingId} className="font-display text-2xl leading-display font-bold text-ink">
        שירותים קשורים
      </h2>
      <ul className="mt-7 grid gap-7 md:grid-cols-12">
        {related.map((s, i) => (
          <li
            key={s.slug}
            className={cx(i === 0 ? "md:col-span-6" : "md:col-span-5 md:col-start-8 md:mt-7")}
          >
            <JobCard
              service={s}
              variant="regular"
              tilt={RELATED_TILT[i] ?? 0}
              illustration={illustrations[`service-${s.slug}`]}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

function CtaSection({ service }: { service: Service }) {
  const headingId = `cta-${service.slug}`;
  return (
    <section aria-labelledby={headingId} className="mx-auto max-w-content px-gutter pt-8 pb-10">
      <Unfold>
        <div className="relative bg-ink px-5 py-8 text-white shadow-lift-4 md:px-8">
          <Tape position="top-end" size="lg" />
          <h2 id={headingId} className="font-display text-3xl leading-display font-bold text-white">
            נתקעת? אני בדרך.
          </h2>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <CallButton source={`service_${service.slug}_cta`} size="lg" showNumber />
            <WhatsAppButton source={`service_${service.slug}_cta`} text={service.whatsappText} />
          </div>
        </div>
      </Unfold>
    </section>
  );
}
