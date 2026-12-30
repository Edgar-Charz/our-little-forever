(() => {
  const originalDreams = [
    { id: 'dream-01', title: 'Travel somewhere beautiful together', description: 'A new place to explore, and a little memory to bring home.', icon: '\u2736', category: 'Adventure' },
    { id: 'dream-02', title: 'Watch a sunset together', description: 'Find a beautiful view and take a moment to enjoy the evening.', icon: '\u263e', category: 'Little Moments' },
    { id: 'dream-03', title: 'Take a spontaneous road trip', description: 'Choose a direction and enjoy the road together.', icon: '\u2726', category: 'Adventure' },
    { id: 'dream-04', title: 'Cook something special together', description: 'Pick something new to make and enjoy the time spent creating it.', icon: '\u2668', category: 'Little Moments' },
    { id: 'dream-05', title: 'Spend a peaceful weekend away', description: 'Make room for a slower weekend somewhere calm.', icon: '\u263c', category: 'Adventure' },
    { id: 'dream-06', title: "Take beautiful pictures in places we've never visited", description: 'Keep a few photographs from somewhere new to us.', icon: '\u2727', category: 'Memories' },
    { id: 'dream-07', title: 'Explore a new city together', description: 'Walk around, discover new corners, and make a day of it.', icon: '\u25c8', category: 'Adventure' },
    { id: 'dream-08', title: "Celebrate each other's achievements", description: 'Make time to appreciate the good things we each work towards.', icon: '\u273f', category: 'Growing Together' },
    { id: 'dream-09', title: 'Have a little adventure without planning everything', description: 'Leave a little room for the unexpected and see where the day takes us.', icon: '\u2728', category: 'Adventure' },
    { id: 'dream-10', title: 'Try something completely new together', description: 'Choose an experience neither of us has tried before.', icon: '\u2726', category: 'Growing Together' },
    { id: 'dream-11', title: 'Create a special tradition of our own', description: 'Find a small thing that feels like ours and keep making space for it.', icon: '\u2661', category: 'Little Moments' },
    { id: 'dream-12', title: "Look back at our memories and appreciate how far we've come", description: 'Take a little time to remember the steps that brought us here.', icon: '\u2727', category: 'Memories' }
  ];

  const adventures = [
    { id: 'beach', title: 'A Beach Getaway', description: 'A chance to slow down beside the water and enjoy a change of scenery.', note: 'I hope we find a quiet day that feels like ours.', visual: 'beach', icon: '\u223f' },
    { id: 'peaceful-weekend', title: 'A Weekend Somewhere Peaceful', description: 'A little time away from the rush, with space to rest and be together.', note: 'Somewhere calm sounds lovely with you.', visual: 'weekend', icon: '\u263e' },
    { id: 'new-city', title: 'Exploring a New City', description: 'New streets, new corners to find, and a day full of possibilities.', note: 'I wonder which place will be first.', visual: 'city', icon: '\u25c8' },
    { id: 'sunset', title: 'Watching the Sunset Somewhere Beautiful', description: 'Finding a view and letting the evening take its time.', note: 'A simple moment I would love to share.', visual: 'sunset', icon: '\u2600' },
    { id: 'road-trip', title: 'A Little Road Trip', description: 'Taking a route we have not tried and seeing what the day brings.', note: 'The journey can be part of the memory.', visual: 'road', icon: '\u27a4' },
    { id: 'somewhere-new', title: 'Discovering Somewhere New Together', description: 'Making room for a place or experience neither of us knows yet.', note: 'One more little someday for our list.', visual: 'discover', icon: '\u2726' }
  ];

  const futureThoughts = [
    { id: 'future-01', message: "One day, we'll look back at how far we've come." },
    { id: 'future-02', message: "One day, we'll visit places we've only talked about." },
    { id: 'future-03', message: "One day, we'll laugh about the little challenges we overcame." },
    { id: 'future-04', message: "One day, we'll have so many stories to tell." },
    { id: 'future-05', message: "One day, we'll realise how many dreams we've made real." },
    { id: 'future-06', message: "One day, we'll look back and appreciate all the little moments that brought us here." }
  ];

  const bucketGrid = document.querySelector('#bucket-dream-grid');
  const completedGrid = document.querySelector('#completed-dream-grid');
  const bucketCount = document.querySelector('#bucket-list-count');
  const adventureGrid = document.querySelector('#adventure-grid');
  const futureThoughtGrid = document.querySelector('#one-day-grid');
  const promiseButtons = [...document.querySelectorAll('.promise-seal')];
  const promiseCount = document.querySelector('#promise-progress-count');
  const promiseProgress = document.querySelector('#promise-progressbar');
  const promiseFill = document.querySelector('#promise-progress-fill');
  const promiseModal = document.querySelector('#promise-modal');
  const promiseDialog = promiseModal?.querySelector('[role="dialog"]');
  const promiseModalClose = document.querySelector('#promise-modal-close');
  const promiseModalNumber = document.querySelector('#promise-modal-number');
  const promiseModalMessage = document.querySelector('#promise-modal-message');
  const futureLetterButton = document.querySelector('#future-envelope');
  const futureLetterPaper = document.querySelector('#future-letter-paper');
  const futureLetterClose = document.querySelector('#future-letter-close');
  const addDreamButton = document.querySelector('#add-dream-open');
  const dreamModal = document.querySelector('#dream-modal');
  const dreamDialog = dreamModal?.querySelector('[role="dialog"]');
  const dreamModalClose = document.querySelector('#dream-modal-close');
  const dreamForm = document.querySelector('#dream-form');
  const dreamTitleInput = document.querySelector('#dream-title-input');
  const dreamDescriptionInput = document.querySelector('#dream-description-input');
  const dreamCategoryInput = document.querySelector('#dream-category-input');
  const dreamFormError = document.querySelector('#dream-form-error');
  const dreamFormCancel = document.querySelector('#dream-form-cancel');
  const dreamCounter = document.querySelector('#future-count-dreams');
  const completedCounter = document.querySelector('#future-count-completed');
  const promisesCounter = document.querySelector('#future-count-promises');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activePromiseButton = null;
  let promiseFocusReturnTarget = null;
  let promiseDialogClosing = false;

  const storageKeys = {
    completed: 'our-little-forever:tomorrow:v2:completed-dreams',
    custom: 'our-little-forever:tomorrow:v2:custom-dreams',
    promises: 'our-little-forever:tomorrow:v2:opened-promises',
    futureThoughts: 'our-little-forever:tomorrow:v2:discovered-future-thoughts'
  };

  function readJSON(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch {
      return fallback;
    }
  }

  function storeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  const validDreamIds = new Set(originalDreams.map((dream) => dream.id));
  const storedCompletedDreams = readJSON(storageKeys.completed, []);
  const completedIds = new Set((Array.isArray(storedCompletedDreams) ? storedCompletedDreams : []).filter((id) => validDreamIds.has(id)));
  const customDreams = (() => {
    const saved = readJSON(storageKeys.custom, []);
    if (!Array.isArray(saved)) return [];
    const seen = new Set(validDreamIds);
    return saved.filter((dream) => {
      if (!dream || typeof dream.id !== 'string' || !dream.id.startsWith('custom-') || seen.has(dream.id)) return false;
      if (typeof dream.title !== 'string' || !dream.title.trim()) return false;
      seen.add(dream.id);
      return true;
    }).map((dream) => ({ id: dream.id, title: dream.title.trim().slice(0, 90), description: typeof dream.description === 'string' ? dream.description.slice(0, 240) : '', category: typeof dream.category === 'string' ? dream.category.slice(0, 40) : '', completed: completedIds.has(dream.id) || dream.completed === true, custom: true, icon: '\u2727' }));
  })();
  customDreams.forEach((dream) => {
    if (dream.completed) completedIds.add(dream.id);
  });
  const openedPromises = new Set((Array.isArray(readJSON(storageKeys.promises, [])) ? readJSON(storageKeys.promises, []) : []).filter((id) => promiseButtons.some((button) => button.dataset.promiseId === id)));
  const discoveredThoughts = new Set((Array.isArray(readJSON(storageKeys.futureThoughts, [])) ? readJSON(storageKeys.futureThoughts, []) : []).filter((id) => futureThoughts.some((thought) => thought.id === id)));
  const dreamById = new Map([...originalDreams, ...customDreams].map((dream) => [dream.id, dream]));

  function formatId(number) {
    return `dream-${String(number).padStart(2, '0')}`;
  }

  function createDreamCard(dream) {
    const card = document.createElement('article');
    card.className = `bucket-dream-card tomorrow-reveal${dream.custom ? ' bucket-dream-card--custom' : ''}`;
    card.dataset.dreamId = dream.id;
    const icon = document.createElement('span');
    icon.className = 'bucket-dream-card__icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = dream.icon || '\u2727';
    const category = document.createElement('span');
    category.className = 'bucket-dream-card__category';
    category.textContent = dream.category || 'A little someday';
    const title = document.createElement('h4');
    title.textContent = dream.title;
    const description = document.createElement('p');
    description.textContent = dream.description || 'A little dream waiting for its moment.';
    const actions = document.createElement('div');
    actions.className = 'bucket-dream-card__actions';
    const complete = document.createElement('button');
    complete.className = 'bucket-dream-card__complete';
    complete.type = 'button';
    complete.dataset.completeDream = dream.id;
    const check = document.createElement('span');
    check.className = 'bucket-dream-card__check';
    check.setAttribute('aria-hidden', 'true');
    check.textContent = '\u2713';
    const heart = document.createElement('span');
    heart.className = 'bucket-dream-card__heart';
    heart.setAttribute('aria-hidden', 'true');
    heart.textContent = '\u2665';
    complete.append(document.createTextNode('Mark as Accomplished '), heart, check);
    if (dream.custom) {
      const remove = document.createElement('button');
      remove.className = 'bucket-dream-card__delete';
      remove.type = 'button';
      remove.dataset.deleteDream = dream.id;
      remove.textContent = 'Remove dream';
      remove.setAttribute('aria-label', `Remove custom dream: ${dream.title}`);
      remove.addEventListener('click', () => deleteCustomDream(dream.id));
      actions.append(complete, remove);
    } else actions.append(complete);
    card.append(icon, category, title, description, actions);
    updateDreamCard(card, dream);
    complete.addEventListener('click', () => completeDream(dream.id));
    return card;
  }

  function updateDreamCard(card, dream) {
    const complete = card.querySelector('.bucket-dream-card__complete');
    const isDone = completedIds.has(dream.id) || dream.completed === true;
    card.classList.toggle('is-completed', isDone);
    complete.disabled = isDone;
    complete.setAttribute('aria-label', isDone ? `${dream.title}, accomplished` : `Mark as accomplished: ${dream.title}`);
    complete.firstChild.textContent = isDone ? 'Accomplished ' : 'Mark as Accomplished ';
    complete.querySelector('.bucket-dream-card__heart').hidden = isDone;
  }

  function renderBucketList() {
    bucketGrid.replaceChildren();
    [...originalDreams, ...customDreams].forEach((dream, index) => {
      const card = createDreamCard(dream);
      card.style.setProperty('--card-delay', `${Math.min(index % 6, 5) * 75}ms`);
      bucketGrid.append(card);
      observeReveal(card);
    });
    bucketCount.innerHTML = `${completedIds.size} of ${originalDreams.length + customDreams.length} dreams accomplished <span aria-hidden="true">&#9829;</span>`;
  }

  function renderCompletedDreams() {
    completedGrid.replaceChildren();
    const completed = [...originalDreams, ...customDreams].filter((dream) => completedIds.has(dream.id) || dream.completed === true);
    if (!completed.length) {
      const empty = document.createElement('p');
      empty.className = 'completed-dream-empty';
      empty.textContent = 'Our first accomplished dreams will be kept here, close to the heart.';
      completedGrid.append(empty);
      return;
    }
    completed.forEach((dream, index) => {
      const memory = document.createElement('article');
      memory.className = 'completed-dream tomorrow-reveal';
      memory.style.setProperty('--card-delay', `${Math.min(index, 5) * 60}ms`);
      const icon = document.createElement('span');
      icon.className = 'completed-dream__icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = '\u2713';
      const title = document.createElement('h5');
      title.textContent = dream.title;
      memory.append(icon, title);
      if (dream.description) {
        const description = document.createElement('p');
        description.textContent = dream.description;
        memory.append(description);
      }
      completedGrid.append(memory);
      observeReveal(memory);
    });
  }

  function renderAdventures() {
    adventures.forEach((adventure, index) => {
      const card = document.createElement('article');
      card.className = `adventure-card adventure-card--${adventure.visual} tomorrow-reveal`;
      card.style.setProperty('--card-delay', `${index * 70}ms`);
      const visual = document.createElement('div');
      visual.className = `adventure-card__visual adventure-visual--${adventure.visual}`;
      visual.setAttribute('aria-hidden', 'true');
      const symbol = document.createElement('span');
      symbol.textContent = adventure.icon;
      visual.append(symbol);
      const title = document.createElement('h4');
      title.textContent = adventure.title;
      const description = document.createElement('p');
      description.textContent = adventure.description;
      const note = document.createElement('p');
      note.className = 'adventure-card__note';
      note.textContent = adventure.note;
      card.append(visual, title, description, note);
      adventureGrid.append(card);
      observeReveal(card);
    });
  }

  function renderFutureThoughts() {
    futureThoughts.forEach((thought, index) => {
      const button = document.createElement('button');
      const isDiscovered = discoveredThoughts.has(thought.id);
      button.className = `one-day-card tomorrow-reveal${isDiscovered ? ' is-revealed' : ''}`;
      button.type = 'button';
      button.dataset.thoughtId = thought.id;
      button.setAttribute('aria-expanded', String(isDiscovered));
      button.setAttribute('aria-label', isDiscovered ? thought.message : `Reveal a future thought ${index + 1}`);
      const front = document.createElement('span');
      front.className = 'one-day-card__front';
      front.textContent = "One day, we'll...";
      front.setAttribute('aria-hidden', String(isDiscovered));
      const back = document.createElement('span');
      back.className = 'one-day-card__back';
      back.textContent = thought.message;
      back.setAttribute('aria-hidden', String(!isDiscovered));
      const prompt = document.createElement('span');
      prompt.className = 'one-day-card__prompt';
      prompt.textContent = isDiscovered ? '\u2713 Discovered' : 'Open this little thought';
      button.append(front, back, prompt);
      button.addEventListener('click', () => {
        if (discoveredThoughts.has(thought.id)) return;
        discoveredThoughts.add(thought.id);
        storeJSON(storageKeys.futureThoughts, [...discoveredThoughts]);
        button.classList.add('is-revealed');
        button.setAttribute('aria-expanded', 'true');
        button.setAttribute('aria-label', thought.message);
        front.setAttribute('aria-hidden', 'true');
        back.setAttribute('aria-hidden', 'false');
        prompt.textContent = '\u2713 Discovered';
      });
      futureThoughtGrid.append(button);
      observeReveal(button);
    });
  }

  function updatePromiseProgress() {
    const count = openedPromises.size;
    const total = promiseButtons.length;
    promiseCount.textContent = `Promises discovered: ${count} of ${total}`;
    promiseProgress.setAttribute('aria-valuemax', String(total));
    promiseProgress.setAttribute('aria-valuenow', String(count));
    promiseFill.style.width = `${total ? (count / total) * 100 : 0}%`;
    animateCounter(promisesCounter, count);
  }

  function openPromiseModal(button) {
    if (activePromiseButton || promiseDialogClosing) return;
    const id = button.dataset.promiseId;
    const number = id.slice(-2);
    const promiseText = button.closest('.promise-note').querySelector('.promise-note__body p').textContent.trim();
    activePromiseButton = button;
    promiseFocusReturnTarget = button;
    promiseModalNumber.textContent = `Promise ${number}`;
    promiseModalMessage.textContent = promiseText;
    button.setAttribute('aria-expanded', 'true');
    button.classList.add('is-opened');
    button.setAttribute('aria-label', `Close promise ${number}`);
    if (!openedPromises.has(id)) {
      openedPromises.add(id);
      storeJSON(storageKeys.promises, [...openedPromises]);
      updatePromiseProgress();
    }
    promiseModal.hidden = false;
    document.body.classList.add('promise-dialog-open');
    requestAnimationFrame(() => {
      promiseModal.classList.add('is-open');
      promiseModalClose.focus({ preventScroll: true });
    });
  }

  function closePromiseModal() {
    if (!activePromiseButton || promiseDialogClosing) return;
    promiseDialogClosing = true;
    promiseModal.classList.remove('is-open');
    window.setTimeout(() => {
      promiseModal.hidden = true;
      document.body.classList.remove('promise-dialog-open');
      const button = activePromiseButton;
      const number = button.dataset.promiseId.slice(-2);
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-label', `Open promise ${number}${openedPromises.has(button.dataset.promiseId) ? ', discovered' : ''}`);
      activePromiseButton = null;
      promiseDialogClosing = false;
      promiseFocusReturnTarget?.focus({ preventScroll: true });
      promiseFocusReturnTarget = null;
    }, reduceMotion ? 0 : 250);
  }

  function trapPromiseModalFocus(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closePromiseModal();
      return;
    }
    if (event.key !== 'Tab') return;
    event.preventDefault();
    promiseModalClose.focus();
  }

  function animateCounter(element, target) {
    if (!element) return;
    const current = Number(element.dataset.value ?? element.textContent) || 0;
    element.dataset.value = String(target);
    if (reduceMotion || current === target) {
      element.textContent = String(target);
      return;
    }
    const start = performance.now();
    const duration = 380;
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      element.textContent = String(Math.round(current + (target - current) * eased));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function updateSummary() {
    const total = originalDreams.length + customDreams.length;
    const done = completedIds.size;
    animateCounter(dreamCounter, total);
    animateCounter(completedCounter, done);
    animateCounter(promisesCounter, openedPromises.size);
    bucketCount.innerHTML = `${done} of ${total} dreams accomplished <span aria-hidden="true">&#9829;</span>`;
  }

  function completeDream(id) {
    const dream = dreamById.get(id);
    if (!dream || completedIds.has(id)) return;
    completedIds.add(id);
    dream.completed = true;
    if (dream.custom) storeJSON(storageKeys.custom, customDreams);
    storeJSON(storageKeys.completed, [...completedIds]);
    const card = bucketGrid.querySelector(`[data-dream-id="${id}"]`);
    if (card) {
      updateDreamCard(card, dream);
      card.classList.add('just-completed');
      window.setTimeout(() => card.classList.remove('just-completed'), 950);
    }
    renderCompletedDreams();
    updateSummary();
  }

  function createCustomDream(formData) {
    let id;
    do {
      id = `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    } while (dreamById.has(id));
    const dream = { id, title: formData.title, description: formData.description, category: formData.category, completed: false, custom: true, icon: '\u2737' };
    customDreams.push(dream);
    dreamById.set(id, dream);
    storeJSON(storageKeys.custom, customDreams);
    renderBucketList();
    updateSummary();
  }

  function deleteCustomDream(id) {
    const dream = dreamById.get(id);
    if (!dream?.custom) return;
    if (!window.confirm(`Remove “${dream.title}” from Our Little Bucket List?`)) return;
    const index = customDreams.findIndex((item) => item.id === id);
    if (index >= 0) customDreams.splice(index, 1);
    dreamById.delete(id);
    completedIds.delete(id);
    storeJSON(storageKeys.custom, customDreams);
    storeJSON(storageKeys.completed, [...completedIds]);
    renderBucketList();
    renderCompletedDreams();
    updateSummary();
  }

  let dreamDialogClosing = false;
  function openDreamDialog() {
    if (!dreamModal || !dreamModal.hidden) return;
    dreamDialogClosing = false;
    focusReturnTarget = document.activeElement;
    dreamModal.hidden = false;
    document.body.classList.add('tomorrow-dialog-open');
    requestAnimationFrame(() => {
      dreamModal.classList.add('is-open');
      dreamTitleInput.focus();
    });
  }

  function closeDreamDialog() {
    if (dreamModal.hidden || dreamDialogClosing) return;
    dreamDialogClosing = true;
    dreamModal.classList.remove('is-open');
    window.setTimeout(() => {
      dreamModal.hidden = true;
      document.body.classList.remove('tomorrow-dialog-open');
      dreamFormError.textContent = '';
      dreamDialogClosing = false;
      focusReturnTarget?.focus({ preventScroll: true });
    }, reduceMotion ? 0 : 250);
  }

  function trapDreamDialogFocus(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeDreamDialog();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = [...dreamDialog.querySelectorAll('button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled])')];
    if (!focusable.length) return;
    if (event.shiftKey && document.activeElement === focusable[0]) {
      event.preventDefault();
      focusable.at(-1).focus();
    } else if (!event.shiftKey && document.activeElement === focusable.at(-1)) {
      event.preventDefault();
      focusable[0].focus();
    }
  }

  let revealObserver = null;
  if ('IntersectionObserver' in window && !reduceMotion) {
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
  }
  function observeReveal(element) {
    if (!revealObserver) element.classList.add('is-visible');
    else revealObserver.observe(element);
  }

  function addAmbientParticles() {
    const atmosphere = document.querySelector('#tomorrow-atmosphere');
    if (!atmosphere || reduceMotion) return;
    for (let index = 0; index < 22; index += 1) {
      const particle = document.createElement('span');
      particle.className = index % 7 === 0 ? 'tomorrow-particle tomorrow-particle--heart' : 'tomorrow-particle';
      particle.setAttribute('aria-hidden', 'true');
      if (particle.classList.contains('tomorrow-particle--heart')) particle.textContent = '\u2661';
      particle.style.left = `${(index * 37) % 100}%`;
      particle.style.top = `${(index * 53) % 100}%`;
      particle.style.setProperty('--particle-delay', `${(index % 9) * -1.4}s`);
      particle.style.setProperty('--particle-duration', `${13 + (index % 8) * 1.6}s`);
      atmosphere.append(particle);
    }
  }

  promiseButtons.forEach((button) => {
    const id = button.dataset.promiseId;
    const isOpen = openedPromises.has(id);
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', `Open promise ${id.slice(-2)}${isOpen ? ', discovered' : ''}`);
    button.classList.toggle('is-opened', isOpen);
    button.addEventListener('click', () => openPromiseModal(button));
  });
  updatePromiseProgress();
  promiseModalClose.addEventListener('click', closePromiseModal);
  promiseModal.addEventListener('click', (event) => {
    if (event.target === promiseModal) closePromiseModal();
  });
  promiseDialog.addEventListener('keydown', trapPromiseModalFocus);

  let futureLetterClosing = false;
  futureLetterButton.addEventListener('click', () => {
    if (futureLetterClosing || !futureLetterPaper.hidden) return;
    futureLetterButton.setAttribute('aria-expanded', 'true');
    futureLetterButton.classList.add('is-open');
    futureLetterPaper.hidden = false;
    futureLetterPaper.classList.remove('is-closing');
    requestAnimationFrame(() => {
      futureLetterPaper.classList.add('is-open');
      futureLetterPaper.focus({ preventScroll: true });
      futureLetterPaper.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    });
  });
  futureLetterClose.addEventListener('click', () => {
    if (futureLetterPaper.hidden || futureLetterClosing) return;
    futureLetterClosing = true;
    futureLetterClose.disabled = true;
    futureLetterPaper.classList.remove('is-open');
    futureLetterPaper.classList.add('is-closing');
    window.setTimeout(() => {
      futureLetterPaper.hidden = true;
      futureLetterPaper.classList.remove('is-closing');
      futureLetterButton.setAttribute('aria-expanded', 'false');
      futureLetterButton.classList.remove('is-open');
      futureLetterClose.disabled = false;
      futureLetterClosing = false;
      futureLetterButton.focus({ preventScroll: true });
    }, reduceMotion ? 0 : 360);
  });

  addDreamButton.addEventListener('click', openDreamDialog);
  dreamModalClose.addEventListener('click', closeDreamDialog);
  dreamFormCancel.addEventListener('click', closeDreamDialog);
  dreamDialog.addEventListener('keydown', trapDreamDialogFocus);
  dreamModal.addEventListener('click', (event) => {
    if (event.target === dreamModal) closeDreamDialog();
  });
  dreamForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = dreamTitleInput.value.trim();
    if (!title) {
      dreamFormError.textContent = 'Add a little title for your dream first.';
      dreamTitleInput.focus();
      return;
    }
    createCustomDream({ title: title.slice(0, 90), description: dreamDescriptionInput.value.trim().slice(0, 240), category: dreamCategoryInput.value });
    dreamForm.reset();
    closeDreamDialog();
  });

  renderBucketList();
  renderCompletedDreams();
  renderAdventures();
  renderFutureThoughts();
  addAmbientParticles();
  updateSummary();
})();
