import type { Metadata } from "next";
import type { ReactNode } from "react";
import { present, site } from "@/lib/content";
import { phoneDisplay, telHref, whatsappHref } from "@/lib/contact";
import { textureUrl } from "@/lib/media";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TextLink } from "@/components/ui/TextLink";

export const metadata: Metadata = {
  title: "הצהרת נגישות",
  description:
    "הצהרת הנגישות של האתר: מה נעשה כדי שהאתר יתאים לתקן הישראלי 5568 ול-WCAG 2.1 ברמה AA, מגבלות ידועות ואיך לדווח על בעיה.",
  alternates: { canonical: "/accessibility" },
};

/*
 * Draft accessibility statement (Israeli Equal Rights for Persons with
 * Disabilities regulations, reg. 35; IS 5568 / WCAG 2.1 AA). For the owner's
 * review: it states only what the site really does and has not been
 * reviewed by a lawyer or audited by an accessibility expert.
 */

const businessName = present(site.businessName);
const owner = present(site.owner);
const email = present(site.email);

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <h2 id={id} className="font-label text-lg font-bold tracking-label text-ink rule-b">
        {title}
      </h2>
      <div className="flex flex-col gap-3 text-base leading-body text-ink">{children}</div>
    </section>
  );
}

export default function AccessibilityPage() {
  const tel = telHref();
  const phone = phoneDisplay();
  const wa = whatsappHref("שלום, אני רוצה לדווח על בעיית נגישות באתר:");

  return (
    <div className="overflow-x-clip py-8" style={{ backgroundImage: textureUrl("paper-kraft") }}>
      <article
        aria-labelledby="a11y-title"
        className="relative mx-auto flex max-w-content flex-col gap-7 px-gutter"
      >
        <div className="mx-auto flex w-full flex-col gap-7 bg-paper p-6 shadow-lift-3 md:p-8 lg:w-2/3 lg:-rotate-tilt-1">
          <SectionHeader
            as="h1"
            id="a11y-title"
            size="lg"
            label="מסמך · נגישות"
            title="הצהרת נגישות"
          />
          <p className="w-fit bg-paper-2 px-3 py-1 font-label text-sm tracking-label text-ink">
            עודכן לאחרונה: דצמבר 2026
          </p>

          <Block id="a11y-intro" title="מחויבות לנגישות">
            <p>
              {businessName ? `${businessName} רוצה` : "אנחנו רוצים"} שכל אחד יוכל להשתמש באתר, כולל
              אנשים עם מוגבלות, ובמיוחד מי שתקוע בצד הדרך עם טלפון ביד. האתר נבנה לפי תקנה 35 לתקנות
              שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התקן הישראלי ת&quot;י 5568
              והנחיות WCAG 2.1 ברמה AA.
            </p>
          </Block>

          <Block id="a11y-done" title="מה נעשה באתר">
            <ul className="flex list-disc flex-col gap-2 ps-5">
              <li>האתר בעברית, מימין לשמאל, עם מבנה כותרות ואזורים (landmarks) ברורים.</li>
              <li>קישור &quot;דלג לתוכן&quot; בתחילת כל עמוד.</li>
              <li>אפשר לנווט בכל האתר במקלדת, עם סימון פוקוס גלוי.</li>
              <li>ניגודיות צבעים לטקסט ולרכיבים ברמה AA.</li>
              <li>כפתורים וקישורים בגודל של 44 פיקסלים לפחות.</li>
              <li>לתמונות יש טקסט חלופי, ותמונות קישוטיות מוסתרות מקוראי מסך.</li>
              <li>לשדות בטופס יש תוויות, והודעות שגיאה מוקראות ומקושרות לשדה.</li>
              <li>
                תפריט, לשוניות, שאלות נפוצות ותצוגת תמונות במסך מלא עובדים לפי דפוסי WAI-ARIA.
              </li>
              <li>
                כשמופעלת במכשיר העדפת &quot;הפחתת תנועה&quot;, האנימציות מצטמצמות לשינוי שקיפות
                בלבד, וכל התוכן זמין גם בלי אנימציה.
              </li>
              <li>אפשר להגדיל את הטקסט בדפדפן עד 200% בלי לאבד תוכן.</li>
            </ul>
          </Block>

          <Block id="a11y-limits" title="מגבלות ידועות">
            <ul className="flex list-disc flex-col gap-2 ps-5">
              <li>
                האתר נבדק בכלים אוטומטיים ובבדיקה ידנית של מקלדת, אבל עדיין לא נבדק על ידי מורשה
                נגישות או מומחה נגישות.
              </li>
              <li>
                קישורים לשירותים חיצוניים (וואטסאפ, אינסטגרם, פייסבוק) מובילים לאתרים שהנגישות שלהם
                באחריות מי שמפעיל אותם.
              </li>
              <li>ייתכן שבחלקים מסוימים עדיין יש בעיות שלא זיהינו. נשמח לשמוע עליהן.</li>
            </ul>
          </Block>

          {(tel || wa || email) && (
            <Block id="a11y-contact" title="נתקלת בבעיה? ספר לי">
              <p>
                אם משהו באתר לא נגיש לך, או שאתה צריך את המידע בדרך אחרת, אפשר לפנות
                {owner ? ` ל${owner}` : ""}. נשתדל לענות ולתקן בהקדם.
              </p>
              <ul className="flex flex-col gap-1">
                {tel && phone && (
                  <li>
                    טלפון:{" "}
                    <TextLink href={tel} inline>
                      <span dir="ltr">{phone}</span>
                    </TextLink>
                  </li>
                )}
                {wa && (
                  <li>
                    <TextLink href={wa} target="_blank" rel="noopener noreferrer" inline>
                      וואטסאפ
                    </TextLink>
                  </li>
                )}
                {email && (
                  <li>
                    מייל:{" "}
                    <TextLink href={`mailto:${email}`} inline>
                      <span dir="ltr">{email}</span>
                    </TextLink>
                  </li>
                )}
              </ul>
              <p>כדאי לציין באיזה עמוד הייתה הבעיה, מה ניסית לעשות ובאיזה מכשיר ודפדפן.</p>
            </Block>
          )}
        </div>
      </article>
    </div>
  );
}
