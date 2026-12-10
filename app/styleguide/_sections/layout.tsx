import type { ReactNode } from "react";
import { EmergencyBar } from "@/components/layout/EmergencyBar";
import { NavTabs } from "@/components/layout/Header";
import { DrawerTabs } from "@/components/layout/NavDrawer";

/*
 * Styleguide: global layout components. Header, Footer and the emergency bar
 * are live on this page itself; here are their notes and static specimens.
 */

const notes: { name: string; file: string; lines: string[] }[] = [
  {
    name: "Header",
    file: "components/layout/Header.tsx",
    lines: [
      "הקצה העליון של הקלסר: שורת טבעות, שם העסק כחותמת דיו שמובילה לדף הבית (בלי שם עסק: שורת התיאור).",
      'מ-md ומעלה: לשוניות אינדקס מ-site.nav. הלשונית הפעילה בפטרול, גבוהה יותר, עם aria-current="page". מספר הטלפון גדול, LTR, קישור tel.',
      'מתחת ל-md: כפתור "תפריט" שפותח את מגירת הקלסר.',
      '"ביקורות" יורד מהניווט כל עוד reviews.json ריק.',
    ],
  },
  {
    name: "NavDrawer",
    file: "components/layout/NavDrawer.tsx",
    lines: [
      "dialog מודאלי במסך מלא: Esc סוגר, הפוקוס חוזר לכפתור, הגלילה ננעלת, נסגר בניווט ובמעבר ל-md.",
      "הלשוניות יוצאות מהשדרה אחת אחרי השנייה; בתנועה מופחתת רק opacity.",
      "בתחתית: חיוג ווואטסאפ.",
    ],
  },
  {
    name: "EmergencyBar",
    file: "components/layout/EmergencyBar.tsx",
    lines: [
      'נייד בלבד, קבוע בתחתית, תמיד גלוי: 64px ועוד safe-area. "חייג לדניאל" בצהוב, "וואטסאפ" בירוק כהה.',
      "לא מוצג כשאין אף מספר. אירוע אנליטיקס עם source: emergency_bar.",
      "ה-Footer מקבל ריפוד תחתון בגובה הפס, כך שהפס לא מכסה תוכן.",
    ],
  },
  {
    name: "Footer",
    file: "components/layout/Footer.tsx",
    lines: [
      "גב הקלסר: שדרת דיו עם תווית, ואחריה כריכת קראפט עם קשר, קישורים, רשתות, נגישות ופרטיות.",
      'כל שדה עובר דרך present(): שעות, אזור ומייל שעדיין "[למלא" פשוט לא מוצגים.',
    ],
  },
];

function Specimen({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="flex flex-col gap-3">
      <figcaption className="font-label text-xs tracking-label text-ink-soft">{label}</figcaption>
      {children}
    </figure>
  );
}

export function LayoutSection() {
  return (
    <section aria-labelledby="sg-layout" className="flex flex-col gap-7">
      <h2 id="sg-layout" className="font-display text-2xl leading-display">
        פריסה: Header · מגירה · פס חירום · Footer
      </h2>

      <dl className="grid gap-5 md:grid-cols-2">
        {notes.map((note) => (
          <div key={note.name} className="flex flex-col gap-2 bg-paper-2 p-5 shadow-lift-1 rule">
            <dt>
              <span className="font-display text-xl leading-display">{note.name}</span>{" "}
              <code dir="ltr" className="font-label text-xs break-all text-ink-soft">
                {note.file}
              </code>
            </dt>
            {note.lines.map((line) => (
              <dd key={line} className="text-sm">
                {line}
              </dd>
            ))}
          </div>
        ))}
      </dl>

      <Specimen label="לשוניות הניווט (דסקטופ): פעילה · רגילה · hover מרים">
        <div className="overflow-x-auto bg-paper-2 px-5 pt-5 rule-b">
          <NavTabs pathname="/about" />
        </div>
      </Specimen>

      <div className="grid items-start gap-7 md:grid-cols-2">
        <Specimen label="מגירת הלשוניות (נייד)">
          <div className="w-full max-w-[calc(var(--space-10)*3)] overflow-hidden bg-paper-2 py-5 ps-5 rule">
            <DrawerTabs pathname="/gallery" />
          </div>
        </Specimen>

        <Specimen label="פס חירום (נייד), בתוך מסגרת 375px">
          <div className="w-full max-w-[calc(var(--space-10)*3)] rule">
            <EmergencyBar specimen />
          </div>
        </Specimen>
      </div>
    </section>
  );
}
