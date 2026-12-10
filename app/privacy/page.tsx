import type { Metadata } from "next";
import type { ReactNode } from "react";
import { present, site } from "@/lib/content";
import { phoneDisplay, telHref, whatsappHref } from "@/lib/contact";
import { textureUrl } from "@/lib/media";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TextLink } from "@/components/ui/TextLink";

export const metadata: Metadata = {
  title: "מדיניות פרטיות",
  description:
    "מה האתר אוסף ומה לא: בלי עוגיות שיווק, טופס הקשר נפתח בוואטסאפ ולא נשמר, ומדידת ביקורים אנונימית ומצטברת.",
  alternates: { canonical: "/privacy" },
};

/*
 * Draft privacy policy describing what the site REALLY does. For the
 * owner's review; not reviewed by a lawyer.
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

export default function PrivacyPage() {
  const tel = telHref();
  const phone = phoneDisplay();
  const wa = whatsappHref("שלום, יש לי שאלה על הפרטיות באתר:");
  const who = businessName ?? "האתר";

  return (
    <div className="overflow-x-clip py-8" style={{ backgroundImage: textureUrl("paper-kraft") }}>
      <article
        aria-labelledby="privacy-title"
        className="relative mx-auto flex max-w-content flex-col gap-7 px-gutter"
      >
        <div className="mx-auto flex w-full flex-col gap-7 bg-paper p-6 shadow-lift-3 md:p-8 lg:w-2/3 lg:rotate-tilt-1">
          <SectionHeader
            as="h1"
            id="privacy-title"
            size="lg"
            label="מסמך · פרטיות"
            title="מדיניות פרטיות"
          />
          <p className="w-fit bg-paper-2 px-3 py-1 font-label text-sm tracking-label text-ink">
            עודכן לאחרונה: דצמבר 2026
          </p>

          <Block id="privacy-short" title="בקצרה">
            <p>
              {who} לא מוכר מידע, לא משתמש בעוגיות שיווק ולא שומר את מה שכתבת בטופס. כל מה שצריך כדי
              לעזור לך עובר בשיחת טלפון או בוואטסאפ, כשאתה בוחר לפנות.
            </p>
          </Block>

          <Block id="privacy-form" title="טופס הקשר">
            <p>
              כשממלאים את הטופס (שם, טלפון ומה קרה) ולוחצים &quot;שלח לדניאל&quot;, הפרטים לא נשלחים
              לשרת ולא נשמרים באתר. הם נפתחים כהודעה מוכנה בוואטסאפ, ורק אם תלחץ שם &quot;שלח&quot;
              ההודעה תגיע{owner ? ` ל${owner}` : ""}. מאותו רגע ההודעה נמצאת בוואטסאפ, כמו כל הודעה
              אחרת שאתה שולח.
            </p>
          </Block>

          <Block id="privacy-calls" title="חיוג ווואטסאפ">
            <p>
              כפתורי החיוג והוואטסאפ פותחים את אפליקציית הטלפון או את וואטסאפ במכשיר שלך. האתר לא
              מבקש הרשאת מיקום. אם תשלח מיקום, זה יקרה בתוך וואטסאפ ובבחירתך.
            </p>
          </Block>

          <Block id="privacy-analytics" title="מדידת ביקורים">
            <p>
              האתר משתמש ב-Vercel Analytics כדי לדעת כמה אנשים מבקרים ואילו עמודים עוזרים. המדידה לא
              משתמשת בעוגיות, לא מזהה אותך באופן אישי ומציגה נתונים מצטברים בלבד. בנוסף נספרות
              לחיצות על כפתורי החיוג והוואטסאפ ושליחת הטופס, עם שם המקטע שבו לחצת, כדי לדעת מה עובד.
              תוכן ההודעות ומספרי הטלפון לא נשלחים למדידה.
            </p>
          </Block>

          <Block id="privacy-cookies" title="עוגיות">
            <p>אין באתר עוגיות שיווק או פרסום, ולכן אין באנר הסכמה.</p>
          </Block>

          <Block id="privacy-hosting" title="אחסון">
            <p>
              האתר מתארח ב-Vercel. כמו כל שרת אינטרנט, שרתי האחסון רושמים פרטים טכניים של בקשות
              (למשל כתובת IP וסוג דפדפן) לצורכי אבטחה ותפעול. הגופנים באתר נטענים מהאתר עצמו, בלי
              פנייה לשרתי Google.
            </p>
          </Block>

          <Block id="privacy-links" title="קישורים לאתרים אחרים">
            <p>
              באתר יש קישורים לוואטסאפ, לאינסטגרם ולפייסבוק. כשעוברים אליהם חלה מדיניות הפרטיות של
              אותם שירותים.
            </p>
          </Block>

          {(tel || wa || email) && (
            <Block id="privacy-contact" title="שאלות">
              <p>יש שאלה על הפרטיות, או בקשה לגבי מידע שלך? אפשר לפנות:</p>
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
            </Block>
          )}
        </div>
      </article>
    </div>
  );
}
