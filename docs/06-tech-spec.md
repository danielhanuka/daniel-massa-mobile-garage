# 06 · מפרט טכני

## Stack
- **Next.js** (App Router, TypeScript), יצוא סטטי ככל האפשר (SSG).
- **Tailwind CSS**, כשהערכים מגיעים ממשתני ה-CSS שב-`design/tokens.css`.
- **Motion** (לשעבר Framer Motion) לכניסות ולגלילה; CSS 3D transforms לקיפולים.
- **תוכן:** קובצי JSON בתיקיית `content/`. אין CMS בשלב הראשון.
- **פונטים:** `next/font/google` (Karantina, Heebo, Frank Ruhl Libre, Miriam Libre), subset עברית + לטינית, `display: swap`.
- **פריסה:** GitHub → Vercel. ענף `main` הוא הייצור; לכל PR נוצרת תצוגה מקדימה.
- **מדידה:** Vercel Analytics, עם אירועים `call_click` ו-`whatsapp_click` (כולל מאפיין `source`: איזה מקטע).

## מבנה תיקיות מוצע

```
app/
  layout.tsx            <html lang="he" dir="rtl">, פונטים, Header, EmergencyBar, Footer
  page.tsx              עמוד הבית
  services/page.tsx
  services/[slug]/page.tsx      generateStaticParams מתוך services.json
  gallery/page.tsx
  about/page.tsx
  contact/page.tsx
  accessibility/page.tsx
  privacy/page.tsx
  not-found.tsx
  sitemap.ts · robots.ts · opengraph-image.tsx
components/
  ui/        Button, Sticker, IndexTab, JobCard, PhotoFrame, Tape, LoopWindow,
             ReviewNote, SectionHeader, FormField, Drawer(accordion)
  layout/    Header, NavDrawer, EmergencyBar, Footer
  sections/  Cover, WhatHappened, Services, HowItWorks, Story, GalleryWall,
             Reviews, AreaHours, Faq, BackCover
  motion/    Unfold, PopUp, Parallax, useReducedMotion
content/     site.json, services.json, reviews.json, faq.json, gallery.json
lib/         contact.ts (tel + wa.me), schema.ts (JSON-LD), analytics.ts
public/media/…
styles/      tokens.css, globals.css
```

## קישורי קשר (`lib/contact.ts`)
- חיוג: `tel:+972…` (המספר בפורמט בינלאומי מ-`site.json`).
- וואטסאפ: `https://wa.me/972…?text=` + `encodeURIComponent(whatsappText)`.
- לכל ההודעות המוכנות מתווסף: "אשלח מיקום בהודעה הבאה".
- לא מבקשים הרשאת מיקום מהדפדפן. הלקוח שולח מיקום דרך וואטסאפ עצמו.

## RTL
- `dir="rtl"` על ה-`html`; משתמשים במאפיינים לוגיים בלבד (`ms-`/`me-`, `ps-`/`pe-`, `start`/`end`).
- תנועות אופקיות ואייקוני חיצים הפוכים.
- מספרי טלפון ושמות דגמים באנגלית עטופים ב-`<bdi>` או `dir="ltr"`.

## לופים
- `<video autoplay muted loop playsinline preload="none" poster>` עם מקורות WebM ו-MP4.
- טעינה וניגון רק כשהאלמנט נכנס למסך (IntersectionObserver); עצירה ביציאה.
- ב-`prefers-reduced-motion` או ב-`Save-Data`: פוסטר וכפתור "נגן סרטון".
- אין וידאו במסך הראשון.

## ביצועים: יעדים
- LCP מתחת ל-2.0 שניות ברשת 4G; CLS מתחת ל-0.05; INP מתחת ל-200ms.
- JS של המסך הראשון עד 120KB (gzip). מקטעים מתחת לקפל נטענים עצלנית.
- תמונות: AVIF/WebP, `sizes` מדויק, מידות קבועות. תמונת הכריכה עם `priority`.
- מרקמי נייר: קובץ קטן שחוזר (עד 20KB) או רעש ב-SVG, לא תמונות ענק.
- Lighthouse בנייד: 90 ומעלה בכל הקטגוריות.

## נגישות (WCAG 2.1 AA, תקן ישראלי 5568)
- ניגודיות 4.5:1 לטקסט, 3:1 לרכיבי ממשק.
- פוקוס גלוי בסגנון: טבעת `--petrol` של 3px עם offset.
- יעדי מגע של 44px לפחות; כפתורי פס החירום 56px.
- HTML סמנטי, landmark לכל אזור, קישור "דלג לתוכן".
- אקורדיון, לשוניות ומגירת ניווט לפי דפוסי WAI-ARIA, כולל מקלדת.
- כל התוכן זמין גם כשהאנימציות כבויות.
- עמוד `/accessibility` עם הצהרת נגישות ופרטי איש קשר (חובה בישראל).

## פרטיות וחוק
- עמוד `/privacy`: אילו נתונים נאספים (טופס קשר, אנליטיקה).
- אין עוגיות שיווק בשלב הראשון, כך שאין צורך בבאנר הסכמה. אם מוסיפים פיקסל פרסום, מוסיפים גם באנר.
- טופס הקשר: שדות מינימליים, הגנת honeypot, בלי CAPTCHA שמעכב אדם תקוע.

## טופס קשר
- Server Action ששולח מייל (Resend או שירות דומה), או פתיחת וואטסאפ עם הפרטים. ההחלטה ב-`docs/08-open-questions.md`.

## בדיקות
- Playwright: חיוג ווואטסאפ מכל מקטע מפיקים קישור תקין; ניווט מקלדת; תצוגת 375px.
- axe-core על כל עמוד.
- בדיקה ידנית ב-iPhone Safari וב-Android Chrome, כולל מצב תנועה מופחתת.
