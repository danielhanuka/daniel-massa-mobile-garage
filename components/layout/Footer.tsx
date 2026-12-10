import Link from "next/link";
import { present, reviews, site } from "@/lib/content";
import { phoneDisplay } from "@/lib/contact";
import { ContactLink } from "@/components/layout/EmergencyBar";
import { ChatGlyph, PhoneGlyph } from "@/components/ui/ContactButtons";

/*
 * Site footer (task 2.11): the back of the binder. An ink spine with a paper
 * label, then the kraft back cover: contact (phone, WhatsApp, owner · area ·
 * hours), links, social, legal, copyright.
 *
 * Every site.json field goes through present(): "[למלא…" placeholders and
 * empty values render nothing (whole blocks disappear with them).
 * Below `md` the footer pads its block end so the fixed EmergencyBar never
 * covers it.
 */

const businessName = present(site.businessName);
const tagline = present(site.tagline);
const owner = present(site.owner);
const serviceArea = present(site.serviceArea);
const hours = present(site.hours);
const email = present(site.email);

const nav = site.nav.filter(
  (item) =>
    present(item.label) &&
    present(item.href) &&
    !(item.href.includes("#reviews") && reviews.length === 0),
);

const legal = [
  { label: "הצהרת נגישות", href: "/accessibility" },
  { label: "מדיניות פרטיות", href: "/privacy" },
];

type Social = { label: string; extra?: string; href: string | null };
const social: Social[] = [
  { label: "אינסטגרם", href: present(site.social.instagram) },
  { label: "פייסבוק", href: present(site.social.facebook) },
  { label: "פייסבוק", extra: "קישור נוסף", href: present(site.social.facebookSecondary) },
  { label: "טיקטוק", href: present(site.social.tiktok) },
  { label: "גוגל", extra: "פרופיל העסק", href: present(site.social.googleBusiness) },
].filter((s) => s.href !== null);

/* Copy: "דניאל, מכונאי מוסמך · [אזור] · [שעות]" — missing parts drop out. */
const aboutLine = [owner && `${owner}, מכונאי מוסמך`, serviceArea, hours]
  .filter(Boolean)
  .join(" · ");

const linkClass =
  "inline-flex min-h-touch items-center font-bold text-ink underline decoration-ink-soft underline-offset-4 hover:decoration-signal";

const headingClass = "font-label text-xs tracking-label text-ink";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

/* A brass rivet on the spine (decorative). */
function Rivet() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" className="size-4 shrink-0">
      <circle cx="8" cy="8" r="6.5" className="fill-kraft stroke-paper" strokeWidth="1.5" />
      <circle cx="8" cy="8" r="2" className="fill-ink" />
    </svg>
  );
}

export function Footer() {
  const phone = phoneDisplay();
  const name = businessName ?? tagline;

  return (
    <footer className="bg-kraft pb-[calc(var(--space-6)+var(--emergency-bar-h)+env(safe-area-inset-bottom))] text-ink md:pb-6">
      {/* Spine */}
      <div className="bg-ink py-4">
        <div className="mx-auto flex max-w-content items-center gap-4 px-gutter">
          <Rivet />
          {name && (
            <p className="rule bg-paper px-4 py-2 shadow-lift-1">
              <span className="block font-display text-2xl leading-display font-bold">{name}</span>
              {businessName && tagline && (
                <span className="block font-label text-xs tracking-label">{tagline}</span>
              )}
            </p>
          )}
          <span aria-hidden="true" className="h-px flex-1 border-t border-dashed border-kraft" />
          <Rivet />
        </div>
      </div>

      {/* Back cover */}
      <div className="mx-auto grid max-w-content gap-7 px-gutter pt-7 pb-6 md:grid-cols-3">
        <section aria-labelledby="footer-contact" className="flex flex-col gap-2">
          <h2 id="footer-contact" className={headingClass}>
            קשר
          </h2>
          {phone && (
            <ContactLink
              kind="call"
              source="footer"
              className="inline-flex min-h-touch items-center gap-2 self-start font-bold text-ink no-underline"
            >
              <PhoneGlyph />
              <span dir="ltr" className="text-xl leading-tight underline decoration-ink-soft underline-offset-4">
                {phone}
              </span>
            </ContactLink>
          )}
          <ContactLink kind="whatsapp" source="footer" className={`${linkClass} gap-2 self-start`}>
            <ChatGlyph />
            וואטסאפ
          </ContactLink>
          {email && (
            <a href={`mailto:${email}`} className={`${linkClass} self-start`}>
              <span dir="ltr">{email}</span>
            </a>
          )}
          {aboutLine && <p className="max-w-measure text-sm">{aboutLine}</p>}
        </section>

        <nav aria-label="קישורים בתחתית" className="flex flex-col gap-2">
          <h2 className={headingClass}>באתר</h2>
          <ul className="grid grid-cols-2 gap-x-5">
            {[...nav, ...legal].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {social.length > 0 && (
          <section aria-labelledby="footer-social" className="flex flex-col gap-2">
            <h2 id="footer-social" className={headingClass}>
              ברשת
            </h2>
            <ul className="flex flex-wrap gap-x-5">
              {social.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {s.label}
                    {s.extra && <span className="sr-only"> ({s.extra})</span>}
                    <span className="sr-only"> (נפתח בלשונית חדשה)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Cut line + copyright */}
      <div className="mx-auto max-w-content px-gutter">
        <p className="rule-dashed-t pt-4 font-label text-xs">
          © <CopyrightYear /> {name}
        </p>
      </div>
    </footer>
  );
}
