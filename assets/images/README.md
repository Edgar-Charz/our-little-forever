# Photo guide

## Exact monthly filenames

Add a photo using the exact filename below in its matching folder. These same files are used by both the scrapbook and the Our Journey timeline. You only need to add each photo once.

```text
assets/images/scrapbook/january/january-2026.jpg
assets/images/scrapbook/february/february-2026.jpg
assets/images/scrapbook/march/march-2026.jpg
assets/images/scrapbook/april/april-2026.jpg
assets/images/scrapbook/may/may-2026.jpg
assets/images/scrapbook/june/june-2026.jpg
assets/images/scrapbook/july/july-2026.jpg
assets/images/scrapbook/august/august-2026.jpg
assets/images/scrapbook/september/september-2026.jpg
assets/images/scrapbook/october/october-2026.jpg
assets/images/scrapbook/november/november-2026.jpg
assets/images/scrapbook/december/december-2026.JPG
```

The existing hero images are `assets/images/hero/becky-portrait.jpg` and `assets/images/hero/couple.jpg`; no replacement is needed unless you want to change them.

The January first-date scrapbook page can use this separate photo file:

```text
assets/images/scrapbook/january/january-first-date-2026.jpg
```

This is optional. Add a photograph from the date at that path; until then, the scrapbook will show its designed photo placeholder.

The May Saturday running page can use this separate photo file:

```text
assets/images/scrapbook/may/may-saturday-run-2026.jpg
```

This is optional. Add a photograph from one of your Kwanza Buku Mbili Run Club mornings at that path; until then, the scrapbook will show its designed photo placeholder.

The June first-getaway scrapbook page can use this separate photo file:

```text
assets/images/scrapbook/june/june-first-baecation-2026.jpg
```

This is optional. Add a photograph from the getaway at that path; until then, the scrapbook will show its designed photo placeholder. The existing `june-2026.jpg` remains with the installation-night page.

The July finals-season scrapbook page can use this separate photo file:

```text
assets/images/scrapbook/july/july-finals-movie-night-2026.jpg
```

This is optional. Add a photograph from that time at this path; until then, the scrapbook will show its designed photo placeholder.

The August page about the nights together after exams can use this separate photo file:

```text
assets/images/scrapbook/august/august-last-nights-2026.jpg
```

This is optional. Add a photograph from those days at this path; until then, the scrapbook will show its designed photo placeholder. The existing `august-2026.jpg` remains with the Zanzibar return page.

The October gown-pickup and clearance scrapbook pages can each use a separate photograph:

```text
assets/images/scrapbook/october/october-gown-pickup-2026.jpg
assets/images/scrapbook/october/october-clearance-aspec-2026.jpg
```

These are optional. Add a photograph to either path when available; until then, the scrapbook will show its designed placeholder. The existing `october-2026.jpg` remains with the graduation page.

The December year-end scrapbook page can use this separate photo file:

```text
assets/images/scrapbook/december/december-year-end-2026.jpg
```

This is optional. Add a photograph of you together at this path; until then, the scrapbook will show its designed placeholder. The existing `december-2026.JPG` remains with the Segerea date page.

## Existing photographs

The image inventory includes `hero/couple.jpg` (the source portrait) and the optimized `hero/becky-portrait.jpg` used on the homepage. The source is preserved. No scrapbook photographs have been added yet.

## Scrapbook photographs

Put dated photographs in the matching folder under `scrapbook/`, for example:

```text
assets/images/scrapbook/january/phone-photo-1.jpg
assets/images/scrapbook/january/phone-photo-2.jpg
```

The scrapbook is served from `pages/scrapbook.html`, so use paths beginning with `../assets/images/` in `js/scrapbook.js`. Add each photo to the month’s `photos` array. The book arranges up to three photos on a spread and adds more spreads automatically.

```js
{
  id: 'january-photo-01',
  src: '../assets/images/scrapbook/january/phone-photo-1.jpg',
  alt: 'A short, accurate description of what is in the photograph',
  caption: 'A caption in your own words',
  date: '',
  note: '',
  category: '',
  decoration: '✦'
}
```

Only fill in dates, captions and notes that you know are accurate. `alt`, `caption`, `date`, `note`, `category` and `decoration` are optional. Use a unique `id` for each photograph.

## Our Little Moments

Put undated or month-independent photographs in `scrapbook/little-moments/`. Register them only in `littleMoments.photos` in `js/scrapbook.js`; this collection is independent of January–December. The collection currently includes the intro photograph and six full-spread photo pages:

```text
assets/images/scrapbook/little-moments/moments.JPG
assets/images/scrapbook/little-moments/moment-01.jpg
assets/images/scrapbook/little-moments/moment-02.jpg
assets/images/scrapbook/little-moments/moment-03.jpg
assets/images/scrapbook/little-moments/moment-04.jpg
assets/images/scrapbook/little-moments/moment-05.jpg
assets/images/scrapbook/little-moments/favorite-memo.jpg
```

Each photo page already has a short caption. Add or replace photos at these paths; you can change captions or alt text in the matching `littleMoments` entries in `js/scrapbook.js`. `favorite-memo.jpg` also serves as the empty-state cover for Our Favourite Memories.

The intro photo `moments.JPG` uses the caption “No date needed. I just wanted to keep this moment with you.” When favourite photos have not been selected yet, `favorite-memo.jpg` appears as a full-spread cover with the caption “A little collection, made of moments we love.” Saved favourites replace that cover and each appear on their own full-spread page.

## Favourites and lightbox

Once a real image loads, its heart button can save it to Our Favourite Memories. Favourites are IDs stored in Becky’s browser; the image files stay in the project. The lightbox and random-memory button only use photographs that loaded successfully. Empty placeholders are never treated as memories.

## Image recommendations

- Use JPG or WebP for photographs.
- Export scrapbook images around 1200 × 900 pixels and compress them before adding.
- Keep the original separately if you need it.
- Write alt text from what is actually visible; don’t infer a date or event.
- Keep all image paths relative so GitHub Pages can serve the project.

## Homepage hero and timeline

The hero already uses `hero/becky-portrait.jpg`. The monthly files listed above are shared by the timeline and scrapbook, so add a photo only when its month is known. Until then, the designed placeholder remains visible.
