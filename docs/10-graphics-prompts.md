# 10 · פרומפטים ליצירת הגרפיקות

רשימת כל הגרפיקות שהאתר צריך ושאפשר לייצר בכלי תמונות (Midjourney, DALL·E, Firefly, Ideogram וכו').
הפרומפטים באנגלית כי כך הכלים עובדים טוב יותר. הרשימה מרחיבה את `docs/05-media-plan.md`.

## מה לא מייצרים ב-AI

- **דניאל, רכב השירות, הרכבים שטופלו, התצלומים המשפחתיים**: רק צילומים אמיתיים (ראו `docs/05-media-plan.md`). אתר שמבטיח "דור שלישי" לא יכול להציג אנשים או עבודות מומצאים.
- **ביקורות וצילומי מסך של ביקורות**: אמיתיים בלבד.
- **טקסט בעברית בתוך התמונה**: לא מייצרים. כל טקסט נוסף בקוד (HTML/SVG). בכל פרומפט כתוב `no text, no letters`.

## איך להשתמש

1. מדביקים את **בלוק הסגנון** (למטה) בסוף כל פרומפט של איור, כדי שכל האיורים ייראו כמו אותה יד.
2. שומרים בשם הקובץ ובתיקייה שבטבלה. אם השם זהה, האתר ימצא את הקובץ בלי שינוי קוד.
3. איורים מבודדים: PNG עם רקע שקוף. אם הכלי לא מייצר שקיפות, מבקשים רקע לבן אחיד ומסירים אותו אחר כך.
4. מרקמים: חייבים להיות seamless (חוזרים בלי תפר), ולשקול עד 20KB אחרי דחיסה.

### בלוק הסגנון (להדבקה בסוף כל פרומפט איור)

```
Style: paper cut-out collage, flat sheets of coloured paper layered on top of each other,
visible hand-cut edges, soft layered drop shadow from a single light above, slight print
misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown
#C8A67A, ink black #1B1A18, signal red #C9371F, yellow #F2B91E, petrol blue #1F4E79,
mint green #9CC9B0. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism,
no text, no letters, no numbers, no logos. Isolated on a transparent background.
```

### בלוק שלילי (לכלים שתומכים ב-negative prompt)

```
gradient, glossy, glass, blur, neon, 3d render, photorealistic, text, letters, watermark,
logo, stock icon, purple, drop shadow in wrong direction, busy background
```

---

## עדיפות א · חובה לגרסה הראשונה

### 1. אייקוני השירותים (9)
תיקייה: `public/media/illustrations/` · PNG שקוף · 1024×1024 · האובייקט ממלא כ-80% מהמסגרת.

| קובץ | שירות | פרומפט (ואחריו בלוק הסגנון) |
|---|---|---|
| `service-battery.png` | מצברים והתנעה | `Paper cut-out illustration of a car battery with two terminals and a pair of jump-start clamps, one red and one black, resting on top. Battery body in petrol blue, yellow warning label shape without text.` |
| `service-mobile-garage.png` | מוסך נייד | `Paper cut-out illustration of a small service van seen from the side with its rear doors open, shelves of tools visible inside. Van in cream with a red stripe, dark ink wheels.` |
| `service-puncture.png` | תיקון פנצ'ר | `Paper cut-out illustration of a car tyre with a single nail stuck in the tread and a small red patch next to it. Tyre in ink black, rim in cream.` |
| `service-wheel-change.png` | החלפת גלגל | `Paper cut-out illustration of a spare wheel leaning against a scissor jack, with a cross-shaped wheel wrench in front. Jack in signal red, wrench in petrol blue.` |
| `service-diagnostics.png` | אבחון תקלות | `Paper cut-out illustration of a handheld car diagnostic scanner with a blank screen and a coiled cable ending in an OBD plug. Scanner in petrol blue, blank mint green screen.` |
| `service-electrical.png` | תקלות חשמל | `Paper cut-out illustration of a car fuse and a spark-shaped lightning bolt crossing a short piece of wire. Bolt in yellow, fuse in red, wire in ink black.` |
| `service-immobilizer.png` | ביטול קודנית | `Paper cut-out illustration of an old car immobilizer keypad with a grid of twelve blank square buttons and a car key lying beside it. Keypad in ink black with cream buttons, key in kraft brown.` |
| `service-wrong-fuel.png` | תדלוק שגוי | `Paper cut-out illustration of a fuel pump nozzle with a clear hose draining into a jerry can. Nozzle in signal red, jerry can in mint green.` |
| `service-roadside-rescue.png` | חילוץ דרכים | `Paper cut-out illustration of a red warning triangle standing on a road edge next to a tow hook on a short chain. Triangle in signal red with cream centre, hook in ink black.` |

### 2. אייקון "משהו אחר" לבורר התקלות
חמש מתוך שש הלשוניות ב"מה קרה?" משתמשות באייקוני השירות שלמעלה. חסר אחד:

| קובץ | פרומפט |
|---|---|
| `picker-other.png` | `Paper cut-out illustration of a car dashboard warning light shaped like an engine outline in flat yellow paper on an ink black round backing, with three small cream paper dots in a row beneath it.` |

### 3. מפת אזור השירות
קובץ: `public/media/illustrations/area-map.png` (עדיף SVG אם הכלי מייצא) · 1600×1200 · רקע שמנת, לא שקוף.

```
Hand-drawn retro road map of central Israel in paper-cut style: simplified Mediterranean
coastline on the left edge as a single cut sheet of petrol blue paper, cream land, dark ink
main roads as thick confident lines, thinner secondary roads, a few empty round red pins
with soft shadows, small kraft paper patches for towns. 1960s motoring atlas feel.
No place names, no text labels, no compass lettering.
```

הערה: את הפרומפט מעדכנים כשדניאל מגדיר את אזור השירות (ראו `docs/08-open-questions.md`). הסיכות ושמות היישובים נוספים בקוד.

### 4. איור לעמוד 404

| קובץ | גודל | פרומפט |
|---|---|---|
| `404-fuel-gauge.png` | 1200×900, שקוף | `Paper cut-out illustration of a vintage car fuel gauge, semicircular dial with tick marks and no letters, needle resting at the empty end, cream dial on a red backing plate, ink black needle, retro dashboard style.` |

### 5. תמונת שיתוף (Open Graph)
קובץ: `public/media/illustrations/og-background.png` · 1200×630 · בלי שקיפות.
הכותרת ומספר הטלפון נוספים בקוד מעל התמונה, לכן משאירים את החצי הימני ריק.

```
Paper collage composition for a wide banner: cream cardstock background, a sheet of kraft
paper overlapping from the bottom, a strip of beige masking tape in the top corner, a round
yellow sticker shape with a thick ink border partly cropped by the left edge, a paper-cut
service van and a red warning triangle in the lower left third. The right half is empty
cream paper with visible grain, reserved for a headline.
```

---

## עדיפות ב · משפר, לא חוסם

את הפריטים האלה האתר מצייר כרגע בקוד (CSS/SVG). גרסה מאוירת תיראה עשירה יותר, אבל אפשר לעלות לאוויר בלעדיה.

### 6. מרקמי נייר
תיקייה: `public/media/textures/` · 512×512 · seamless · WebP עד 20KB.
למרקמים **לא** מוסיפים את בלוק הסגנון.

| קובץ | פרומפט |
|---|---|
| `paper-cream.webp` | `Seamless tileable texture of off-white cardstock paper, colour #F6EFE0, fine visible grain, very subtle fibres, flat even lighting, no shadows, no creases, no objects, top-down scan` |
| `paper-kraft.webp` | `Seamless tileable kraft paper texture, light brown #C8A67A, fine fibres, flat even lighting, no creases, no objects, top-down scan` |
| `paper-graph.webp` | `Seamless tileable vintage engineering graph paper, pale blue millimetre grid on cream paper #F6EFE0, slightly yellowed, flat scan, no writing, no objects` |
| `paper-receipt.webp` | `Seamless tileable texture of thin white thermal receipt paper, faint vertical fibre lines, barely visible grey smudges, flat scan, no printing, no text` |
| `paper-lined.webp` | `Seamless tileable texture of a ruled notebook page, cream paper with thin pale blue horizontal lines and one faint red margin line, flat scan, no writing` |
| `halftone-dots.webp` | `Seamless tileable black halftone dot screen pattern, medium dots at a 45 degree angle, pure black dots on transparent background, like old newspaper print` |

### 7. אלמנטים דקורטיביים
תיקייה: `public/media/decor/` · PNG שקוף · צילום מלמעלה.

| קובץ | גודל | פרומפט (ואחריו בלוק הסגנון) |
|---|---|---|
| `tape-01.png`, `tape-02.png`, `tape-03.png` | 600×200 | `Single strip of beige masking tape, torn uneven ends, slightly translucent, tiny wrinkles, top-down. Generate three variations of different lengths.` |
| `photo-corner.png` | 300×300 | `Single black paper photo album corner mount, triangular, matte, top-down.` |
| `pushpin-red.png` | 300×300 | `Single round red push pin seen from directly above, flat paper-cut style, small hard shadow.` |
| `paperclip.png` | 300×500 | `Single steel paper clip seen from above, flat paper-cut style in ink black and cream.` |
| `stamp-ring.png` | 800×800 | `Round rubber ink stamp impression in signal red, double ring border with a small wrench silhouette in the centre, empty band between the rings for lettering, uneven ink coverage, slightly rotated.` |
| `stamp-rect.png` | 900×400 | `Rectangular rubber ink stamp impression in signal red, thick double border, completely empty inside, uneven ink coverage with small gaps, slightly rotated.` |
| `torn-edge.png` | 1600×200 | `Horizontal torn edge of cream paper, irregular fibres along the tear, the area above the tear is transparent, top-down.` |
| `hand-underline.png` | 800×120 | `Single hand-drawn underline stroke made with a thick ink marker, slightly wavy, ink black, one confident stroke.` |
| `hand-arrow.png` | 600×400 | `Single hand-drawn curved arrow made with a thick ink marker, ink black, loose and confident, pointing left.` |

### 8. מדבקות
תיקייה: `public/media/decor/` · PNG שקוף · 1024×1024. הכיתוב העברי נוסף בקוד בטבעת הריקה.

| קובץ | כיתוב שיתווסף בקוד | פרומפט (ואחריו בלוק הסגנון) |
|---|---|---|
| `sticker-third-generation.png` | "דור שלישי" | `Round vintage garage sticker, mint green with a thick ink black border, wrench and spanner crossed in the centre, empty outer ring reserved for lettering, slight print misregistration.` |
| `sticker-certified.png` | "מכונאי מוסמך" | `Round vintage certification sticker with a scalloped edge like a seal, petrol blue with a cream inner circle, small gear silhouette in the centre, empty outer ring reserved for lettering.` |
| `sticker-service.png` | "הטיפול הבא: כשתצטרך" | `Large rectangular vintage oil-change reminder sticker like those placed on a windscreen, cream with a signal red header band and three empty ruled lines, rounded corners, slightly peeled top corner.` |
| `sticker-onsite.png` | "מגיע אליך" | `Round vintage sticker, signal red with cream inner circle, small service van silhouette in the centre, empty outer ring reserved for lettering.` |

שימו לב: אף מדבקה לא צהובה. הצהוב שמור באתר לכפתור החיוג בלבד.

### 9. שלושת השלבים ("איך זה עובד")
תיקייה: `public/media/illustrations/` · PNG שקוף · 800×800.

| קובץ | שלב | פרומפט (ואחריו בלוק הסגנון) |
|---|---|---|
| `step-1-call.png` | מתקשרים | `Paper cut-out illustration of a hand holding a mobile phone with a blank screen, a small sound-wave shape coming out of it. Phone in ink black, hand in kraft brown.` |
| `step-2-location.png` | שולחים מיקום | `Paper cut-out illustration of a red map pin dropped on a folded paper road map, the map in cream with ink black roads.` |
| `step-3-fix.png` | מגיע ומטפל במקום | `Paper cut-out illustration of a car with its bonnet open and an open toolbox on the ground beside it. Car in petrol blue, toolbox in signal red.` |

### 10. ממלאי מקום עד שיגיעו צילומים אמיתיים
אלה **לא** מחליפים את הצילומים של דניאל. הם שומרים על המקום בעיצוב עד שהצילומים מגיעים, וברור מהם שהם איור ולא תצלום.
תיקייה: `public/media/illustrations/` · 1200×1500 · שקוף.

| קובץ | פרומפט (ואחריו בלוק הסגנון) |
|---|---|
| `placeholder-mechanic.png` | `Paper cut-out silhouette of a mechanic in overalls standing next to a service van, seen from behind, no face, no identifiable features, figure in petrol blue paper, van in cream.` |
| `placeholder-car.png` | `Paper cut-out silhouette of a generic classic saloon car in three-quarter view, single flat sheet of kraft paper with ink black wheels, no badge, no brand.` |
| `placeholder-motorcycle.png` | `Paper cut-out silhouette of a generic classic motorcycle in side view, ink black paper with cream details, no badge, no brand.` |

---

## עדיפות ג · פרטים קטנים

| קובץ | גודל | פרומפט |
|---|---|---|
| `public/icon.png` (favicon) | 512×512 | `Simple round badge icon: ink black wrench silhouette on a mint green circle with a thick ink black border, flat paper-cut style, no text, very simple shapes that stay readable at 32 pixels, transparent background.` |
| `public/apple-icon.png` | 180×180 | אותו פרומפט, עם `cream square background instead of transparent`. |

---

## רשימת בדיקה לפני שמעלים קובץ

- [ ] אין טקסט, אותיות או מספרים בתמונה.
- [ ] רק צבעי הפלטה. אין סגול, אין גרדיאנט, אין ברק.
- [ ] הצל נופל כלפי מטה (אור מלמעלה), כמו בשאר האתר.
- [ ] אין לוגו או סמל של יצרן רכב.
- [ ] הרקע שקוף באמת (לא משבצות אפורות שנאפו לתוך התמונה).
- [ ] שם הקובץ והתיקייה תואמים לטבלה.
- [ ] מרקמים: נבדקו בריצוף 2×2 ואין תפר נראה.

סך הכול: 13 קבצים בעדיפות א, 27 בעדיפות ב, 2 בעדיפות ג.
