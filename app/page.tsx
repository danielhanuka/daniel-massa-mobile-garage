import { phoneDisplay, telHref, whatsappHref } from "@/lib/contact";
import { site } from "@/lib/content";

/*
 * Phase-1 placeholder home page: proves fonts, paper background and RTL.
 * Replaced by the real sections in phase 3. Texts from docs/04-copy-he.md §1.
 */
export default function Home() {
  const tel = telHref();
  const phone = phoneDisplay();
  const whatsapp = whatsappHref();

  return (
    <div className="mx-auto flex max-w-content flex-col gap-5 px-gutter py-8">
      <p className="font-label text-xs tracking-label text-ink-soft">
        חילוץ דרכים · מוסך נייד · מצברים
      </p>

      <h1 className="font-display text-hero font-bold">נתקעת? אני בדרך.</h1>

      <p className="max-w-measure text-lg">
        מצבר, פנצ&apos;ר, תקלת חשמל או תדלוק שגוי. מגיע אליך עם כל הציוד ומטפל במקום.
      </p>

      {tel && phone && (
        <a
          href={tel}
          className="inline-flex min-h-touch items-center gap-3 self-start rounded-paper bg-volt px-5 py-3 font-bold text-ink no-underline shadow-sticker rule-thick"
        >
          חייג עכשיו · <span dir="ltr">{phone}</span>
        </a>
      )}

      {whatsapp && (
        <a href={whatsapp} className="self-start underline">
          או שלח וואטסאפ עם מיקום
        </a>
      )}

      <p className="max-w-measure font-serif text-xl">{site.ownerTitle}</p>
    </div>
  );
}
