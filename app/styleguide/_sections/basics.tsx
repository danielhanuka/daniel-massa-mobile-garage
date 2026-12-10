import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { CallButton, WhatsAppButton } from "@/components/ui/ContactButtons";
import { TextLink } from "@/components/ui/TextLink";
import { Sticker } from "@/components/ui/Sticker";
import { Tape } from "@/components/ui/Tape";
import { Stamp } from "@/components/ui/Stamp";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { JobCard } from "@/components/ui/JobCard";
import { getService, services } from "@/lib/content";

/* Styleguide: basics (Button, contact buttons, TextLink, Sticker, Tape,
   Stamp, SectionHeader, JobCard). Copy from docs/04-copy-he.md. */

function Group({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h4 className="font-label text-sm font-bold tracking-label text-ink">{title}</h4>
        {note && <p className="max-w-measure text-sm text-ink-soft">{note}</p>}
      </div>
      {children}
    </div>
  );
}

function Row({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`flex flex-wrap items-center gap-5 ${className}`}>{children}</div>;
}

function Sheet({
  children,
  tone = "paper-2",
  className = "",
}: {
  children: ReactNode;
  tone?: "paper" | "paper-2" | "kraft";
  className?: string;
}) {
  const bg = { paper: "bg-paper", "paper-2": "bg-paper-2", kraft: "bg-kraft" }[tone];
  return (
    <div className={`relative rounded-paper p-5 shadow-lift-1 sm:p-6 ${bg} ${className}`}>
      {children}
    </div>
  );
}

export function BasicsSection() {
  const battery = getService("battery");
  const mobile = getService("mobile-garage");
  const regulars = services.filter((s) => !s.featured).slice(0, 3);

  return (
    <section aria-labelledby="sg-basics" className="flex flex-col gap-8">
      <SectionHeader
        id="sg-basics"
        label="תיק 00 · רכיבי בסיס"
        page="01"
        title="כפתורים, מדבקות וכרטיסים"
      />

      {/* ---------------- Button ---------------- */}
      <div className="flex flex-col gap-6">
        <h3 className="font-display text-2xl leading-display font-bold">Button</h3>

        <Group
          title="ראשי · primary (מדבקה צהובה)"
          note="ריחוף: מתרוממת 2px והצל גדל · לחיצה: נלחצת לדף והצל נעלם · פוקוס: טבעת פטרול · מושבת: נייר דהוי."
        >
          <Row>
            <Button variant="primary">חייג עכשיו</Button>
            <Button variant="primary" size="lg">
              חייג עכשיו
            </Button>
            <Button variant="primary" type="submit">
              שלח לדניאל
            </Button>
            <Button variant="primary" disabled>
              שלח לדניאל
            </Button>
          </Row>
        </Group>

        <Group title="משני · secondary (לשונית נייר)" note="ריחוף: מתמלאת בנייר שני.">
          <Row>
            <Button href="/gallery">לכל האלבום</Button>
            <Button href="/about" size="lg">
              לסיפור המלא
            </Button>
            <Button>נגן סרטון</Button>
            <Button disabled>נגן סרטון</Button>
          </Row>
        </Group>

        <Group title="טקסט · text (קו מצויר ביד)" note="ריחוף ופוקוס: הקו מצטייר מחדש.">
          <Row>
            <Button variant="text" href="/about">
              לסיפור המלא
            </Button>
            <Button variant="text" href="/gallery" size="lg">
              לכל האלבום
            </Button>
            <Button variant="text" disabled>
              לכל הביקורות בגוגל
            </Button>
          </Row>
        </Group>
      </div>

      {/* ---------------- Contact buttons ---------------- */}
      <div className="flex flex-col gap-6">
        <h3 className="font-display text-2xl leading-display font-bold">
          CallButton · WhatsAppButton
        </h3>

        <Group title="חיוג" note="מתוך lib/contact. אין מספר: הכפתור לא מוצג. המספר תמיד LTR.">
          <Row className="items-start">
            <CallButton source="styleguide" />
            <CallButton source="styleguide" label="חייג לדניאל" />
            <CallButton source="styleguide" size="lg" showNumber />
          </Row>
        </Group>

        <Group title="וואטסאפ · solid / secondary / text">
          <Row>
            <WhatsAppButton source="styleguide" label="וואטסאפ" />
            <WhatsAppButton
              source="styleguide"
              size="lg"
              text={battery?.whatsappText}
              label="שלח: הרכב לא מתניע"
            />
            <WhatsAppButton source="styleguide" variant="secondary" label="שלח וואטסאפ" />
            <WhatsAppButton source="styleguide" variant="text" label="או שלח וואטסאפ עם מיקום" />
          </Row>
        </Group>

        <Group title="צירוף: כריכה אחורית">
          <Sheet tone="kraft" className="flex flex-col items-start gap-5">
            <p className="font-display text-2xl leading-display font-bold">
              שמור את המספר. יום אחד תודה לי.
            </p>
            <Row>
              <CallButton source="styleguide" size="lg" showNumber />
              <WhatsAppButton source="styleguide" size="lg" label="וואטסאפ" />
            </Row>
          </Sheet>
        </Group>
      </div>

      {/* ---------------- TextLink ---------------- */}
      <div className="flex flex-col gap-6">
        <h3 className="font-display text-2xl leading-display font-bold">TextLink</h3>
        <Group title="עצמאי ובתוך טקסט">
          <Row>
            <TextLink href="/about">לסיפור המלא</TextLink>
            <TextLink href="/gallery">לכל האלבום</TextLink>
          </Row>
          <p className="max-w-measure text-base">
            גדלתי בין מפתחות שוודיים, ריח של שמן וקופסאות ברגים.{" "}
            <TextLink href="/about" inline>
              לסיפור המלא
            </TextLink>
          </p>
        </Group>
      </div>

      {/* ---------------- Sticker / Tape / Stamp ---------------- */}
      <div className="flex flex-col gap-6">
        <h3 className="font-display text-2xl leading-display font-bold">Sticker · Tape · Stamp</h3>

        <Group title="Sticker · צבעים" note="מנטה, אדום, פטרול, נייר. אף פעם לא צהוב.">
          <Row className="gap-6">
            <Sticker color="mint" tilt={-2}>
              נולדתי במוסך
            </Sticker>
            <Sticker color="signal" tilt={1}>
              דור שלישי
            </Sticker>
            <Sticker color="petrol" tilt={-1}>
              מכונאי מוסמך
            </Sticker>
            <Sticker color="paper" tilt={2}>
              דור שלישי
            </Sticker>
          </Row>
        </Group>

        <Group title="Sticker · גדלים והטיה">
          <Row className="gap-6">
            <Sticker color="mint" size="sm" decorative>
              01
            </Sticker>
            <Sticker color="paper" size="md" tilt={3}>
              נולדתי במוסך
            </Sticker>
            <Sticker color="mint" size="lg" tilt={-3}>
              הטיפול הבא: כשתצטרך
            </Sticker>
          </Row>
        </Group>

        <Group title="Tape · מיקומים" note="קצוות קרועים, תמיד דקורטיבי.">
          <div className="grid gap-7 px-5 pt-4 pb-4 sm:grid-cols-2">
            <Sheet tone="paper" className="min-h-9">
              <Tape position="top" />
              <p className="font-label text-xs tracking-label text-ink-soft">top</p>
            </Sheet>
            <Sheet tone="paper" className="min-h-9">
              <Tape position="top-start" size="sm" />
              <Tape position="top-end" size="sm" />
              <p className="text-center font-label text-xs tracking-label text-ink-soft">
                top-start · top-end
              </p>
            </Sheet>
            <Sheet tone="paper" className="min-h-9">
              <Tape position="bottom-start" size="sm" />
              <Tape position="bottom-end" size="sm" />
              <p className="text-center font-label text-xs tracking-label text-ink-soft">
                bottom-start · bottom-end
              </p>
            </Sheet>
            <Sheet
              tone="paper"
              className="flex min-h-9 flex-wrap items-center justify-center gap-5"
            >
              <Tape position="none" size="sm" tilt={2} />
              <Tape position="none" size="md" tilt={-1} />
              <Tape position="none" size="lg" tilt={1} />
            </Sheet>
          </div>
        </Group>

        <Group title="Stamp · מלבנית ועגולה" note="דיו אדום לא אחיד. על נייר בלבד, לא על קראפט.">
          <Row className="gap-6">
            <Stamp size="sm">טופל</Stamp>
            <Stamp>מכונאי מוסמך</Stamp>
            <Stamp size="lg" tilt={2}>
              דור שלישי
            </Stamp>
            <Stamp shape="round" ring="חילוץ דרכים · מוסך נייד · מצברים ·">
              דור שלישי
            </Stamp>
            <Stamp shape="round" size="sm" tilt={3} decorative>
              01
            </Stamp>
            <Stamp shape="round" size="lg" tilt={-1} ring="מכונאי מוסמך · דור שלישי במקצוע ·">
              נולדתי במוסך
            </Stamp>
          </Row>
        </Group>
      </div>

      {/* ---------------- SectionHeader ---------------- */}
      <div className="flex flex-col gap-6">
        <h3 className="font-display text-2xl leading-display font-bold">SectionHeader</h3>
        <Group title="תווית, כותרת, עמוד ופתיח">
          <SectionHeader
            as="h4"
            label="תיק 02 · מה אני עושה"
            page="02"
            title="הכול מגיע אליך"
            lead="מוסך שלם על גלגלים. רוב התקלות נפתרות במקום, בלי גרר ובלי לחכות לתור."
          />
        </Group>
        <Group title="בלי פתיח, גודל md">
          <SectionHeader
            as="h4"
            size="md"
            label="תיק 03 · שלושה צעדים"
            page={3}
            title="שיחה אחת, ואני בדרך"
          />
        </Group>
      </div>

      {/* ---------------- JobCard ---------------- */}
      <div className="flex flex-col gap-6">
        <h3 className="font-display text-2xl leading-display font-bold">JobCard</h3>
        <Group
          title="מודגש · featured"
          note="ריחוף/פוקוס: מתרומם ומסתובב מעלה אחת. כל הכרטיס לחיץ דרך קישור אחד."
        >
          <div className="grid gap-7 pt-3 md:grid-cols-2">
            {battery && <JobCard service={battery} tilt={-1} />}
            {mobile && <JobCard service={mobile} tilt={1} />}
          </div>
        </Group>
        <Group title="רגיל · regular">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {regulars.map((s, i) => (
              <JobCard key={s.slug} service={s} tilt={i === 1 ? 2 : i === 2 ? -1 : 0} />
            ))}
          </div>
        </Group>
      </div>
    </section>
  );
}
