"use client";

import { useState, type ReactNode } from "react";
import type { Review } from "@/lib/content";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { LoopWindow } from "@/components/ui/LoopWindow";
import { ReviewNote } from "@/components/ui/ReviewNote";
import { Unfold } from "@/components/motion/Unfold";
import { PopUp, PopUpLayer } from "@/components/motion/PopUp";
import { Parallax } from "@/components/motion/Parallax";

/*
 * Styleguide: media + motion (PhotoFrame, LoopWindow, ReviewNote, Unfold,
 * PopUp, Parallax). Images and the loop under public/media/_demo are
 * abstract demo shapes, not real work. The review is a layout specimen,
 * not a review.
 */

const DEMO = "media/_demo";

const SPECIMEN_TEXT = "דוגמת תצוגה בלבד. כאן יופיע טקסט של ביקורת אמיתית.";

function specimen(style: Review["style"]): Review {
  return {
    text: SPECIMEN_TEXT,
    name: "שם הלקוח",
    city: "יישוב",
    service: "battery",
    date: "",
    source: "other",
    style,
  };
}

function Specimen({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 inline-block -rotate-tilt-1 bg-signal px-2 py-1 font-label text-xs font-bold tracking-label text-white">
      {children}
    </p>
  );
}

function Demo({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h4 className="font-label text-sm font-bold tracking-label text-ink">{title}</h4>
      {note && <p className="max-w-measure text-sm text-ink-soft">{note}</p>}
      {children}
    </div>
  );
}

function ReplayButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-touch w-fit items-center bg-paper px-4 font-label text-sm font-bold text-ink rule"
    >
      הפעלה חוזרת
    </button>
  );
}

const placeholderCaption = { model: "דגם", year: "שנה", work: "מה נעשה" };

export function MediaSection() {
  const [unfoldKey, setUnfoldKey] = useState(0);
  const [popKey, setPopKey] = useState(0);

  return (
    <section aria-labelledby="sg-media" className="flex flex-col gap-8">
      <h2 id="sg-media" className="font-display text-2xl leading-display">
        מדיה ותנועה
      </h2>

      {/* ---------------- PhotoFrame ---------------- */}
      <div className="flex flex-col gap-6">
        <h3 className="font-display text-xl leading-tight">מסגרת תמונה (PhotoFrame)</h3>
        <p className="max-w-measure text-sm text-ink-soft">
          תצלום גזור בשחור-לבן עם רשת הדפסה. מעבר עכבר, הקשה, Enter או רווח חושפים את הצבע. התמונות
          כאן הן צורות דמו מופשטות, לא תצלומים אמיתיים.
        </p>
        <Specimen>דוגמת עיצוב · תמונות דמו</Specimen>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <Demo title="שחור-לבן, חשיפת צבע · סרט הדבקה · זווית 1">
            <PhotoFrame
              src={`${DEMO}/car.svg`}
              alt="צורת דמו של מכונית אדומה מנייר גזור"
              width={800}
              height={600}
              caption={placeholderCaption}
              tilt={1}
              cut={1}
            />
          </Demo>
          <Demo title="פינות אלבום · מתחיל בצבע (לחוץ) · זווית 2-">
            <PhotoFrame
              src={`${DEMO}/van.svg`}
              alt="צורת דמו של רכב שירות כחול מנייר גזור"
              width={800}
              height={600}
              caption={placeholderCaption}
              holder="corners"
              tilt={-2}
              cut={2}
              lift={3}
              defaultRevealed
            />
          </Demo>
          <Demo title="לאורך · זווית 3 (בדסקטופ בלבד)">
            <PhotoFrame
              src={`${DEMO}/motorcycle.svg`}
              alt="צורת דמו של אופנוע מנייר גזור"
              width={600}
              height={750}
              caption={placeholderCaption}
              tilt={3}
              cut={3}
              className="mx-auto w-4/5"
            />
          </Demo>
          <Demo title="שחור-לבן בלבד (בלי חשיפה) · בלי מחזיק">
            <PhotoFrame
              src={`${DEMO}/van.svg`}
              alt="צורת דמו של רכב שירות"
              width={800}
              height={600}
              holder="none"
              reveal={false}
              lift={1}
            />
          </Demo>
          <Demo title="צבע בלבד">
            <PhotoFrame
              src={`${DEMO}/car.svg`}
              alt="צורת דמו של מכונית"
              width={800}
              height={600}
              treatment="color"
              tilt={-1}
              cut={3}
            />
          </Demo>
          <Demo title="אין תצלום עדיין: מקום שמור">
            <PhotoFrame
              alt="דניאל ליד רכב השירות"
              width={800}
              height={1000}
              tilt={-1}
              holder="corners"
              className="mx-auto w-4/5"
            />
          </Demo>
        </div>
      </div>

      {/* ---------------- LoopWindow ---------------- */}
      <div className="flex flex-col gap-6">
        <h3 className="font-display text-xl leading-tight">חלון לופ (LoopWindow)</h3>
        <p className="max-w-measure text-sm text-ink-soft">
          וידאו שקט בלופ בתוך חלון חתוך. נטען ומתנגן רק כשהוא במסך, ונעצר כשהוא יוצא. בתנועה מופחתת
          או בחיסכון בנתונים: פוסטר וכפתור &quot;נגן סרטון&quot;. כפתור עצירה קבוע על המסגרת.
        </p>
        <Specimen>דוגמת עיצוב · לופ דמו</Specimen>
        <div className="grid gap-8 md:grid-cols-2">
          <Demo title="שקופית · עם סרטון (דמו)">
            <LoopWindow
              webm={`${DEMO}/loop.webm`}
              mp4={`${DEMO}/loop.mp4`}
              poster={`${DEMO}/loop-poster.jpg`}
              label="צורת דמו של מכונית בתנועה"
              width={480}
              height={360}
              mountLabel="לופ 00 · דמו"
            />
          </Demo>
          <Demo title="טלוויזיה ישנה · עם סרטון (דמו)">
            <LoopWindow
              webm={`${DEMO}/loop.webm`}
              mp4={`${DEMO}/loop.mp4`}
              poster={`${DEMO}/loop-poster.jpg`}
              label="צורת דמו של מכונית בתנועה"
              width={480}
              height={360}
              shape="tv"
              mountLabel="ערוץ 00 · דמו"
            />
          </Demo>
          <Demo title="שקופית · אין סרטון עדיין">
            <LoopWindow label="חיבור כבלים והרכב מתניע" mountLabel="לופ 01 · התנעה" />
          </Demo>
          <Demo title="טלוויזיה · אין סרטון עדיין">
            <LoopWindow label="מנוע של רכב קלאסי עובד" shape="tv" />
          </Demo>
        </div>
      </div>

      {/* ---------------- ReviewNote ---------------- */}
      <div className="flex flex-col gap-6">
        <h3 className="font-display text-xl leading-tight">ביקורת (ReviewNote)</h3>
        <p className="max-w-measure text-sm text-ink-soft">
          אין ביקורות אמיתיות עדיין, ולכן מקטע הביקורות באתר מוסתר. כאן רק דוגמת תצוגה של שלושת
          הסגנונות.
        </p>
        <Specimen>דוגמת עיצוב · לא ביקורת</Specimen>
        <div className="grid items-start gap-9 md:grid-cols-3 md:gap-7">
          <Demo title="פתק (note)">
            <ReviewNote review={specimen("note")} tilt={-1} />
          </Demo>
          <Demo title="קבלה (receipt)">
            <ReviewNote review={specimen("receipt")} tilt={1} />
          </Demo>
          <Demo title="צילום מסך מודבק (photo)">
            <ReviewNote review={specimen("photo")} tilt={-1} />
          </Demo>
        </div>
      </div>

      {/* ---------------- Motion ---------------- */}
      <div className="flex flex-col gap-6">
        <h3 className="font-display text-xl leading-tight">תנועה (Unfold · PopUp · Parallax)</h3>
        <p className="max-w-measure text-sm text-ink-soft">
          כל אפקט רץ פעם אחת כשהמקטע נכנס למסך. בנייד הקיפול מוחלף בהחלקה והרמה. בתנועה מופחתת:
          הופעה ב-opacity בלבד, בלי קיפול ובלי פרלקסה. בלי JavaScript התוכן גלוי.
        </p>

        <Demo title="Unfold: דף שנפרש על ציר">
          <ReplayButton onClick={() => setUnfoldKey((k) => k + 1)} />
          <Unfold key={unfoldKey} className="bg-paper-2 p-6 shadow-lift-2">
            <p className="font-label text-xs tracking-label text-ink-soft">תיק 03 · שירותים</p>
            <p className="font-display text-2xl leading-display">נתקעת? אני בדרך.</p>
            <p className="mt-3 max-w-measure">
              מצבר, פנצ&apos;ר, תקלת חשמל או תדלוק שגוי. מגיע אליך עם כל הציוד ומטפל במקום.
            </p>
          </Unfold>
        </Demo>

        <Demo title="PopUp: שכבות שקמות לפי הגובה">
          <ReplayButton onClick={() => setPopKey((k) => k + 1)} />
          <PopUp key={popKey} className="relative grid gap-4 bg-kraft p-6 sm:grid-cols-3">
            <PopUpLayer height={1} className="bg-paper p-4 shadow-lift-1">
              <p className="font-label text-xs tracking-label">שכבה 1</p>
              <p className="font-display text-xl">מתקשרים</p>
            </PopUpLayer>
            <PopUpLayer height={2} className="bg-paper p-4 shadow-lift-2">
              <p className="font-label text-xs tracking-label">שכבה 2</p>
              <p className="font-display text-xl">שולחים מיקום</p>
            </PopUpLayer>
            <PopUpLayer height={3} className="bg-mint p-4 shadow-lift-3">
              <p className="font-label text-xs tracking-label">שכבה 3</p>
              <p className="font-display text-xl">אני מגיע ומטפל במקום</p>
            </PopUpLayer>
          </PopUp>
        </Demo>

        <Demo title="Parallax: תזוזה עדינה לפי גובה השכבה (גללו)">
          <div className="relative grid grid-cols-3 items-start gap-4 bg-paper-2 p-6">
            <Parallax height={0}>
              <div className="bg-paper p-4 shadow-lift-0 rule">
                <p className="font-label text-xs tracking-label">גובה 0 · לא זז</p>
              </div>
            </Parallax>
            <Parallax height={2}>
              <div className="bg-paper p-4 shadow-lift-2">
                <p className="font-label text-xs tracking-label">גובה 2</p>
              </div>
            </Parallax>
            <Parallax height={4}>
              <div className="bg-mint p-4 shadow-lift-4">
                <p className="font-label text-xs tracking-label">גובה 4</p>
              </div>
            </Parallax>
          </div>
        </Demo>
      </div>
    </section>
  );
}
