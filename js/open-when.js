(() => {
  const groups = [
    { id: 'love', title: 'When You Need Love', icon: '\u2665', letters: [
      { id: 'letter-01', title: 'When you miss me', icon: '\u2665', preview: 'For the moments when you wish we could be together.', message: "My babe, if I could, I would teleport right next to you and steal a hug. I know sometimes distance makes us wish we could simply be together, but please remember that you're always on my mind. Even when we're doing our own things, there's a part of me that is always thinking about you. I miss you too, mama. ❤️" },
      { id: 'letter-02', title: 'When you doubt how much I love you', icon: '\u2661', preview: 'For a day when you need to hear how much you matter.', message: "Becky, I need you to remember something. My love for you isn't only present when everything is perfect. I love you even when we misunderstand each other, even when we're having difficult days, and even when things don't go according to plan. I don't expect us to be perfect. I want us to keep learning how to love each other better. You matter to me, more than I can sometimes explain." },
    ] },
    { id: 'difficult', title: 'When Life Gets Difficult', icon: '\u273f', letters: [
      { id: 'letter-06', title: "When you're having a bad day", icon: '\u2727', preview: 'A gentle reminder to take a breath and be kind to yourself.', message: "Hey beautiful, take a breath for me. You don't have to figure everything out today. Some days are difficult, and that's okay. I hope you never feel like you have to pretend to be okay all the time. I believe in you, I believe in your dreams, and I hope you give yourself the same kindness you give other people. One difficult day doesn't define you. I'm always rooting for you, babe." },
      { id: 'letter-09', title: 'When you feel overwhelmed', icon: '\u223f', preview: 'You can take the next small step when you are ready.', message: "My love, you don't have to carry everything all at once. Put down what can wait, take a breath, and choose just one small next step. Asking for help doesn't make you less capable, and resting doesn't mean you've given up. I hope you can be patient with yourself today. I'm on your side, and I believe you can move through this bit by bit." },
    ] },
    { id: 'happy', title: "When You're Happy", icon: '\u2728', letters: [
      { id: 'letter-11', title: 'When you accomplish something amazing', icon: '\u2728', preview: 'Let yourself enjoy how far your effort has carried you.', message: "Look at you, beautiful! I hope you take a real moment to enjoy what you've accomplished. You worked toward something that mattered to you, and this moment deserves to be celebrated. I am so happy for you, and I hope you feel proud of yourself too. Keep shining, mama. Your hard work and your dreams deserve to be seen." },
      { id: 'letter-14', title: 'When you need a reason to smile', icon: '\u263c', preview: 'Here is one small reason, sent with love.', message: "Here is your reminder to give me one of those beautiful smiles when you can. 😊 You make the world around you feel a little brighter just by being yourself. I hope something small makes you laugh today, even if it's a silly thought or a random little moment. And if not, just know I'm thinking of you and sending a little happiness your way." },
    ] },
    { id: 'us', title: 'When You Think About Us', icon: '\u2661', letters: [
      { id: 'letter-16', title: "When we're not agreeing", icon: '\u2726', preview: 'A reminder that it is us against the problem.', message: "First of all, come here. 😂❤️ I know we won't always see things the same way, and that's part of being two different people. But I never want a disagreement to make you question whether you're loved. I want us to listen, understand each other, apologise when necessary, and never turn against each other. It's us against the problem, babe, not you against me. I still choose you." },
      { id: 'letter-17', title: 'When you wonder about our future', icon: '\u2606', preview: 'A hopeful note for the chapters we have not reached yet.', message: "I can't tell you exactly what every part of the future will look like, and I don't need us to have every answer today. I do know I would love to keep learning about you and discovering what life can become, one day at a time. Whatever comes, I hope we keep making space for honest conversations, care, and the little joys along the way." },
    ] },
    { id: 'you', title: 'When You Need a Reminder About You', icon: '\u2728', letters: [
      { id: 'letter-21', title: 'When you need to remember how special you are', icon: '\u273f', preview: 'A note to remind you that your dreams, happiness, and feelings matter.', message: "My beautiful girl, I hope you never forget how special you are. Your dreams matter. Your happiness matters. Your feelings matter. You deserve love, respect, peace, and every beautiful opportunity life has to offer. Never make yourself smaller to fit into a world that needs to see you shine. I'm proud of you, Becky, and I'll always be cheering you on." },
      { id: 'letter-22', title: 'When you want to feel appreciated', icon: '\u2661', preview: 'For a moment when you need to know that I see and value you.', message: "Thank you for being you, Becky. I appreciate the person you are, the way you keep growing, and all the little things that make you unmistakably yourself. You don't have to achieve something or make anyone's day to deserve care. I hope you feel valued for simply being the beautiful, thoughtful, ambitious person you are. I'm grateful to have you in my life, and I'm always cheering you on." }
    ] }
  ];
  const secretLetter = {
    id: 'secret-letter', title: "A Little Something You Weren't Expecting...", icon: '\u2728', category: 'secret', signature: '',
    message: "My beautiful Becky,\n\nIf you've made it all the way here, I hope you've enjoyed every little letter I've left for you.\n\nI know words will never completely explain everything I feel for you. But I hope these little messages have reminded you that you are loved, appreciated and genuinely special to me.\n\nI don't know every chapter that life has waiting for us. But I know I want to keep learning about you, understanding you, celebrating you and creating beautiful memories with you.\n\nWhenever you need a reminder, come back here. Not because a website can replace a hug or having me beside you, but because I wanted to leave you something you can return to whenever you need a little piece of my heart.\n\nI love you, mama. ❤️\n\nForever yours,\nEdgar."
  };
  const regularLetters = groups.flatMap((group) => group.letters.map((letter) => ({ ...letter, category: group.id })));
  const allLetters = [...regularLetters, secretLetter];
  const regularIds = new Set(regularLetters.map((letter) => letter.id));
  const categoryRoot = document.querySelector('#open-when-categories');
  const modal = document.querySelector('#open-when-modal');
  const paper = document.querySelector('#open-when-paper');
  const title = document.querySelector('#open-when-paper-title');
  const message = document.querySelector('#open-when-paper-message');
  const signature = document.querySelector('#open-when-paper-signature');
  const closeButton = document.querySelector('#open-when-close');
  const backButton = document.querySelector('#open-when-back');
  const favouriteButton = document.querySelector('#letter-favourite-toggle');
  const countText = document.querySelector('#letter-progress-count');
  const progress = document.querySelector('#letter-progress');
  const progressFill = document.querySelector('#letter-progress-fill');
  const milestone = document.querySelector('#letter-progress-milestone');
  const surpriseButton = document.querySelector('#letter-surprise-button');
  const favouritesGrid = document.querySelector('#letter-favourites-grid');
  const favouritesEmpty = document.querySelector('#letter-favourites-empty');
  const secretSection = document.querySelector('#secret-letter-section');
  const secretEnvelopeButton = document.querySelector('#secret-letter-envelope');
  const storageKeys = { discovered: 'our-little-forever:open-when:v1:discovered', favourites: 'our-little-forever:open-when:v1:favourites', secret: 'our-little-forever:open-when:v1:secret-unlocked' };
  const discovered = new Set();
  const favourites = new Set();
  let activeLetter = null;
  let activeEnvelope = null;
  let transitioning = false;
  let modalClosing = false;
  let surpriseBusy = false;
  let returnFocus = null;
  let revealObserver = null;

  const readIds = (key, allowed) => {
    try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value.filter((id) => typeof id === 'string' && allowed.has(id)) : []; }
    catch { return []; }
  };
  readIds(storageKeys.discovered, regularIds).forEach((id) => discovered.add(id));
  readIds(storageKeys.favourites, new Set(allLetters.map((letter) => letter.id))).forEach((id) => favourites.add(id));
  const save = () => {
    try {
      localStorage.setItem(storageKeys.discovered, JSON.stringify([...discovered]));
      localStorage.setItem(storageKeys.favourites, JSON.stringify([...favourites]));
      localStorage.setItem(storageKeys.secret, String(discovered.size === regularLetters.length));
    } catch { /* The page remains usable when storage is unavailable. */ }
  };
  const setObserved = (element) => {
    if (!element) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { element.classList.add('is-visible'); return; }
    if (!revealObserver) revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => { entry.target.classList.toggle('is-visible', entry.isIntersecting); }), { threshold: 0.08, rootMargin: '0px 0px -25px 0px' });
    revealObserver.observe(element);
  };
  const milestoneText = (count) => ({ 2: "You're finding little pieces of my heart.", 5: 'Halfway through, beautiful.', 8: 'Still so many things I want you to know.', 10: "You've opened every little letter, mama!" }[count] || 'Every little letter is waiting for the right moment.');
  const updateProgress = () => {
    const count = discovered.size;
    countText.textContent = `${count} of ${regularLetters.length} letters discovered`;
    progress.setAttribute('aria-valuenow', String(count));
    progressFill.style.width = `${(count / regularLetters.length) * 100}%`;
    milestone.textContent = milestoneText(count);
    categoryRoot.querySelectorAll('[data-letter-id]').forEach((button) => {
      const found = discovered.has(button.dataset.letterId);
      button.classList.toggle('is-discovered', found);
      button.setAttribute('aria-label', `${button.querySelector('.open-when-envelope__title')?.textContent || secretLetter.title}${found ? ', discovered' : ''}`);
    });
    const unlocked = count === regularLetters.length;
    secretSection.hidden = !unlocked;
    secretSection.classList.toggle('is-unlocked', unlocked);
    renderFavourites();
    save();
  };
  const renderFavourites = () => {
    favouritesGrid.querySelectorAll('.letter-favourite-card').forEach((card) => revealObserver?.unobserve(card));
    favouritesGrid.replaceChildren();
    const selected = allLetters.filter((letter) => favourites.has(letter.id));
    favouritesEmpty.hidden = selected.length > 0;
    selected.forEach((letter) => {
      const button = document.createElement('button');
      button.className = 'letter-favourite-card'; button.type = 'button'; button.dataset.favouriteLetterId = letter.id;
      const icon = document.createElement('span'); icon.className = 'letter-favourite-card__icon'; icon.setAttribute('aria-hidden', 'true'); icon.textContent = '\u2665';
      const text = document.createElement('span'); text.className = 'letter-favourite-card__title'; text.textContent = letter.title;
      const hint = document.createElement('span'); hint.className = 'letter-favourite-card__hint'; hint.textContent = 'Open this letter again';
      button.append(icon, text, hint); button.addEventListener('click', () => openLetter(letter, button)); favouritesGrid.append(button); setObserved(button);
    });
  };
  const buildCard = (letter, index) => {
    const button = document.createElement('button');
    button.type = 'button'; button.className = `open-when-envelope open-when-envelope--${index + 1}`; button.dataset.letterId = letter.id;
    button.setAttribute('aria-controls', 'open-when-modal'); button.setAttribute('aria-haspopup', 'dialog'); button.setAttribute('aria-expanded', 'false');
    const shape = document.createElement('span'); shape.className = 'open-when-envelope__shape'; shape.setAttribute('aria-hidden', 'true');
    const letterPeek = document.createElement('span'); letterPeek.className = 'open-when-envelope__letter'; letterPeek.textContent = 'For you, always';
    const flap = document.createElement('span'); flap.className = 'open-when-envelope__flap';
    const seal = document.createElement('span'); seal.className = 'open-when-envelope__seal'; seal.textContent = letter.icon;
    const check = document.createElement('span'); check.className = 'open-when-envelope__check'; check.setAttribute('aria-hidden', 'true'); check.textContent = '\u2713';
    const number = document.createElement('span'); number.className = 'open-when-envelope__number'; number.textContent = String(index + 1).padStart(2, '0');
    const heading = document.createElement('span'); heading.className = 'open-when-envelope__title'; heading.textContent = letter.title;
    const preview = document.createElement('span'); preview.className = 'open-when-envelope__preview'; preview.textContent = letter.preview;
    shape.append(letterPeek, flap, seal); button.append(number, shape, check, heading, preview);
    button.addEventListener('click', () => openLetter(letter, button));
    return button;
  };
  const renderCategories = () => {
    groups.forEach((group) => {
      const section = document.createElement('section'); section.className = 'open-when-category'; section.id = `letter-category-${group.id}`; section.setAttribute('aria-labelledby', `letter-category-title-${group.id}`);
      const heading = document.createElement('header'); heading.className = 'open-when-category__heading';
      const icon = document.createElement('span'); icon.className = 'open-when-category__icon'; icon.setAttribute('aria-hidden', 'true'); icon.textContent = group.icon;
      const title = document.createElement('h3'); title.id = `letter-category-title-${group.id}`; title.textContent = group.title;
      const count = document.createElement('span'); count.className = 'open-when-category__count'; count.textContent = `${group.letters.length} little letters`;
      heading.append(icon, title, count);
      const grid = document.createElement('div'); grid.className = 'open-when-collection'; grid.setAttribute('aria-label', `${group.title} letters`);
      group.letters.forEach((letter) => { const card = buildCard(letter, Number(letter.id.slice(-2)) - 1); grid.append(card); setObserved(card); });
      section.append(heading, grid); categoryRoot.append(section); setObserved(section);
    });
  };
  const updateFavouriteButton = () => {
    const isFavourite = favourites.has(activeLetter.id);
    favouriteButton.setAttribute('aria-pressed', String(isFavourite));
    favouriteButton.querySelector('[aria-hidden="true"]').textContent = isFavourite ? '\u2665' : '\u2661';
    favouriteButton.querySelector('span:last-child').textContent = isFavourite ? 'Saved close to my heart' : 'Keep this letter close';
  };
  const showModal = () => {
    modal.hidden = false; modal.classList.remove('is-closing');
    document.body.classList.add('open-when-modal-open');
    requestAnimationFrame(() => { modal.classList.add('is-open'); paper.focus({ preventScroll: true }); });
  };
  const openLetter = (letter, trigger) => {
    if (transitioning || !modal.hidden || !letter) return;
    transitioning = true; modalClosing = false; returnFocus = trigger; activeEnvelope = trigger; activeLetter = letter;
    if (trigger?.classList.contains('open-when-envelope')) {
      trigger.classList.add('is-opening','is-highlighted'); trigger.setAttribute('aria-expanded', 'true');
      window.setTimeout(() => { showModal(); transitioning = false; }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 20 : 620);
    } else { showModal(); transitioning = false; }
    title.textContent = letter.title; message.textContent = letter.message;
    signature.innerHTML = letter.signature === '' ? '' : `Forever yours, <span>Edgar</span> <i aria-hidden="true">\u2665</i>`;
    favouriteButton.hidden = false; updateFavouriteButton();
  };
  const closeModal = () => {
    if (modal.hidden || modalClosing) return;
    modalClosing = true; modal.classList.add('is-closing'); modal.classList.remove('is-open');
    const finish = () => {
      if (activeLetter && regularIds.has(activeLetter.id)) discovered.add(activeLetter.id);
      modal.hidden = true; modal.classList.remove('is-closing'); document.body.classList.remove('open-when-modal-open');
      if (activeEnvelope) { activeEnvelope.classList.remove('is-opening'); activeEnvelope.setAttribute('aria-expanded', 'false'); }
      updateProgress();
      const focusTarget = returnFocus?.isConnected ? returnFocus : activeLetter ? favouritesGrid.querySelector(`[data-favourite-letter-id="${activeLetter.id}"]`) || categoryRoot.querySelector(`[data-letter-id="${activeLetter.id}"]`) || (activeLetter.id === secretLetter.id ? secretEnvelopeButton : null) : null;
      if (focusTarget?.isConnected) { focusTarget.focus({ preventScroll: true }); focusTarget.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' }); }
      activeLetter = activeEnvelope = returnFocus = null; modalClosing = false; transitioning = false;
    };
    window.setTimeout(finish, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 20 : 280);
  };
  const focusable = () => [...paper.querySelectorAll('button:not([hidden]):not(:disabled)')];
  const chooseSurprise = () => {
    if (surpriseBusy || !modal.hidden) return;
    surpriseBusy = true;
    const remaining = regularLetters.filter((letter) => !discovered.has(letter.id));
    const pool = remaining.length ? remaining : regularLetters;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    const button = categoryRoot.querySelector(`[data-letter-id="${pick.id}"]`);
    if (!button) { surpriseBusy = false; return; }
    button.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    button.classList.add('is-surprise-highlight');
    window.setTimeout(() => {
      button.classList.remove('is-surprise-highlight'); button.click();
      window.setTimeout(() => { surpriseBusy = false; }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 20 : 700);
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 10 : 480);
  };

  renderCategories(); updateProgress();
  surpriseButton.addEventListener('click', chooseSurprise);
  favouriteButton.addEventListener('click', () => {
    if (!activeLetter) return;
    if (favourites.has(activeLetter.id)) favourites.delete(activeLetter.id); else favourites.add(activeLetter.id);
    updateFavouriteButton(); renderFavourites(); save();
  });
  closeButton.addEventListener('click', closeModal); backButton.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
  secretEnvelopeButton.addEventListener('click', () => { if (discovered.size === regularLetters.length) openLetter(secretLetter, secretEnvelopeButton); });
  document.addEventListener('keydown', (event) => {
    if (modal.hidden) return;
    if (event.key === 'Escape') { event.preventDefault(); closeModal(); return; }
    if (event.key !== 'Tab') return;
    const items = focusable(); if (!items.length) { event.preventDefault(); paper.focus(); return; }
    const first = items[0]; const last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === paper)) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || document.activeElement === paper)) { event.preventDefault(); first.focus(); }
  });
  window.addEventListener('pagehide', () => { document.body.classList.remove('open-when-modal-open'); });
})();

