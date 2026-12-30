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
assets/images/scrapbook/december/december-2026.jpg
```

The existing hero images are `assets/images/hero/becky-portrait.jpg` and `assets/images/hero/couple.jpg`; no replacement is needed unless you want to change them.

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

Put undated or month-independent photographs in `scrapbook/little-moments/`. Register them only in `littleMoments.photos` in `js/scrapbook.js`; this collection is independent of January–December.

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
