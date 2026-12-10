# ביקורות

`reviews.json` ריק בכוונה. מוסיפים רק ביקורות אמיתיות, באישור הלקוח. כל עוד הקובץ ריק, מקטע הביקורות באתר מוסתר.

מבנה של ביקורת:

```json
{
  "text": "הביקורת, במילים של הלקוח",
  "name": "שם פרטי",
  "city": "יישוב",
  "service": "battery",
  "date": "2026-11",
  "source": "google",
  "style": "note",
  "image": "media/reviews/01.jpg"
}
```

- `service`: ה-slug של השירות מתוך `services.json`.
- `source`: `google` / `whatsapp` / `other`.
- `style`: `note` (פתק) / `receipt` (קבלה) / `photo` (צילום מסך מודבק).
- `image`: אופציונלי, רק ל-`style: photo`.
