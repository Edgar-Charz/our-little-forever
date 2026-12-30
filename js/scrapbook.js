(() => {
  const monthlyMemories = [
    { id: 'january', month: 'January', year: 2026, title: 'The beginning of us', description: 'January 2026 marks the beginning of our story. A memory from this month is waiting to be placed here.', note: 'The first page of our story, waiting for its memory.', photos: [{ id: 'january-2026-photo', src: '../assets/images/scrapbook/january/january-2026.jpg', alt: 'A January 2026 scrapbook photo' }] },
    { id: 'february', month: 'February', year: 2026, title: 'A page for February', description: 'A little moment worth remembering.', note: 'A page to fill with something true to us.', photos: [{ id: 'february-2026-photo', src: '../assets/images/scrapbook/february/february-2026.jpg', alt: 'A February 2026 scrapbook photo' }] },
    { id: 'march', month: 'March', year: 2026, title: 'A page for March', description: 'A memory waiting to be placed here.', note: 'One more page in our story.', photos: [{ id: 'march-2026-photo', src: '../assets/images/scrapbook/march/march-2026.jpg', alt: 'A March 2026 scrapbook photo' }] },
    { id: 'april', month: 'April', year: 2026, title: 'A page for April', description: 'One more page in our story.', note: 'A little space for a real memory.', photos: [{ id: 'april-2026-photo', src: '../assets/images/scrapbook/april/april-2026.jpg', alt: 'An April 2026 scrapbook photo' }] },
    { id: 'may', month: 'May', year: 2026, title: 'A page for May', description: 'A beautiful memory from this month.', note: 'A moment of ours belongs here.', photos: [{ id: 'may-2026-photo', src: '../assets/images/scrapbook/may/may-2026.jpg', alt: 'A May 2026 scrapbook photo' }] },
    { id: 'june', month: 'June', year: 2026, title: 'A page for June', description: 'A memory waiting to be placed here.', note: 'Something lovely from this month, when we are ready.', photos: [{ id: 'june-2026-photo', src: '../assets/images/scrapbook/june/june-2026.jpg', alt: 'A June 2026 scrapbook photo' }] },
    { id: 'july', month: 'July', year: 2026, title: 'A page for July', description: 'A little moment worth remembering.', note: 'A page to keep close.', photos: [{ id: 'july-2026-photo', src: '../assets/images/scrapbook/july/july-2026.jpg', alt: 'A July 2026 scrapbook photo' }] },
    { id: 'august', month: 'August', year: 2026, title: 'A page for August', description: 'One more page in our story.', note: 'Our next real memory goes here.', photos: [{ id: 'august-2026-photo', src: '../assets/images/scrapbook/august/august-2026.jpg', alt: 'An August 2026 scrapbook photo' }] },
    { id: 'september', month: 'September', year: 2026, title: 'A page for September', description: 'A beautiful memory from this month.', note: 'A little note to add when the page is ready.', photos: [{ id: 'september-2026-photo', src: '../assets/images/scrapbook/september/september-2026.jpg', alt: 'A September 2026 scrapbook photo' }] },
    { id: 'october', month: 'October', year: 2026, title: 'A page for October', description: 'A memory waiting to be placed here.', note: 'A moment worth keeping, when we choose it.', photos: [{ id: 'october-2026-photo', src: '../assets/images/scrapbook/october/october-2026.jpg', alt: 'An October 2026 scrapbook photo' }] },
    { id: 'november', month: 'November', year: 2026, title: 'A page for November', description: 'A little moment worth remembering.', note: 'This page is waiting for our words.', photos: [{ id: 'november-2026-photo', src: '../assets/images/scrapbook/november/november-2026.jpg', alt: 'A November 2026 scrapbook photo' }] },
    { id: 'december', month: 'December', year: 2026, title: 'A page for December', description: 'One more page in our story.', note: 'The year has a page here for us to fill.', photos: [{ id: 'december-2026-photo', src: '../assets/images/scrapbook/december/december-2026.jpg', alt: 'A December 2026 scrapbook photo' }] }
  ];

  const littleMoments = {
    id: 'little-moments', title: 'Our Little Moments', subtitle: "Some memories don't need a date. They are special simply because they are ours.",
    introduction: 'A space for the photographs that feel like us, without needing to belong to a month.', photos: []
  };
  const openingPages = {
    id: 'opening-pages',
    label: 'Opening pages',
    photoMessage: 'My favourite view will always be you, Becky. ❤️',
    photos: [
      { id: 'opening-becky-portrait', src: '../assets/images/hero/becky-portrait.jpg', alt: 'Becky seated outdoors', caption: 'A smile I love' }
    ]
  };
  const handwrittenNotes = [
    'A little moment I want to keep forever.',
    'If I could relive this moment...',
    'One of my favourite things about us.',
    'I hope we make a thousand more memories.',
    'Some moments are impossible to forget.'
  ];

  const frame = document.querySelector('#book-frame');
  const openButton = document.querySelector('#open-book-button');
  const closeButton = document.querySelector('#close-book');
  const returnBeginningButton = document.querySelector('#return-to-beginning');
  const book = document.querySelector('#open-book');
  const cover = document.querySelector('#book-cover');
  const coverInside = cover?.querySelector('.cover-inside');
  const photoPage = document.querySelector('.spread-page--photo');
  const wordsPage = document.querySelector('.spread-page--words');
  const spine = document.querySelector('.book-spine');
  const closingPage = document.querySelector('#closing-page');
  const controls = document.querySelector('#book-controls');
  const previousButton = document.querySelector('#previous-page');
  const nextButton = document.querySelector('#next-page');
  const previousEdge = document.querySelector('#page-edge-previous');
  const nextEdge = document.querySelector('#page-edge-next');
  const photos = document.querySelector('#memory-photos');
  const details = document.querySelector('#memory-details');
  const indicator = document.querySelector('#page-indicator');
  const progressBar = document.querySelector('#progress-bar');
  const progressFill = document.querySelector('#progress-fill');
  const footnote = document.querySelector('#scrapbook-footnote');
  const swipeHint = document.querySelector('#book-swipe-hint');
  const pageTurn = document.querySelector('#page-turn');
  const turnFront = pageTurn?.querySelector('.page-turn__front');
  const turnBack = pageTurn?.querySelector('.page-turn__back');
  const chapterIndex = document.querySelector('#chapter-index');
  const chapterIndexList = document.querySelector('#chapter-index-list');
  const extraControls = document.querySelector('#book-extra-controls');
  const surpriseButton = document.querySelector('#memory-surprise');
  const surpriseStatus = document.querySelector('#memory-surprise-status');
  const lightbox = document.querySelector('#photo-lightbox');
  const lightboxDialog = lightbox?.querySelector('[role="dialog"]');
  const lightboxImage = document.querySelector('#lightbox-image');
  const lightboxMissing = document.querySelector('#lightbox-missing');
  const lightboxCaption = document.querySelector('#lightbox-caption');
  const lightboxDate = document.querySelector('#lightbox-date');
  const lightboxNote = document.querySelector('#lightbox-note');
  const lightboxClose = document.querySelector('#lightbox-close');
  const lightboxPrevious = document.querySelector('#lightbox-previous');
  const lightboxNext = document.querySelector('#lightbox-next');

  if (!frame || !openButton || !book || !controls || !photos || !details || !pageTurn || !lightbox) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const openDuration = reducedMotion ? 30 : 1180;
  const turnDuration = reducedMotion ? 30 : 790;
  const favoriteStorageKey = 'our-little-forever:scrapbook:v2:favourite-photos';
  const favoritePhotoIds = new Set();
  const photoRegistry = [];
  const availablePhotos = new Map();
  let bookPages = [];
  let currentPage = 0;
  let isBusy = false;
  let isBookOpen = false;
  let turnTimer = 0;
  let lightboxItems = [];
  let lightboxIndex = 0;
  let lightboxReturnFocus = null;
  let touchStart = null;
  let suppressSwipeClick = false;

  try {
    const stored = JSON.parse(localStorage.getItem(favoriteStorageKey) || '[]');
    if (Array.isArray(stored)) stored.filter((id) => typeof id === 'string').forEach((id) => favoritePhotoIds.add(id));
  } catch { /* The scrapbook remains usable without localStorage. */ }

  const registerPhotos = (items, sectionId, sectionLabel) => {
    if (!Array.isArray(items)) return [];
    return items.filter((item) => item && typeof item === 'object').map((item, index) => {
      let id = typeof item.id === 'string' && item.id.trim() ? item.id.trim() : `${sectionId}-photo-${index + 1}`;
      if (photoRegistry.some((photo) => photo.id === id)) id = `${sectionId}-${id}-${index + 1}`;
      item.id = id;
      const record = { ...item, id, sectionId, sectionLabel };
      photoRegistry.push(record);
      return record;
    });
  };
  monthlyMemories.forEach((memory) => {
    const legacyPhotos = [memory.images?.main, ...(Array.isArray(memory.images?.details) ? memory.images.details : [])].filter(Boolean).map((src, index) => ({ id: `${memory.id}-legacy-${index + 1}`, src }));
    const sourcePhotos = Array.isArray(memory.photos) && memory.photos.length ? memory.photos : legacyPhotos;
    memory.photos = registerPhotos(sourcePhotos, memory.id, `${memory.month} ${memory.year}`);
  });
  littleMoments.photos = registerPhotos(littleMoments.photos, littleMoments.id, littleMoments.title);
  openingPages.photos = registerPhotos(openingPages.photos, openingPages.id, openingPages.label);
  [...favoritePhotoIds].forEach((id) => { if (!photoRegistry.some((photo) => photo.id === id)) favoritePhotoIds.delete(id); });

  const saveFavorites = () => {
    try { localStorage.setItem(favoriteStorageKey, JSON.stringify([...favoritePhotoIds])); } catch { /* Keep favourites for this visit if storage is blocked. */ }
  };
  const chunksOf = (items, size) => {
    const chunks = [];
    for (let index = 0; index < items.length; index += size) chunks.push(items.slice(index, index + size));
    return chunks;
  };
  const buildPages = () => {
    const pages = [{ key: 'opening-pages', kind: 'introduction', label: openingPages.label, photoGroup: openingPages.photos }];
    monthlyMemories.forEach((memory, monthIndex) => {
      const groups = memory.photos.length ? chunksOf(memory.photos, 3) : [[]];
      groups.forEach((group, segmentIndex) => pages.push({ key: `${memory.id}-${segmentIndex + 1}`, kind: 'month', memory, photoGroup: group, segmentIndex, segmentCount: groups.length, label: `${memory.month} ${memory.year}` }));
      if ([2, 5, 8, 11].includes(monthIndex)) pages.push({ key: `note-${monthIndex + 1}`, kind: 'note', label: 'A little handwritten note', text: handwrittenNotes[(monthIndex + 1) / 3 - 1] });
    });
    pages.push({ key: 'moments-intro', kind: 'moments-intro', label: 'Our Little Moments' });
    chunksOf(littleMoments.photos, 3).forEach((group, index) => pages.push({ key: `moments-${index + 1}`, kind: 'moments', photoGroup: group, pageNumber: index + 1, label: 'Our Little Moments' }));
    const favourites = photoRegistry.filter((photo) => favoritePhotoIds.has(photo.id));
    const favouriteGroups = favourites.length ? chunksOf(favourites, 3) : [[]];
    favouriteGroups.forEach((group, index) => pages.push({ key: `favourites-${index + 1}`, kind: 'favourites', photoGroup: group, label: 'Our Favourite Memories', segmentIndex: index }));
    pages.push({ key: 'closing', kind: 'closing', label: 'The closing page' });
    return pages;
  };
  const makeIndex = () => {
    chapterIndexList.replaceChildren();
    const targets = [{ label: openingPages.label, key: 'opening-pages' }, ...monthlyMemories.map((memory) => ({ label: memory.month, key: `${memory.id}-1` }))];
    targets.push({ label: 'Our Little Moments', key: 'moments-intro' }, { label: 'Our Favourite Memories', key: 'favourites-1' }, { label: 'The closing page', key: 'closing' });
    targets.forEach((target) => {
      const button = document.createElement('button'); button.type = 'button'; button.className = 'chapter-index__item'; button.textContent = target.label;
      button.addEventListener('click', () => {
        const targetIndex = bookPages.findIndex((page) => page.key === target.key);
        if (targetIndex >= 0 && targetIndex !== currentPage) goToPage(targetIndex, targetIndex > currentPage ? 'next' : 'previous');
        chapterIndex.open = false;
      });
      chapterIndexList.append(button);
    });
  };
  const setImageAvailable = (photo, image) => {
    availablePhotos.set(photo.id, photo);
    const figure = image.closest('.memory-photo');
    figure?.classList.add('has-image');
    const heart = figure?.querySelector('.photo-favourite');
    if (heart) heart.disabled = false;
  };
  const makePhoto = (photo, context, index, placeholderOnly = false) => {
    const figure = document.createElement('figure');
    figure.className = `memory-photo memory-photo--scrapbook memory-photo--position-${index + 1}`;
    figure.dataset.photoId = photo?.id || '';
    const placeholder = document.createElement('div'); placeholder.className = 'memory-photo__placeholder';
    placeholder.setAttribute('role', 'img');
    placeholder.setAttribute('aria-label', `Photo placeholder for ${context}`);
    const placeholderLabel = document.createElement('span'); placeholderLabel.textContent = photo?.src ? 'Photograph to add' : 'A memory to add';
    const placeholderSmall = document.createElement('small'); placeholderSmall.textContent = 'Photo placeholder';
    placeholder.append(placeholderLabel, placeholderSmall); figure.append(placeholder);
    if (photo?.decoration) {
      const decoration = document.createElement('span'); decoration.className = 'memory-photo__decoration'; decoration.setAttribute('aria-hidden', 'true'); decoration.textContent = photo.decoration; figure.append(decoration);
    }

    if (photo?.src && !placeholderOnly) {
      const imageButton = document.createElement('button'); imageButton.type = 'button'; imageButton.className = 'memory-photo__open';
      imageButton.setAttribute('aria-label', `View photograph${photo.caption ? `: ${photo.caption}` : ` from ${context}`}`);
      const image = document.createElement('img'); image.src = photo.src; image.alt = photo.alt || photo.caption || `Photograph saved in ${context}`; image.loading = 'lazy';
      image.addEventListener('load', () => setImageAvailable(photo, image), { once: true });
      image.addEventListener('error', () => { figure.classList.remove('has-image'); availablePhotos.delete(photo.id); const heart = figure.querySelector('.photo-favourite'); if (heart) heart.disabled = true; }, { once: true });
      imageButton.append(image); imageButton.addEventListener('click', () => openLightbox(photo.id, imageButton)); figure.append(imageButton);
      const heart = document.createElement('button'); heart.type = 'button'; heart.className = 'photo-favourite'; heart.disabled = !availablePhotos.has(photo.id);
      heart.setAttribute('aria-label', favoritePhotoIds.has(photo.id) ? 'Remove from favourite memories' : 'Add to favourite memories'); heart.setAttribute('aria-pressed', String(favoritePhotoIds.has(photo.id)));
      const heartIcon = document.createElement('span'); heartIcon.setAttribute('aria-hidden', 'true'); heartIcon.textContent = favoritePhotoIds.has(photo.id) ? '\u2665' : '\u2661'; heart.append(heartIcon);
      heart.addEventListener('click', () => toggleFavorite(photo, heart)); figure.append(heart);
    }

    const caption = document.createElement('figcaption'); caption.className = 'memory-photo__caption';
    if (photo?.caption) { const captionText = document.createElement('span'); captionText.textContent = photo.caption; caption.append(captionText); }
    if (photo?.date) { const date = document.createElement('time'); date.className = 'memory-photo__date'; date.textContent = photo.date; caption.append(date); }
    if (photo?.note) { const note = document.createElement('span'); note.className = 'memory-photo__note'; note.textContent = photo.note; caption.append(note); }
    if (photo?.category) { const category = document.createElement('span'); category.className = 'memory-photo__category'; category.textContent = photo.category; caption.append(category); }
    if (caption.childElementCount) figure.append(caption);
    return figure;
  };
  const renderPhotoGroup = (items, context, label) => {
    const group = document.createElement('div');
    const count = items.length || 1;
    group.className = `memory-photo-grid memory-photo-grid--${Math.min(count, 3)}`;
    if (items.length) items.forEach((photo, index) => group.append(makePhoto(photo, context, index)));
    else group.append(makePhoto(null, context, 0, true));
    if (label) {
      const heading = document.createElement('p'); heading.className = 'memory-month'; heading.textContent = label;
      photos.replaceChildren(heading, group);
    } else photos.replaceChildren(group);
  };
  const renderDetails = (headingText, introText, noteText, labelText = '') => {
    const heading = document.createElement('h2'); heading.className = 'memory-heading'; heading.tabIndex = -1; heading.textContent = headingText;
    const description = document.createElement('p'); description.className = 'memory-description'; description.textContent = introText;
    const label = document.createElement('span'); label.className = 'memory-placeholder-label'; label.textContent = labelText;
    const note = document.createElement('p'); note.className = 'memory-note'; note.textContent = noteText;
    details.replaceChildren(heading, description);
    if (labelText) details.append(label);
    if (noteText) details.append(note);
  };
  const renderNotePage = (page) => {
    const noteCard = document.createElement('div'); noteCard.className = 'handwritten-note-page';
    const sparkle = document.createElement('span'); sparkle.setAttribute('aria-hidden', 'true'); sparkle.textContent = '\u2726';
    const prompt = document.createElement('p'); prompt.textContent = page.text;
    const tiny = document.createElement('small'); tiny.textContent = 'A little thought for our pages'; noteCard.append(sparkle, prompt, tiny);
    photos.replaceChildren(noteCard);
    renderDetails('A note to keep', 'A few words can make a page feel a little more like ours.', 'A space for another thought, whenever one finds its way here.');
  };
  const restoreCoverInside = () => {
    if (!cover || !coverInside || coverInside.parentElement === cover) return;
    coverInside.classList.remove('opening-message-page');
    coverInside.classList.add('cover-inside');
    coverInside.setAttribute('aria-hidden', 'true');
    coverInside.removeAttribute('role');
    coverInside.removeAttribute('aria-label');
    cover.append(coverInside);
  };
  const renderBookPage = (index) => {
    const page = bookPages[index];
    if (page.kind !== 'introduction') restoreCoverInside();
    const isClosing = page.kind === 'closing';
    book.classList.toggle('is-introduction', page.kind === 'introduction');
    photoPage.classList.toggle('spread-page--intro-photo', page.kind === 'introduction');
    photoPage.hidden = isClosing; wordsPage.hidden = isClosing; if (spine) spine.hidden = isClosing; closingPage.hidden = !isClosing;
    if (isClosing) return;
    if (page.kind === 'introduction') {
      if (coverInside) {
        coverInside.classList.remove('cover-inside');
        coverInside.classList.add('opening-message-page');
        coverInside.removeAttribute('aria-hidden');
        coverInside.setAttribute('role', 'region');
        coverInside.setAttribute('aria-label', 'Opening scrapbook page');
        details.replaceChildren(coverInside);
      }
      renderPhotoGroup(openingPages.photos, openingPages.label, '');
      const photoMessage = document.createElement('p'); photoMessage.className = 'intro-photo-love-note'; photoMessage.textContent = openingPages.photoMessage;
      photos.append(photoMessage);
    } else if (page.kind === 'month') {
      const memory = page.memory;
      const context = `${memory.month} ${memory.year}`;
      const label = page.segmentCount > 1 ? `${context} · page ${page.segmentIndex + 1} of ${page.segmentCount}` : context;
      renderPhotoGroup(page.photoGroup, context, label);
      const title = page.segmentIndex ? `More from ${memory.month}` : memory.title;
      const intro = page.segmentIndex ? 'Another scrapbook page, ready for more photographs and the words you want to keep with them.' : memory.description;
      renderDetails(title, intro, memory.note, page.photoGroup.some((photo) => photo.src) ? '' : 'Real memories can be added here');
    } else if (page.kind === 'moments-intro') {
      photos.replaceChildren();
      const intro = document.createElement('div'); intro.className = 'scrapbook-section-intro';
      const ornament = document.createElement('span'); ornament.setAttribute('aria-hidden', 'true'); ornament.textContent = '\u2661';
      const title = document.createElement('h3'); title.textContent = littleMoments.title;
      const subtitle = document.createElement('p'); subtitle.textContent = littleMoments.subtitle; intro.append(ornament, title, subtitle); photos.append(intro);
      renderDetails(littleMoments.title, littleMoments.introduction, 'No month needed. Just a moment that belongs in our little book.');
    } else if (page.kind === 'moments') {
      renderPhotoGroup(page.photoGroup, littleMoments.title, `${littleMoments.title} · page ${page.pageNumber}`);
      renderDetails(littleMoments.title, littleMoments.subtitle, 'A memory saved simply because it is ours.', page.photoGroup.some((photo) => photo.src) ? '' : 'Add real photographs to this collection');
    } else if (page.kind === 'favourites') {
      renderPhotoGroup(page.photoGroup, 'Favourite memories', page.photoGroup.length ? 'Our Favourite Memories' : 'A little collection to begin');
      renderDetails('Our Favourite Memories', page.photoGroup.length ? 'The photographs you have chosen to keep especially close.' : 'Favourite photographs will gather here when you tap a heart on a real scrapbook photo.', 'Your favourites stay in their original chapters too.', page.photoGroup.length ? '' : 'No favourite photographs yet');
    } else if (page.kind === 'note') renderNotePage(page);
  };
  const updatePageState = () => {
    const lastIndex = bookPages.length - 1;
    const onClosingPage = bookPages[currentPage]?.kind === 'closing';
    previousButton.disabled = isBusy || currentPage === 0;
    nextButton.disabled = isBusy || currentPage >= lastIndex;
    if (previousEdge) previousEdge.disabled = !isBookOpen || previousButton.disabled;
    if (nextEdge) nextEdge.disabled = !isBookOpen || nextButton.disabled;
    if (closeButton) closeButton.disabled = isBusy || !onClosingPage;
    book.setAttribute('aria-busy', String(isBusy));
    progressBar.setAttribute('aria-valuemax', String(bookPages.length));
    progressBar.setAttribute('aria-valuenow', String(currentPage + 1));
    progressFill.style.width = `${((currentPage + 1) / bookPages.length) * 100}%`;
    indicator.textContent = `${bookPages[currentPage].label} · ${String(currentPage + 1).padStart(2, '0')} / ${bookPages.length}`;
  };
  const focusVisiblePageHeading = () => {
    const heading = details.querySelector('.memory-heading');
    if (heading && heading.getClientRects().length) heading.focus({ preventScroll: true });
    else nextButton.focus({ preventScroll: true });
  };
  const preparePageTurn = (direction) => {
    // Keep the turning leaf as clean paper. Cloned page content can show
    // through the reverse side during the 3D curl and look mirrored.
    turnFront.replaceChildren();
    turnBack.replaceChildren();
    pageTurn.classList.toggle('turning-next', direction === 'next'); pageTurn.classList.toggle('turning-previous', direction === 'previous');
  };
  const rebuildPages = (preserve = true) => {
    const currentKey = bookPages[currentPage]?.key;
    bookPages = buildPages(); makeIndex();
    const nextIndex = preserve ? bookPages.findIndex((page) => page.key === currentKey) : -1;
    currentPage = nextIndex >= 0 ? nextIndex : Math.min(currentPage, bookPages.length - 1);
    if (isBookOpen) { renderBookPage(currentPage); updatePageState(); }
  };
  const goToPage = (nextIndex, direction) => {
    if (!isBookOpen || isBusy || nextIndex < 0 || nextIndex >= bookPages.length || nextIndex === currentPage) return;
    isBusy = true; updatePageState(); preparePageTurn(direction);
    book.classList.add(direction === 'next' ? 'is-turning-next' : 'is-turning-previous');
    // Reveal the destination just after the clean paper leaf crosses the fold.
    // The new content can emerge during the second half without mirrored text
    // appearing on the turning surface.
    window.setTimeout(() => { currentPage = nextIndex; renderBookPage(currentPage); updatePageState(); }, Math.max(15, Math.round(turnDuration * .54)));
    window.setTimeout(() => {
      book.classList.remove('is-turning-next', 'is-turning-previous'); pageTurn.classList.remove('turning-next', 'turning-previous');
      isBusy = false; updatePageState();
      if (bookPages[currentPage]?.kind === 'closing') closeButton.focus({ preventScroll: true });
      else focusVisiblePageHeading();
    }, turnDuration);
  };
  const toggleFavorite = (photo, button) => {
    if (!availablePhotos.has(photo.id)) return;
    if (favoritePhotoIds.has(photo.id)) favoritePhotoIds.delete(photo.id); else favoritePhotoIds.add(photo.id);
    const active = favoritePhotoIds.has(photo.id);
    button.setAttribute('aria-pressed', String(active)); button.setAttribute('aria-label', active ? 'Remove from favourite memories' : 'Add to favourite memories');
    button.querySelector('span').textContent = active ? '\u2665' : '\u2661'; button.classList.toggle('is-favourite', active);
    saveFavorites(); rebuildPages(true);
  };
  const allAvailablePhotos = () => photoRegistry.filter((photo) => availablePhotos.has(photo.id));
  const updateLightbox = () => {
    const photo = lightboxItems[lightboxIndex]; if (!photo) return;
    lightboxImage.hidden = false; lightboxMissing.hidden = true;
    lightboxImage.src = photo.src; lightboxImage.alt = photo.alt || photo.caption || `Photograph saved in ${photo.sectionLabel}`;
    lightboxCaption.textContent = photo.caption || 'A little moment, kept close.';
    lightboxDate.textContent = photo.date || ''; lightboxDate.hidden = !photo.date;
    lightboxNote.textContent = photo.note || ''; lightboxNote.hidden = !photo.note;
    lightboxPrevious.disabled = lightboxItems.length < 2; lightboxNext.disabled = lightboxItems.length < 2;
  };
  const openLightbox = (photoId, trigger) => {
    lightboxItems = allAvailablePhotos(); lightboxIndex = lightboxItems.findIndex((photo) => photo.id === photoId);
    if (lightboxIndex < 0) return;
    lightboxReturnFocus = trigger; updateLightbox(); lightbox.hidden = false; document.body.classList.add('lightbox-open');
    requestAnimationFrame(() => { lightbox.classList.add('is-open'); lightboxDialog.focus({ preventScroll: true }); });
  };
  const closeLightbox = () => {
    if (lightbox.hidden) return;
    lightbox.classList.remove('is-open');
    window.setTimeout(() => {
      lightbox.hidden = true; document.body.classList.remove('lightbox-open');
      if (lightboxReturnFocus?.isConnected) lightboxReturnFocus.focus({ preventScroll: true });
      lightboxReturnFocus = null;
    }, reducedMotion ? 20 : 250);
  };
  const showRandomMemory = () => {
    const list = allAvailablePhotos();
    if (!list.length) { surpriseStatus.textContent = 'This collection is waiting for real photographs. Add a photo path in the scrapbook data and your surprise will be ready.'; return; }
    surpriseStatus.textContent = '';
    const selected = list[Math.floor(Math.random() * list.length)]; openLightbox(selected.id, surpriseButton);
  };

  rebuildPages(false); renderBookPage(0); updatePageState();
  photoRegistry.filter((photo) => typeof photo.src === 'string' && photo.src.trim()).forEach(async (photo) => {
    try {
      const response = await fetch(photo.src, { method: 'HEAD', cache: 'no-store' });
      const contentType = (response.headers.get('content-type') || '').toLowerCase();
      if (response.ok && !contentType.includes('text/html') && !contentType.includes('json')) availablePhotos.set(photo.id, photo);
    } catch { /* No network request should turn an empty or unavailable photo into a memory. */ }
  });
  openButton.addEventListener('click', () => {
    if (openButton.disabled || isBookOpen || isBusy) return;
    openButton.disabled = true; isBusy = true; frame.classList.add('is-opening');
    window.setTimeout(() => {
      frame.classList.remove('is-opening'); frame.classList.add('is-open'); isBookOpen = true; isBusy = false;
      controls.hidden = false; chapterIndex.hidden = false; extraControls.hidden = false; if (footnote) footnote.hidden = true;
      if (swipeHint) swipeHint.hidden = false;
      renderBookPage(currentPage); updatePageState(); focusVisiblePageHeading(); openButton.disabled = false;
    }, openDuration);
  });
  previousButton.addEventListener('click', () => goToPage(currentPage - 1, 'previous'));
  nextButton.addEventListener('click', () => goToPage(currentPage + 1, 'next'));
  previousEdge?.addEventListener('click', () => goToPage(currentPage - 1, 'previous'));
  nextEdge?.addEventListener('click', () => goToPage(currentPage + 1, 'next'));
  closeButton?.addEventListener('click', () => {
    if (!isBookOpen || isBusy) return;
    isBusy = true; frame.classList.add('is-closing'); updatePageState();
    window.setTimeout(() => {
      frame.classList.remove('is-open', 'is-closing', 'is-opening'); currentPage = 0; isBookOpen = false; isBusy = false;
      controls.hidden = true; chapterIndex.hidden = true; chapterIndex.open = false; extraControls.hidden = true;
      if (swipeHint) swipeHint.hidden = true;
      if (footnote) footnote.hidden = false; renderBookPage(0); updatePageState(); openButton.focus({ preventScroll: true });
    }, openDuration);
  });
  returnBeginningButton?.addEventListener('click', () => goToPage(0, 'previous'));
  surpriseButton?.addEventListener('click', showRandomMemory);

  book.addEventListener('pointerdown', (event) => {
    if (!isBookOpen || isBusy || event.target.closest('button:not(.memory-photo__open), input, a')) { touchStart = null; return; }
    touchStart = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
  });
  book.addEventListener('pointerup', (event) => {
    if (!touchStart || isBusy) return;
    const deltaX = event.clientX - touchStart.x; const deltaY = event.clientY - touchStart.y; touchStart = null;
    if (Math.abs(deltaX) < 58 || Math.abs(deltaX) < Math.abs(deltaY) * 1.35) return;
    event.preventDefault(); suppressSwipeClick = true;
    window.setTimeout(() => { suppressSwipeClick = false; }, 500);
    goToPage(currentPage + (deltaX < 0 ? 1 : -1), deltaX < 0 ? 'next' : 'previous');
  });
  book.addEventListener('pointercancel', () => { touchStart = null; });
  book.addEventListener('click', (event) => {
    if (!suppressSwipeClick) return;
    event.preventDefault(); event.stopPropagation(); suppressSwipeClick = false;
  }, true);
  book.addEventListener('click', (event) => {
    if (!isBookOpen || isBusy || event.target.closest('button, input, a')) return;
    const bounds = book.getBoundingClientRect(); const edge = Math.max(34, bounds.width * .06);
    if (event.clientX - bounds.left <= edge) goToPage(currentPage - 1, 'previous');
    else if (bounds.right - event.clientX <= edge) goToPage(currentPage + 1, 'next');
  });
  document.addEventListener('keydown', (event) => {
    if (!lightbox.hidden) {
      if (event.key === 'Escape') { event.preventDefault(); closeLightbox(); }
      else if (event.key === 'ArrowRight') { event.preventDefault(); lightboxIndex = (lightboxIndex + 1) % lightboxItems.length; updateLightbox(); }
      else if (event.key === 'ArrowLeft') { event.preventDefault(); lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length; updateLightbox(); }
      else if (event.key === 'Tab') {
        const focusTargets = [lightboxClose, lightboxPrevious, lightboxNext].filter((button) => !button.disabled);
        const first = focusTargets[0]; const last = focusTargets[focusTargets.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === lightboxDialog)) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && (document.activeElement === last || document.activeElement === lightboxDialog)) { event.preventDefault(); first.focus(); }
      }
      return;
    }
    if (!isBookOpen || event.altKey || event.ctrlKey || event.metaKey || event.target.closest('button, summary, a, input, textarea, select, [contenteditable="true"]')) return;
    if (event.key === 'ArrowRight') { event.preventDefault(); goToPage(currentPage + 1, 'next'); }
    else if (event.key === 'ArrowLeft') { event.preventDefault(); goToPage(currentPage - 1, 'previous'); }
  });
  lightboxClose.addEventListener('click', closeLightbox);
  lightboxImage.addEventListener('error', () => { lightboxImage.hidden = true; lightboxMissing.hidden = false; });
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
  lightboxPrevious.addEventListener('click', () => { lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length; updateLightbox(); });
  lightboxNext.addEventListener('click', () => { lightboxIndex = (lightboxIndex + 1) % lightboxItems.length; updateLightbox(); });
})();
