# 05 · תוכנית מדיה

האתר נשען על חומר אמיתי של דניאל. איורים ומרקמים משלימים בלבד.

## מה לצלם ולאסוף

### שחור-לבן (`public/media/photos-bw/`)
ההמרה לשחור-לבן ורשת ההדפסה נעשות בקוד או בעיבוד, אז מעלים מקור צבעוני רגיל.

| קובץ | מה | לאן |
|---|---|---|
| `hero-daniel.jpg` | דניאל ליד רכב השירות, גוף מלא או שלושה רבעים, רקע נקי כדי שאפשר לגזור | הכריכה |
| `hands-battery.jpg` | ידיים על קוטבי מצבר | שירות מצברים |
| `hands-wheel.jpg` | ידיים על מפתח גלגלים | פנצ'ר / גלגל |
| `diagnostics.jpg` | מחשב אבחון מחובר לרכב | אבחון |
| `van-open.jpg` | רכב השירות פתוח עם הציוד מסודר | מוסך נייד |
| `family-01..03.jpg` | תצלומים ישנים: סבא, אבא, המוסך המשפחתי (סריקה באיכות גבוהה) | הסיפור |
| `tools-flatlay.jpg` | כלים מסודרים מלמעלה על בד או קרטון | רקעים |

### צבע (`public/media/photos-color/`)
| קובץ | מה | לאן |
|---|---|---|
| `car-01..12.jpg` | הרכבים המגניבים: קלאסיים, אופנועים, מיוחדים. זווית שלושה רבעים, אור יום | גלריה |
| `daniel-today.jpg` | דניאל היום, בצבע, מחייך | הסיפור (מול התצלומים הישנים) |
| `before-after-*.jpg` | זוגות לפני ואחרי | עמודי שירות |

לכל תצלום רכב לרשום: דגם, שנה, מה נעשה. מספרי רישוי: לטשטש, או לקבל אישור מהבעלים.

### לופים קצרים (`public/media/loops/`)
במקום GIF: וידאו של 3 עד 6 שניות, בלי קול, מצולם לרוחב או מרובע, יד יציבה.

| קובץ | מה |
|---|---|
| `jumpstart.mp4` | חיבור כבלים והרכב מתניע |
| `wheel-spin.mp4` | מפתח גלגלים מסתובב, הגלגל יורד |
| `scan.mp4` | מסך מחשב האבחון רץ |
| `fuel-pump.mp4` | שאיבת דלק לצינור שקוף |
| `engine-idle.mp4` | מנוע של רכב קלאסי עובד |
| `van-arrive.mp4` | רכב השירות מגיע ועוצר |

מפרט יצוא: MP4 (H.264) ו-WebM, רוחב 720px, עד 800KB ללופ, ועוד תמונת פוסטר JPG.

### ביקורות (`public/media/reviews/`)
צילומי מסך של ביקורות גוגל או הודעות וואטסאפ, רק באישור הלקוח, עם טשטוש של מספרים ותמונות פרופיל.

## עיבוד תצלומים
- **שחור-לבן:** ניגודיות גבוהה, רשת הדפסה עדינה, גזירה ידנית עם שוליים לבנים של 6 עד 10px.
- **צבע:** רוויה מעט מוגברת וגוון חם, כמו הדפסת צבע ישנה.
- **שילוב:** תצלום שחור-לבן כבסיס, ומעליו אלמנט צבעוני אחד (מדבקה, כתם נייר, תצלום צבע מודבק). לא מערבבים בתוך אותו תצלום יותר משני טיפולים.
- פורמטים: AVIF עם גיבוי WebP, דרך `next/image`.

## פרומפטים לאיורים ולמרקמים

כל האיורים באותה יד: חיתוכי נייר שטוחים, צבעי הפלטה בלבד, בלי גרדיאנטים, אור רך מלמעלה.

| משבצת | פרומפט |
|---|---|
| מרקם רקע | `Seamless texture of off-white cardstock paper, fine visible grain, very subtle fibres, flat even lighting, no shadows, no objects, colour #F6EFE0` |
| מרקם קראפט | `Seamless kraft paper texture, light brown #C8A67A, fine fibres, flat lighting, no creases` |
| נייר מילימטרי | `Vintage engineering graph paper, pale blue grid on cream paper, slightly yellowed, flat scan, seamless` |
| סרט הדבקה | `Single strip of beige masking tape, torn edges, semi-translucent, top-down, isolated on transparent background` |
| אייקוני שירות (9) | `Paper cut-out illustration of a [car battery / spare wheel / fuel pump nozzle / diagnostic scanner / spark / keypad / jack / service van / tow hook], flat coloured paper layers in cream, red #C9371F, yellow #F2B91E and dark blue #1F4E79, visible cut edges, soft layered shadow, retro service-manual style, isolated on transparent background` |
| מפת אזור | `Hand-drawn retro road map in paper-cut style, cream background, dark ink roads, red pins, simplified coastline, no text labels, flat colours, 1960s motoring atlas feel` |
| מדבקת "דור שלישי" | `Round vintage garage sticker, paper-cut style, yellow #F2B91E with dark ink border, wrench silhouette in the centre, blank ring for Hebrew lettering, slight print misregistration, isolated` |
| 404 | `Paper-cut illustration of an empty fuel gauge with the needle on E, cream and red paper layers, soft shadow, retro dashboard style` |

טקסט עברי לא מייצרים בתוך התמונה: מוסיפים אותו בקוד כ-HTML או SVG.

## טקסט חלופי (alt)
לכל תצלום alt שמתאר מה רואים, למשל: "דניאל מחבר כבלי התנעה למצבר של רכב לבן". לאלמנטים דקורטיביים (סרט הדבקה, מרקם) `alt=""`.
