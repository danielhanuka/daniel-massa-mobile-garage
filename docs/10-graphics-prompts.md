# 10 · פרומפטים ליצירת הגרפיקות

כל הגרפיקות שהאתר צריך ממחוללי תמונות ווידאו, לפי סדר העמודים והמקטעים באתר.
כל פרומפט עומד בפני עצמו: הוא כולל את ההקשר של האתר, את הנושא ואת הסגנון, ואפשר להעתיק אותו כמו שהוא.
הפרומפטים באנגלית כי כך המחוללים עובדים טוב יותר.

## לפני שמתחילים

- **שמות קבצים:** שומרים בשם ובתיקייה שרשומים מעל כל פרומפט. כך האתר מוצא את הקובץ בלי שינוי בקוד.
- **בלי טקסט בתמונה:** כל כיתוב עברי (שם העסק, "דור שלישי", מספר טלפון) נוסף בקוד מעל התמונה. מחוללים משבשים עברית.
- **רקע שקוף:** אם המחולל לא מייצר שקיפות, מבקשים רקע לבן אחיד ומסירים אותו אחר כך.
- **צהוב:** באתר הצהוב שמור לכפתור החיוג. לכן באיורים הוא מופיע רק כנגיעה קטנה.
- **שלושה סוגי סגנון:** איור בחיתוכי נייר (רוב הקבצים), תצלום שיעבור המרה לשחור-לבן, ומרקם נייר.

## מה לא מייצרים במחולל, ולמה

| מה | למה | מה עושים במקום |
|---|---|---|
| תמונה של דניאל עצמו | אדם מומצא שמוצג כבעל העסק מטעה לקוחות | צילום אמיתי. עד אז: תצלומי "ידיים בעבודה" בלי פנים (פרומפטים למטה) |
| תצלומי סבא, אבא והמוסך המשפחתי | הסיפור "דור שלישי" חייב להיות אמיתי | סריקה של תצלומים משפחתיים. עד אז המקטע מציג טקסט ואיור |
| "הרכבים שעברו אצלי" (גלריה) | רכבים מומצאים הם עבודות שלא נעשו | צילומים אמיתיים מהאינסטגרם והפייסבוק של העסק |
| ביקורות וצילומי מסך של ביקורות | אסור להמציא ביקורות | ביקורות אמיתיות באישור הלקוח |

התצלומים והסרטונים שכן מופיעים כאן הם תמונות אווירה כלליות (ידיים, כלים, פעולה), בלי פנים ובלי רכב מזוהה. כשיגיעו צילומים אמיתיים הם יחליפו אותן.

---

## א. כל האתר (מופיע בכל עמוד)

#### 1. `public/media/textures/paper-cream.webp`
- **איפה באתר:** רקע האתר כולו
- **גודל ופורמט:** 512×512, seamless, עד 20KB

```
Texture of off-white cream cardstock paper, colour #F6EFE0, fine visible grain, very subtle fibres. Flat top-down scan, perfectly even lighting, no shadows, no creases, no objects, no text. Seamless and tileable in both directions.
```

#### 2. `public/media/textures/paper-kraft.webp`
- **איפה באתר:** רקע של מקטעים בנייר קראפט, ה-Footer (גב הקלסר)
- **גודל ופורמט:** 512×512, seamless, עד 20KB

```
Texture of kraft wrapping paper, light brown #C8A67A, fine fibres. Flat top-down scan, perfectly even lighting, no shadows, no creases, no objects, no text. Seamless and tileable in both directions.
```

#### 3. `public/media/textures/halftone-dots.png`
- **איפה באתר:** רשת ההדפסה שמונחת על כל תצלומי השחור-לבן
- **גודל ופורמט:** 512×512, seamless, PNG שקוף

```
Black halftone dot screen pattern, medium round dots on a 45 degree grid, pure black dots on a transparent background, like old newspaper print. Flat top-down scan, perfectly even lighting, no shadows, no creases, no objects, no text. Seamless and tileable in both directions.
```

#### 4. `public/media/decor/tape-01.png`
- **איפה באתר:** סרט ההדבקה שמחזיק תצלומים, בכל האתר. לייצר שלוש וריאציות: `tape-01`, `tape-02`, `tape-03`
- **גודל ופורמט:** 600×200, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a single strip of beige masking tape seen from directly above, torn uneven ends, slightly translucent, tiny wrinkles. Three variations of different lengths.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background.
```

#### 5. `public/media/decor/stamp-ring.png`
- **איפה באתר:** חותמת שם העסק ב-Header וב-Footer. השם "מגן מוטורס" נוסף בקוד בטבעת הריקה
- **גודל ופורמט:** 800×800, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a round rubber ink stamp impression in signal red: double ring border, a small crossed wrench and spanner silhouette in the centre, an empty band between the two rings reserved for lettering, uneven ink coverage with small gaps, rotated a few degrees.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

#### 6. `public/icon.png`
- **איפה באתר:** אייקון האתר בלשונית הדפדפן (favicon)
- **גודל ופורמט:** 512×512, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a very simple round badge: an ink black wrench silhouette on a mint green circle with a thick ink black border. Extremely simple shapes that stay readable at 32 pixels.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

#### 7. `public/apple-icon.png`
- **איפה באתר:** אייקון האתר במסך הבית של הטלפון
- **גודל ופורמט:** 180×180, PNG בלי שקיפות

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a very simple round badge: an ink black wrench silhouette on a mint green circle with a thick ink black border, centred on a solid cream #F6EFE0 square. Extremely simple shapes.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges.
```

#### 8. `public/media/illustrations/og-background.png`
- **איפה באתר:** התמונה שמופיעה כשמשתפים קישור לאתר בוואטסאפ ובפייסבוק. הכותרת והטלפון נוספים בקוד בחצי הימני
- **גודל ופורמט:** 1200×630, PNG בלי שקיפות

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a wide banner collage: cream cardstock background with visible grain, a sheet of kraft paper overlapping from the bottom edge, a strip of beige masking tape in the top left corner, a round mint green sticker shape with a thick ink border partly cropped by the left edge, and in the lower left third a paper-cut service van next to a red warning triangle. The entire right half is empty cream paper, reserved for a headline.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges.
```

---

## ב. עמוד הבית

### מקטע 1 · הכריכה (המסך הראשון)

#### 9. `public/media/photos-bw/hero-work.jpg`
- **איפה באתר:** התצלום הגזור הגדול במסך הראשון, ליד הכותרת וכפתור החיוג
- **גודל ופורמט:** 1600×2000 (לאורך), JPG
- **הערה:** זמני. מוחלף בצילום אמיתי של דניאל ליד רכב השירות.

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a mechanic in dark blue work overalls, seen from behind and slightly to the side, leaning under the open bonnet of an ordinary family car parked on a road shoulder, an open service van with tidy tool shelves behind him, a red warning triangle on the asphalt. Three-quarter body, the face is turned away and not visible.

Style: documentary photograph that will be converted to high-contrast black and white with a halftone print screen and hand-cut out for a paper collage. Natural daylight, real Israeli roadside or parking-lot setting, plain uncluttered background so the subject can be cut out, slightly warm tones like an old colour print, 35mm lens look, sharp focus on the subject. No visible face, no readable licence plate, no car brand badges, no text, no logos, no watermark.
```

#### 10. `public/media/decor/sticker-third-generation.png`
- **איפה באתר:** מדבקה שמודבקת על התצלום בכריכה. הכיתוב "דור שלישי" נוסף בקוד
- **גודל ופורמט:** 1024×1024, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a round vintage garage sticker: mint green with a thick ink black border, a crossed wrench and spanner in the centre, an empty outer ring reserved for lettering.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

#### 11. `public/media/decor/sticker-certified.png`
- **איפה באתר:** מדבקת אמון בכריכה ובעמוד "הסיפור". הכיתוב "מכונאי מוסמך" נוסף בקוד
- **גודל ופורמט:** 1024×1024, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a round vintage certification seal with a scalloped edge: petrol blue with a cream inner circle, a small gear silhouette in the centre, an empty outer ring reserved for lettering.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

### מקטע 2 · מה קרה? (בורר התקלות)

שש לשוניות. חמש מהן משתמשות באייקוני השירותים שבפרק ג. חסר רק אייקון אחד:

#### 12. `public/media/illustrations/picker-other.png`
- **איפה באתר:** הלשונית "משהו אחר" בבורר התקלות
- **גודל ופורמט:** 1024×1024, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a car dashboard warning light shaped like a simple engine outline, cut from cream paper on a round ink black backing, with three small cream paper dots in a row beneath it, suggesting an unknown fault.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

### מקטע 3 · השירותים

תשעה כרטיסי עבודה. לכל כרטיס אייקון: ראו פרק ג.

### מקטע 4 · איך זה עובד

#### 13. `public/media/textures/paper-graph.webp`
- **איפה באתר:** הרקע של המקטע: נייר מילימטרי
- **גודל ופורמט:** 512×512, seamless, עד 20KB

```
Texture of vintage engineering graph paper, pale blue millimetre grid on cream paper #F6EFE0, slightly yellowed, no writing. Flat top-down scan, perfectly even lighting, no shadows, no creases, no objects, no text. Seamless and tileable in both directions.
```

#### 14. `public/media/illustrations/step-1-call.png`
- **איפה באתר:** שלב 1: מתקשרים
- **גודל ופורמט:** 800×800, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a hand holding a mobile phone with a blank screen, a small sound-wave shape coming out of it. Phone in ink black, hand in kraft brown.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

#### 15. `public/media/illustrations/step-2-location.png`
- **איפה באתר:** שלב 2: שולחים מיקום
- **גודל ופורמט:** 800×800, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a red map pin dropped onto a folded paper road map, the map in cream with ink black roads.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

#### 16. `public/media/illustrations/step-3-fix.png`
- **איפה באתר:** שלב 3: אני מגיע ומטפל במקום
- **גודל ופורמט:** 800×800, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: an ordinary car with its bonnet open and an open toolbox on the ground beside it. Car in petrol blue, toolbox in signal red.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

#### 17. `public/media/decor/hand-line.png`
- **איפה באתר:** הקו המצויר שמחבר בין שלוש המדבקות
- **גודל ופורמט:** 1600×300, PNG שקוף

```
A single hand-drawn dashed line made with a thick black ink marker, gently wavy from left to right like a route on a road map, ending in a small arrowhead on the left. Pure ink black #1B1A18 on a transparent background. No text.
```

#### 18. `public/media/loops/jumpstart.mp4`
- **איפה באתר:** הלופ היחיד במקטע, בתוך חלון חתוך
- **גודל ופורמט:** 720×720, 4 שניות, MP4 עד 800KB, ועוד תמונת פוסטר `jumpstart.jpg`
- **הערה:** למחולל וידאו. זמני עד שיהיה סרטון אמיתי.

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: two gloved hands clamp a red jump-start cable clamp onto a car battery terminal under an open bonnet, then give a small confirming tap. The action ends in the same position it started so the clip loops.

Style: 4 second silent video clip that loops cleanly, locked-off steady camera, natural daylight, real Israeli roadside or parking-lot setting, slightly warm tones like old colour film, shallow depth of field. Close-up on hands and tools only: no visible face, no readable licence plate, no car brand badges, no text, no logos.
```

### מקטע 5 · הסיפור (דור שלישי)

התצלומים המשפחתיים אמיתיים בלבד. מהמחולל צריך רק את רקע האלבום ואת הפריטים שמחזיקים את התצלומים:

#### 19. `public/media/textures/paper-album.webp`
- **איפה באתר:** רקע כפולת האלבום
- **גודל ופורמט:** 512×512, seamless, עד 20KB

```
Texture of a black photo album page, matte dark charcoal card #1B1A18 with a very fine fibrous grain. Flat top-down scan, perfectly even lighting, no shadows, no creases, no objects, no text. Seamless and tileable in both directions.
```

#### 20. `public/media/decor/photo-corner.png`
- **איפה באתר:** פינות אלבום שמחזיקות את התצלומים
- **גודל ופורמט:** 300×300, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a single triangular paper photo-album corner mount in cream, matte, seen from directly above.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

#### 21. `public/media/illustrations/story-garage.png`
- **איפה באתר:** איור שממלא את מקום התצלומים המשפחתיים עד שיגיעו סריקות
- **גודל ופורמט:** 1200×900, PNG שקוף
- **הערה:** זה איור, ונראה כמו איור. הוא לא מוצג כתצלום היסטורי.

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: the front of a small old neighbourhood garage with a roll-up door half open, an oil drum and a stack of tyres by the entrance, a classic saloon car parked in front. No people, no sign lettering.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

### מקטע 6 · הרכבים שעברו אצלי (גלריה)

צילומים אמיתיים בלבד. מהמחולל צריך רק ממלאי מקום, שנראים בבירור כצלליות נייר:

#### 22. `public/media/illustrations/placeholder-car.png`
- **איפה באתר:** משבצת ריקה בגלריה: רכב
- **גודל ופורמט:** 1200×900, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: the silhouette of a generic classic saloon car in three-quarter view, cut from a single flat sheet of kraft paper with ink black wheels.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

#### 23. `public/media/illustrations/placeholder-motorcycle.png`
- **איפה באתר:** משבצת ריקה בגלריה: אופנוע
- **גודל ופורמט:** 1200×900, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: the silhouette of a generic classic motorcycle in side view, cut from ink black paper with cream details.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

### מקטע 7 · מה אומרים הלקוחות

#### 24. `public/media/textures/cork.webp`
- **איפה באתר:** לוח השעם שעליו נעוצים הפתקים
- **גודל ופורמט:** 512×512, seamless, עד 20KB

```
Texture of a cork noticeboard, warm brown close to #C8A67A, fine even granules. Flat top-down scan, perfectly even lighting, no shadows, no creases, no objects, no text. Seamless and tileable in both directions.
```

#### 25. `public/media/textures/paper-lined.webp`
- **איפה באתר:** נייר השורות של פתקי הביקורת
- **גודל ופורמט:** 512×512, seamless, עד 20KB

```
Texture of a ruled notebook page, cream paper with thin pale blue horizontal lines and one faint red vertical margin line, no writing. Flat top-down scan, perfectly even lighting, no shadows, no creases, no objects, no text. Seamless and tileable in both directions.
```

#### 26. `public/media/textures/paper-receipt.webp`
- **איפה באתר:** נייר הקבלה של ביקורות בסגנון קבלה
- **גודל ופורמט:** 512×512, seamless, עד 20KB

```
Texture of thin white thermal receipt paper, faint vertical fibre lines, barely visible grey smudges, no printing. Flat top-down scan, perfectly even lighting, no shadows, no creases, no objects, no text. Seamless and tileable in both directions.
```

#### 27. `public/media/decor/pushpin-red.png`
- **איפה באתר:** הסיכה שנועצת כל פתק
- **גודל ופורמט:** 300×300, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a single round red push pin seen from directly above, with a small hard shadow.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

### מקטע 8 · לאן אני מגיע (אזור ושעות)

#### 28. `public/media/illustrations/area-map.png`
- **איפה באתר:** מפת אזור השירות. הסיכות ושמות היישובים נוספים בקוד
- **גודל ופורמט:** 1600×1200, PNG בלי שקיפות
- **הערה:** לעדכן את האזור בפרומפט (במקום central Israel) אחרי שדניאל מגדיר לאן הוא מגיע.

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a hand-drawn retro road map of central Israel: the Mediterranean coastline along the left edge as one cut sheet of petrol blue paper, cream land, main roads as thick confident ink black lines, thinner secondary roads, small kraft paper patches for towns. 1960s motoring atlas feel. No pins, no place names, no compass lettering.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges.
```

#### 29. `public/media/decor/map-pin.png`
- **איפה באתר:** הסיכות שעל המפה
- **גודל ופורמט:** 300×400, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a single map pin with a round signal red head and a short ink black needle, seen at a slight angle, with a small hard shadow.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

### מקטע 9 · שאלות נפוצות

מגירות הכרטסת מצוירות בקוד. אין צורך בגרפיקה מהמחולל.

### מקטע 10 · הכריכה האחורית

#### 30. `public/media/decor/sticker-service.png`
- **איפה באתר:** מדבקת הטיפול הגדולה. הכיתוב "הטיפול הבא: כשתצטרך" נוסף בקוד
- **גודל ופורמט:** 1400×1000, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a large rectangular vintage oil-change reminder sticker like those placed inside a windscreen: cream with a signal red header band and three empty ruled lines, slightly rounded corners, the top corner peeling up a little.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

---

## ג. עמודי השירותים (9 עמודים)

לכל שירות שלושה קבצים: **אייקון** (מופיע בכרטיס העבודה בעמוד הבית, בבורר התקלות ובראש עמוד השירות), **תצלום עבודה** (מופיע בעמוד השירות, זמני עד צילום אמיתי), ולחלק מהשירותים גם **לופ וידאו**.

### מצברים והתנעה (`/services/battery`)

#### 31. `public/media/illustrations/service-battery.png`
- **איפה באתר:** אייקון השירות "מצברים והתנעה": כרטיס העבודה, בורר התקלות, ראש עמוד השירות
- **גודל ופורמט:** 1024×1024, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a car battery with two terminals and a pair of jump-start clamps resting on top, one red and one black. Battery body in petrol blue.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

#### 32. `public/media/photos-bw/service-battery.jpg`
- **איפה באתר:** תצלום העבודה בעמוד השירות "מצברים והתנעה"
- **גודל ופורמט:** 1600×1200, JPG
- **הערה:** זמני עד צילום אמיתי.

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: close-up of two hands in work gloves attaching a red jump-start clamp to the terminal of a car battery under an open bonnet, a portable booster pack resting on the engine bay edge.

Style: documentary photograph that will be converted to high-contrast black and white with a halftone print screen and hand-cut out for a paper collage. Natural daylight, real Israeli roadside or parking-lot setting, plain uncluttered background so the subject can be cut out, slightly warm tones like an old colour print, 35mm lens look, sharp focus on the subject. No visible face, no readable licence plate, no car brand badges, no text, no logos, no watermark.
```

### מוסך נייד (`/services/mobile-garage`)

#### 33. `public/media/illustrations/service-mobile-garage.png`
- **איפה באתר:** אייקון השירות "מוסך נייד": כרטיס העבודה, בורר התקלות, ראש עמוד השירות
- **גודל ופורמט:** 1024×1024, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a small service van seen from the side with its rear doors open and shelves of tools visible inside. Van in cream with a red stripe, ink black wheels.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

#### 34. `public/media/photos-bw/service-mobile-garage.jpg`
- **איפה באתר:** תצלום העבודה בעמוד השירות "מוסך נייד"
- **גודל ופורמט:** 1600×1200, JPG
- **הערה:** זמני עד צילום אמיתי.

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: the open rear of a white service van parked in a residential car park, tidy shelves of tool cases, a jack and a battery booster, seen straight on. No people.

Style: documentary photograph that will be converted to high-contrast black and white with a halftone print screen and hand-cut out for a paper collage. Natural daylight, real Israeli roadside or parking-lot setting, plain uncluttered background so the subject can be cut out, slightly warm tones like an old colour print, 35mm lens look, sharp focus on the subject. No visible face, no readable licence plate, no car brand badges, no text, no logos, no watermark.
```

#### 35. `public/media/loops/van-arrive.mp4`
- **איפה באתר:** לופ וידאו בעמוד השירות "מוסך נייד" ובגלריה
- **גודל ופורמט:** 720×720, 4 שניות, MP4 עד 800KB, ועוד תמונת פוסטר `van-arrive.jpg`
- **הערה:** למחולל וידאו. זמני עד שיהיה סרטון אמיתי.

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a plain white service van drives slowly into frame on a quiet residential street and stops at the kerb. Wide shot, no people visible, no markings on the van.

Style: 4 second silent video clip that loops cleanly, locked-off steady camera, natural daylight, real Israeli roadside or parking-lot setting, slightly warm tones like old colour film, shallow depth of field. Close-up on hands and tools only: no visible face, no readable licence plate, no car brand badges, no text, no logos.
```

### תיקון פנצ'ר (`/services/puncture`)

#### 36. `public/media/illustrations/service-puncture.png`
- **איפה באתר:** אייקון השירות "תיקון פנצ'ר": כרטיס העבודה, בורר התקלות, ראש עמוד השירות
- **גודל ופורמט:** 1024×1024, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a car tyre with a single nail stuck in the tread and a small red repair patch next to it. Tyre in ink black, rim in cream.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

#### 37. `public/media/photos-bw/service-puncture.jpg`
- **איפה באתר:** תצלום העבודה בעמוד השירות "תיקון פנצ'ר"
- **גודל ופורמט:** 1600×1200, JPG
- **הערה:** זמני עד צילום אמיתי.

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: close-up of two hands pushing a tyre-repair plug tool into the tread of a car tyre, the car raised slightly on a jack at the roadside.

Style: documentary photograph that will be converted to high-contrast black and white with a halftone print screen and hand-cut out for a paper collage. Natural daylight, real Israeli roadside or parking-lot setting, plain uncluttered background so the subject can be cut out, slightly warm tones like an old colour print, 35mm lens look, sharp focus on the subject. No visible face, no readable licence plate, no car brand badges, no text, no logos, no watermark.
```

### החלפת גלגל (`/services/wheel-change`)

#### 38. `public/media/illustrations/service-wheel-change.png`
- **איפה באתר:** אייקון השירות "החלפת גלגל": כרטיס העבודה, בורר התקלות, ראש עמוד השירות
- **גודל ופורמט:** 1024×1024, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a spare wheel leaning against a scissor jack, with a cross-shaped wheel wrench in front. Jack in signal red, wrench in petrol blue.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

#### 39. `public/media/photos-bw/service-wheel-change.jpg`
- **איפה באתר:** תצלום העבודה בעמוד השירות "החלפת גלגל"
- **גודל ופורמט:** 1600×1200, JPG
- **הערה:** זמני עד צילום אמיתי.

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: close-up of two hands turning a cross-shaped wheel wrench on the wheel nuts of an ordinary car raised on a jack at the roadside, the spare wheel lying flat beside it.

Style: documentary photograph that will be converted to high-contrast black and white with a halftone print screen and hand-cut out for a paper collage. Natural daylight, real Israeli roadside or parking-lot setting, plain uncluttered background so the subject can be cut out, slightly warm tones like an old colour print, 35mm lens look, sharp focus on the subject. No visible face, no readable licence plate, no car brand badges, no text, no logos, no watermark.
```

#### 40. `public/media/loops/wheel-spin.mp4`
- **איפה באתר:** לופ וידאו בעמוד השירות "החלפת גלגל" ובגלריה
- **גודל ופורמט:** 720×720, 4 שניות, MP4 עד 800KB, ועוד תמונת פוסטר `wheel-spin.jpg`
- **הערה:** למחולל וידאו. זמני עד שיהיה סרטון אמיתי.

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: two hands spin a cross-shaped wheel wrench on a wheel nut of a car raised on a jack; the wrench makes two full turns and stops in the starting position.

Style: 4 second silent video clip that loops cleanly, locked-off steady camera, natural daylight, real Israeli roadside or parking-lot setting, slightly warm tones like old colour film, shallow depth of field. Close-up on hands and tools only: no visible face, no readable licence plate, no car brand badges, no text, no logos.
```

### אבחון תקלות (`/services/diagnostics`)

#### 41. `public/media/illustrations/service-diagnostics.png`
- **איפה באתר:** אייקון השירות "אבחון תקלות": כרטיס העבודה, בורר התקלות, ראש עמוד השירות
- **גודל ופורמט:** 1024×1024, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a handheld car diagnostic scanner with a blank screen and a coiled cable ending in an OBD plug. Scanner in petrol blue with a blank mint green screen.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

#### 42. `public/media/photos-bw/service-diagnostics.jpg`
- **איפה באתר:** תצלום העבודה בעמוד השירות "אבחון תקלות"
- **גודל ופורמט:** 1600×1200, JPG
- **הערה:** זמני עד צילום אמיתי.

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: close-up of a hand holding a handheld diagnostic scanner plugged into the socket under the dashboard of a car, the scanner screen glowing but unreadable, steering wheel out of focus behind.

Style: documentary photograph that will be converted to high-contrast black and white with a halftone print screen and hand-cut out for a paper collage. Natural daylight, real Israeli roadside or parking-lot setting, plain uncluttered background so the subject can be cut out, slightly warm tones like an old colour print, 35mm lens look, sharp focus on the subject. No visible face, no readable licence plate, no car brand badges, no text, no logos, no watermark.
```

#### 43. `public/media/loops/scan.mp4`
- **איפה באתר:** לופ וידאו בעמוד השירות "אבחון תקלות" ובגלריה
- **גודל ופורמט:** 720×720, 4 שניות, MP4 עד 800KB, ועוד תמונת פוסטר `scan.jpg`
- **הערה:** למחולל וידאו. זמני עד שיהיה סרטון אמיתי.

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a hand holds a handheld diagnostic scanner connected by a cable under a car dashboard; abstract unreadable bars and lines scroll on its screen.

Style: 4 second silent video clip that loops cleanly, locked-off steady camera, natural daylight, real Israeli roadside or parking-lot setting, slightly warm tones like old colour film, shallow depth of field. Close-up on hands and tools only: no visible face, no readable licence plate, no car brand badges, no text, no logos.
```

### תקלות חשמל (`/services/electrical`)

#### 44. `public/media/illustrations/service-electrical.png`
- **איפה באתר:** אייקון השירות "תקלות חשמל": כרטיס העבודה, בורר התקלות, ראש עמוד השירות
- **גודל ופורמט:** 1024×1024, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a blade car fuse and a lightning-bolt spark crossing a short piece of wire. Fuse in signal red, wire in ink black, bolt in yellow.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

#### 45. `public/media/photos-bw/service-electrical.jpg`
- **איפה באתר:** תצלום העבודה בעמוד השירות "תקלות חשמל"
- **גודל ופורמט:** 1600×1200, JPG
- **הערה:** זמני עד צילום אמיתי.

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: close-up of two hands holding multimeter probes against the fuse box of a car, coloured fuses visible, the multimeter resting on the edge of the engine bay.

Style: documentary photograph that will be converted to high-contrast black and white with a halftone print screen and hand-cut out for a paper collage. Natural daylight, real Israeli roadside or parking-lot setting, plain uncluttered background so the subject can be cut out, slightly warm tones like an old colour print, 35mm lens look, sharp focus on the subject. No visible face, no readable licence plate, no car brand badges, no text, no logos, no watermark.
```

### ביטול קודנית (`/services/immobilizer`)

#### 46. `public/media/illustrations/service-immobilizer.png`
- **איפה באתר:** אייקון השירות "ביטול קודנית": כרטיס העבודה, בורר התקלות, ראש עמוד השירות
- **גודל ופורמט:** 1024×1024, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: an old car immobilizer keypad with a grid of twelve blank square buttons and a car key lying beside it. Keypad in ink black with cream buttons, key in kraft brown.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

#### 47. `public/media/photos-bw/service-immobilizer.jpg`
- **איפה באתר:** תצלום העבודה בעמוד השירות "ביטול קודנית"
- **גודל ופורמט:** 1600×1200, JPG
- **הערה:** זמני עד צילום אמיתי.

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: close-up of a hand with a small screwdriver working on a small numeric keypad unit mounted beside the steering column of an older car, the button faces blurred and unreadable.

Style: documentary photograph that will be converted to high-contrast black and white with a halftone print screen and hand-cut out for a paper collage. Natural daylight, real Israeli roadside or parking-lot setting, plain uncluttered background so the subject can be cut out, slightly warm tones like an old colour print, 35mm lens look, sharp focus on the subject. No visible face, no readable licence plate, no car brand badges, no text, no logos, no watermark.
```

### תדלוק שגוי (`/services/wrong-fuel`)

#### 48. `public/media/illustrations/service-wrong-fuel.png`
- **איפה באתר:** אייקון השירות "תדלוק שגוי": כרטיס העבודה, בורר התקלות, ראש עמוד השירות
- **גודל ופורמט:** 1024×1024, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a fuel pump nozzle with a clear hose draining into a jerry can. Nozzle in signal red, jerry can in mint green.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

#### 49. `public/media/photos-bw/service-wrong-fuel.jpg`
- **איפה באתר:** תצלום העבודה בעמוד השירות "תדלוק שגוי"
- **גודל ופורמט:** 1600×1200, JPG
- **הערה:** זמני עד צילום אמיתי.

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: close-up of a transparent hose running from the fuel filler of a car into a metal jerry can on the ground, two gloved hands holding a small hand pump.

Style: documentary photograph that will be converted to high-contrast black and white with a halftone print screen and hand-cut out for a paper collage. Natural daylight, real Israeli roadside or parking-lot setting, plain uncluttered background so the subject can be cut out, slightly warm tones like an old colour print, 35mm lens look, sharp focus on the subject. No visible face, no readable licence plate, no car brand badges, no text, no logos, no watermark.
```

#### 50. `public/media/loops/fuel-pump.mp4`
- **איפה באתר:** לופ וידאו בעמוד השירות "תדלוק שגוי" ובגלריה
- **גודל ופורמט:** 720×720, 4 שניות, MP4 עד 800KB, ועוד תמונת פוסטר `fuel-pump.jpg`
- **הערה:** למחולל וידאו. זמני עד שיהיה סרטון אמיתי.

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: amber fuel flows steadily through a transparent hose into a metal jerry can on the asphalt; a gloved hand steadies the hose.

Style: 4 second silent video clip that loops cleanly, locked-off steady camera, natural daylight, real Israeli roadside or parking-lot setting, slightly warm tones like old colour film, shallow depth of field. Close-up on hands and tools only: no visible face, no readable licence plate, no car brand badges, no text, no logos.
```

### חילוץ דרכים (`/services/roadside-rescue`)

#### 51. `public/media/illustrations/service-roadside-rescue.png`
- **איפה באתר:** אייקון השירות "חילוץ דרכים": כרטיס העבודה, בורר התקלות, ראש עמוד השירות
- **גודל ופורמט:** 1024×1024, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a red warning triangle standing on a road edge next to a tow hook on a short chain. Triangle in signal red with a cream centre, hook in ink black.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

#### 52. `public/media/photos-bw/service-roadside-rescue.jpg`
- **איפה באתר:** תצלום העבודה בעמוד השירות "חילוץ דרכים"
- **גודל ופורמט:** 1600×1200, JPG
- **הערה:** זמני עד צילום אמיתי.

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a red warning triangle standing on the asphalt of a road shoulder in the foreground, behind it out of focus an ordinary car with hazard lights on and a white service van pulled up behind it. No people.

Style: documentary photograph that will be converted to high-contrast black and white with a halftone print screen and hand-cut out for a paper collage. Natural daylight, real Israeli roadside or parking-lot setting, plain uncluttered background so the subject can be cut out, slightly warm tones like an old colour print, 35mm lens look, sharp focus on the subject. No visible face, no readable licence plate, no car brand badges, no text, no logos, no watermark.
```

---

## ד. עמוד "הסיפור" (`/about`)

שלושת הפרקים (סבא, אבא, דניאל) נשענים על תצלומים אמיתיים. מהמחולל:

#### 53. `public/media/photos-bw/tools-flatlay.jpg`
- **איפה באתר:** תצלום רקע לפרק "הרכב והציוד"
- **גודל ופורמט:** 2000×1300, JPG

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a flat lay seen from directly above of well-used mechanic's hand tools arranged neatly in rows on a piece of brown cardboard: spanners, sockets, pliers, a multimeter, jump leads, a tyre-pressure gauge. No hands, no people.

Style: documentary photograph that will be converted to high-contrast black and white with a halftone print screen and hand-cut out for a paper collage. Natural daylight, real Israeli roadside or parking-lot setting, plain uncluttered background so the subject can be cut out, slightly warm tones like an old colour print, 35mm lens look, sharp focus on the subject. No visible face, no readable licence plate, no car brand badges, no text, no logos, no watermark.
```

#### 54. `public/media/illustrations/about-certificates.png`
- **איפה באתר:** איור לפרק "הסמכות", עד שיצולמו התעודות האמיתיות
- **גודל ופורמט:** 1200×900, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: three overlapping blank certificates on cream paper with thin ink borders and empty ruled lines, one with a round red wax-seal shape in the corner, held together by a steel paper clip.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

## ה. עמוד הקשר (`/contact`)

#### 55. `public/media/decor/stamp-rect.png`
- **איפה באתר:** חותמת "נשלח" אחרי שליחת הטופס, וחותמות שגיאה. הכיתוב נוסף בקוד
- **גודל ופורמט:** 900×400, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a rectangular rubber ink stamp impression in signal red: thick double border, completely empty inside, uneven ink coverage with small gaps, rotated a few degrees.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

#### 56. `public/media/decor/paperclip.png`
- **איפה באתר:** אטב שמחזיק את טופס הקשר
- **גודל ופורמט:** 300×500, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a single steel paper clip seen from directly above, in ink black and cream.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

## ו. עמוד 404 ("הדף הזה נשאר בלי דלק")

#### 57. `public/media/illustrations/404-fuel-gauge.png`
- **איפה באתר:** האיור המרכזי בעמוד השגיאה
- **גודל ופורמט:** 1200×900, PNG שקוף

```
Context: artwork for the website of Magen Motors, a roadside-assistance and mobile-garage service in Israel run by Daniel, a certified third-generation mechanic who drives to the customer and fixes the car on the spot. The whole site is designed as the garage's old ring binder: cream cardstock, kraft paper, job cards, taped-in photographs, round stickers and ink stamps.

Subject: a vintage car fuel gauge: a semicircular cream dial with tick marks and no letters on a signal red backing plate, the ink black needle resting at the empty end.

Style: paper cut-out collage illustration, flat sheets of coloured paper layered on top of each other, visible hand-cut edges, soft layered drop shadow from a single light above, slight print misregistration, 1960s car service manual feel. Strict palette: cream #F6EFE0, kraft brown #C8A67A, ink black #1B1A18, signal red #C9371F, petrol blue #1F4E79, mint green #9CC9B0, with yellow #F2B91E only as a tiny accent. No gradients, no gloss, no glass, no neon, no 3D render, no photorealism. No text, no letters, no numbers, no logos, no car brand badges. Isolated on a transparent background, object fills about 80% of the frame.
```

## ז. עמודי הנגישות והפרטיות

עמודי טקסט. אין צורך בגרפיקה.

---

## רשימת בדיקה לכל קובץ שיוצא מהמחולל

- [ ] אין טקסט, אותיות, מספרים או לוגו בתמונה.
- [ ] אין סמל של יצרן רכב, ואין לוחית רישוי קריאה.
- [ ] בתצלומים ובסרטונים: אין פנים.
- [ ] באיורים: רק צבעי הפלטה, בלי גרדיאנטים ובלי ברק, והצל נופל כלפי מטה.
- [ ] הרקע שקוף באמת (לא משבצות אפורות שנאפו לתוך התמונה).
- [ ] מרקמים: נבדקו בריצוף 2×2 ואין תפר נראה.
- [ ] שם הקובץ והתיקייה תואמים למה שרשום מעל הפרומפט.

סך הכול: 57 קבצים.
