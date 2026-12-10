"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/ContactButtons";
import { IndexTab, type IndexTabColor } from "@/components/ui/IndexTab";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { Drawer } from "@/components/ui/Drawer";
import { FormField, Honeypot } from "@/components/ui/FormField";
import { completeFaq, pickerServices, services, site } from "@/lib/content";

/* Styleguide: interactive (IndexTab, Tabs, Drawer, FormField). Client
   component because the controlled examples hold state. Copy from
   docs/04-copy-he.md and content/*.json. */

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

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <h3 className="font-display text-2xl leading-display font-bold">{title}</h3>
      {children}
    </div>
  );
}

const tabColors: IndexTabColor[] = ["signal", "petrol", "mint", "kraft", "ink", "paper"];

/* "מה קרה?" picker: six tabs, a short card after a choice. */
const pickerItems: TabItem[] = pickerServices.map((service, i) => ({
  id: service.slug,
  label: service.pickerLabel,
  color: tabColors[i % tabColors.length],
  content: (
    <div className="flex flex-col gap-4">
      <p className="font-label text-xs font-bold tracking-label text-ink-soft">מה לעשות עד שאגיע</p>
      <p className="max-w-measure text-lg leading-body text-ink">{service.untilArrival}</p>
      <div>
        <WhatsAppButton
          source="styleguide-picker"
          text={service.whatsappText}
          label="שלח לי בוואטסאפ"
        />
      </div>
    </div>
  ),
}));

const serviceItems: TabItem[] = services.map((service) => ({
  id: service.slug,
  label: service.title,
  content: (
    <div className="flex flex-col gap-2">
      <p className="font-label text-xs font-bold tracking-label text-ink-soft">
        כרטיס {service.number}
      </p>
      <p className="max-w-measure text-base leading-body">{service.cardLine}</p>
    </div>
  ),
}));

const verticalItems: TabItem[] = services.slice(0, 4).map((service, i) => ({
  id: service.slug,
  label: service.title,
  color: (["petrol", "mint", "kraft", "signal"] as const)[i],
  content: <p className="max-w-measure text-base leading-body">{service.intro}</p>,
}));

const faqItems = completeFaq.map((item, i) => ({
  id: `faq-${i}`,
  title: item.q,
  content: <p>{item.a}</p>,
}));

export function InteractiveSection() {
  const [service, setService] = useState<string | null>("battery");
  const [errors, setErrors] = useState<{ phone?: string }>({
    phone: "המספר נראה חסר. בדוק שוב.",
  });

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const phone = String(new FormData(event.currentTarget).get("phone") ?? "");
    setErrors(phone.replace(/\D/g, "").length < 9 ? { phone: "המספר נראה חסר. בדוק שוב." } : {});
  }

  const selectedService = services.find((s) => s.slug === service);

  return (
    <section aria-labelledby="sg-interactive" className="flex flex-col gap-8">
      <SectionHeader
        id="sg-interactive"
        label="תיק 00 · לשוניות, מגירות וטפסים"
        page="03"
        title="מה קרה? שואלים אותי הרבה"
      />

      {/* ---------------- IndexTab ---------------- */}
      <Block title="IndexTab">
        <Group
          title="צבעים: signal · petrol · mint · kraft · ink · paper — לא פעיל מול פעיל"
          note="לא פעילה: נייר עם פס צבע, נדחפת לדף · ריחוף/פוקוס: עולה חצי צעד · פעילה: צבע מלא ומוארכת. בלי צהוב: הוא שמור לחיוג."
        >
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-end gap-1 rule-b">
              {tabColors.map((color, i) => (
                <IndexTab key={color} color={color}>
                  {pickerServices[i]?.pickerLabel}
                </IndexTab>
              ))}
            </div>
            <div className="flex flex-wrap items-end gap-1 rule-b">
              {tabColors.map((color, i) => (
                <IndexTab key={color} color={color} active>
                  {pickerServices[i]?.pickerLabel}
                </IndexTab>
              ))}
            </div>
          </div>
        </Group>

        <Group
          title="כקישורים (ניווט) · מושבתת"
          note="href → next/link; הלשונית הפעילה מקבלת aria-current=page. מושבתת: נייר דהוי."
        >
          <nav aria-label="דוגמת ניווט" className="flex flex-wrap items-end gap-1 rule-b">
            {site.nav.map((item, i) => (
              <IndexTab key={item.href} href={item.href} color="petrol" active={i === 0}>
                {item.label}
              </IndexTab>
            ))}
            <IndexTab color="petrol" disabled>
              {site.nav[0]?.label}
            </IndexTab>
          </nav>
        </Group>

        <Group title="אנכית · בולטת מקצה הדף (ימין ב-RTL)">
          <div className="flex w-max flex-col gap-1 rule-e">
            {site.nav.slice(0, 3).map((item, i) => (
              <IndexTab
                key={item.href}
                href={item.href}
                orientation="vertical"
                color={(["signal", "mint", "kraft"] as const)[i]}
                active={i === 1}
              >
                {item.label}
              </IndexTab>
            ))}
          </div>
        </Group>
      </Block>

      {/* ---------------- Tabs ---------------- */}
      <Block title="Tabs">
        <Group
          title="בורר ״מה קרה?״ · בלי בחירה התחלתית"
          note="allowEmpty: הכרטיס נפתח רק אחרי בחירה. חיצים: ב-RTL חץ שמאלה = הלשונית הבאה; Home/End. activation=auto."
        >
          <div className="flex flex-col gap-3">
            <h5 id="sg-picker-title" className="font-display text-3xl leading-display">
              מה קרה?
            </h5>
            <p className="max-w-measure text-base text-ink-soft">
              בחר, ותישלח אליי הודעה מוכנה. נשאר רק לצרף מיקום.
            </p>
            <Tabs items={pickerItems} allowEmpty labelledBy="sg-picker-title" />
          </div>
        </Group>

        <Group
          title="נשלט · הפעלה ידנית · גלילה אופקית"
          note="value + onValueChange; activation=manual (חיצים מזיזים פוקוס, Enter/רווח בוחרים); overflow=scroll לשורה אחת שנגללת בנייד."
        >
          <p className="font-label text-sm text-ink-soft" aria-live="polite">
            נבחר: {selectedService?.title ?? "—"}
          </p>
          <Tabs
            items={serviceItems}
            value={service}
            onValueChange={setService}
            activation="manual"
            overflow="scroll"
            color="mint"
            label="השירותים"
          />
        </Group>

        <Group title="אנכית" note="orientation=vertical: חץ למטה/למעלה. הלשוניות בולטות מצד ימין.">
          <Tabs items={verticalItems} orientation="vertical" label="שירותים נבחרים" />
        </Group>
      </Block>

      {/* ---------------- Drawer ---------------- */}
      <Block title="Drawer">
        <Group
          title="שאלות נפוצות · type=single"
          note="כל מגירה: כותרת עם כפתור aria-expanded. פתיחה אחת בכל פעם. חיפוש בדף (Ctrl+F) פותח את המגירה הנכונה."
        >
          <Drawer items={faqItems} headingLevel={5} />
        </Group>
        <Group title="type=multiple · הראשונה פתוחה">
          <Drawer
            items={faqItems.slice(0, 3)}
            type="multiple"
            defaultOpen={[faqItems[0]?.id ?? ""]}
            headingLevel={5}
          />
        </Group>
      </Block>

      {/* ---------------- FormField ---------------- */}
      <Block title="FormField">
        <Group
          title="טופס קשר · עם שגיאה"
          note="פוקוס: קו פטרול עבה נמתח מימין · שגיאה: חותמת אדומה + aria-invalid + aria-describedby. שלח עם מספר מלא כדי לנקות את השגיאה."
        >
          <form
            noValidate
            onSubmit={onSubmit}
            className="relative flex max-w-measure flex-col gap-6 rounded-paper bg-paper p-5 shadow-lift-2 rule sm:p-6"
          >
            <FormField number="01" label="שם" name="name" autoComplete="name" required />
            <FormField
              number="02"
              label="טלפון"
              name="phone"
              type="tel"
              required
              error={errors.phone}
            />
            <FormField
              number="03"
              as="textarea"
              label="מה קרה?"
              name="message"
              hint="ספר לי בשתי מילים מה קורה, ואם אפשר צרף תמונה או סרטון קצר."
            />
            <Honeypot />
            <div>
              <Button variant="secondary" type="submit">
                שלח לדניאל
              </Button>
            </div>
          </form>
        </Group>

        <Group title="בחירה · מושבת">
          <div className="flex max-w-measure flex-col gap-6 rounded-paper bg-paper p-5 shadow-lift-1 sm:p-6">
            <FormField as="select" label="מה קרה?" name="fault" defaultValue="">
              <option value="" disabled>
                —
              </option>
              {pickerServices.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.pickerLabel}
                </option>
              ))}
            </FormField>
            <FormField label="שם" name="name-disabled" disabled defaultValue="דניאל" />
          </div>
        </Group>
      </Block>
    </section>
  );
}
