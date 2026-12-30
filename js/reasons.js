(() => {
  const reasons = [
    { id: 'reason-01', number: 1, category: 'little-things', message: "Because you are you. I wouldn't want a different version of you.", icon: 'heart', favourite: false },
    { id: 'reason-02', number: 2, category: 'little-things', message: 'Because I love that we are still learning about each other.', icon: 'envelope', favourite: false },
    { id: 'reason-03', number: 3, category: 'little-things', message: 'Because even the smallest conversations with you can become my favourite part of the day.', icon: 'star', favourite: false },
    { id: 'reason-04', number: 4, category: 'little-things', message: 'Because I want to know about the little things that make you smile.', icon: 'rose', favourite: false },
    { id: 'reason-05', number: 5, category: 'little-things', message: 'Because, Becky, there is something about you that words will never completely explain.', icon: 'moon', favourite: false },
    { id: 'reason-06', number: 6, category: 'little-things', message: 'Because I never want you to feel like you have to hide your feelings from me.', icon: 'butterfly', favourite: false },
    { id: 'reason-07', number: 7, category: 'little-things', message: 'Because I want to be someone you can talk to without pretending everything is okay.', icon: 'jewel', favourite: false },
    { id: 'reason-08', number: 8, category: 'little-things', message: 'Because your presence can make an ordinary moment feel special.', icon: 'ribbon', favourite: false },
    { id: 'reason-09', number: 9, category: 'little-things', message: 'Because I want to keep discovering the things that make you uniquely you.', icon: 'heart', favourite: false },
    { id: 'reason-10', number: 10, category: 'little-things', message: 'Because I want to know your thoughts, even the random ones.', icon: 'envelope', favourite: false },

    { id: 'reason-11', number: 11, category: 'feelings', message: 'Because somehow, even an ordinary day feels special when I get to share it with you.', icon: 'star', favourite: false },
    { id: 'reason-12', number: 12, category: 'feelings', message: 'Because you make me want to become a better version of myself.', icon: 'rose', favourite: false },
    { id: 'reason-13', number: 13, category: 'feelings', message: 'Because I want to understand you, even on the days when explaining everything feels difficult.', icon: 'moon', favourite: false },
    { id: 'reason-14', number: 14, category: 'feelings', message: 'Because I want to celebrate your little victories as much as your biggest achievements.', icon: 'butterfly', favourite: false },
    { id: 'reason-15', number: 15, category: 'feelings', message: 'Because your happiness is something I genuinely care about.', icon: 'jewel', favourite: false },
    { id: 'reason-16', number: 16, category: 'feelings', message: 'Because I want to make you feel appreciated, not just loved.', icon: 'ribbon', favourite: false },
    { id: 'reason-17', number: 17, category: 'feelings', message: 'Because I want to keep finding new ways to make you smile.', icon: 'heart', favourite: false },
    { id: 'reason-18', number: 18, category: 'feelings', message: 'Because I want to keep choosing understanding over assumptions.', icon: 'envelope', favourite: false },
    { id: 'reason-19', number: 19, category: 'feelings', message: "Because I don't need every moment to be extraordinary to enjoy being with you.", icon: 'star', favourite: false },
    { id: 'reason-20', number: 20, category: 'feelings', message: 'Because I want to keep making space for laughter, patience and forgiveness.', icon: 'rose', favourite: false },

    { id: 'reason-21', number: 21, category: 'admire', message: 'Because I love the person you are and the person you are becoming.', icon: 'moon', favourite: false },
    { id: 'reason-22', number: 22, category: 'admire', message: 'Because your dreams matter to me, and I genuinely want to see you win.', icon: 'butterfly', favourite: false },
    { id: 'reason-23', number: 23, category: 'admire', message: 'Because I love seeing you chase the things you dream about.', icon: 'jewel', favourite: false },
    { id: 'reason-24', number: 24, category: 'admire', message: 'Because your dreams deserve someone who genuinely believes in them.', icon: 'ribbon', favourite: false },
    { id: 'reason-25', number: 25, category: 'admire', message: 'Because I want to celebrate the person you are becoming.', icon: 'heart', favourite: false },
    { id: 'reason-26', number: 26, category: 'admire', message: 'Because I care about the little victories you sometimes forget to celebrate.', icon: 'envelope', favourite: false },
    { id: 'reason-27', number: 27, category: 'admire', message: "Because I want to be part of the beautiful things you're working towards.", icon: 'star', favourite: false },
    { id: 'reason-28', number: 28, category: 'admire', message: 'Because I want to be proud of your achievements alongside you.', icon: 'rose', favourite: false },
    { id: 'reason-29', number: 29, category: 'admire', message: 'Because I believe we can learn something from even our difficult days.', icon: 'moon', favourite: false },
    { id: 'reason-30', number: 30, category: 'admire', message: 'Because I want our relationship to be a place where we can both grow.', icon: 'butterfly', favourite: false },

    { id: 'reason-31', number: 31, category: 'forever', message: "Because I don't just want the beautiful moments. I want to be there through the difficult ones too.", icon: 'jewel', favourite: false },
    { id: 'reason-32', number: 32, category: 'forever', message: "Because I want to create memories with you that we'll smile about years from now.", icon: 'ribbon', favourite: false },
    { id: 'reason-33', number: 33, category: 'forever', message: 'Because choosing you is something I want to keep doing, every single day.', icon: 'heart', favourite: false },
    { id: 'reason-34', number: 34, category: 'forever', message: "Because I want us to keep creating memories we can laugh about years from now.", icon: 'envelope', favourite: false },
    { id: 'reason-35', number: 35, category: 'forever', message: 'Because I love that we are two different people learning how to understand each other.', icon: 'star', favourite: false },
    { id: 'reason-36', number: 36, category: 'forever', message: 'Because I want us to keep growing instead of becoming comfortable with taking each other for granted.', icon: 'rose', favourite: false },
    { id: 'reason-37', number: 37, category: 'forever', message: 'Because I want to create a future where we both feel supported.', icon: 'moon', favourite: false },
    { id: 'reason-38', number: 38, category: 'forever', message: 'Because I love the thought of growing older with more memories to look back on.', icon: 'butterfly', favourite: false },
    { id: 'reason-39', number: 39, category: 'forever', message: 'Because I want to discover new things about you even years from now.', icon: 'jewel', favourite: false },
    { id: 'reason-40', number: 40, category: 'forever', message: 'Because I still have so much love and appreciation left to show you.', icon: 'ribbon', favourite: false }
  ];

  const progressCount = document.querySelector('#reason-progress-count');
  const progressbar = document.querySelector('#reason-progressbar');
  const progressFill = document.querySelector('#reason-progress-fill');
  const progressMessage = document.querySelector('#reason-progress-message');
  const surpriseButton = document.querySelector('#reason-surprise-button');
  const solarSystem = document.querySelector('#reason-solar-system');
  const planetButtons = [...solarSystem.querySelectorAll('.reason-planet')];
  const orbitRotators = [...solarSystem.querySelectorAll('.reason-orbit__rotator')];
  const surpriseStatus = document.querySelector('#reason-surprise-status');
  const favouritesList = document.querySelector('#reason-favourites-list');
  const completion = document.querySelector('#reason-completion');
  const completionButton = document.querySelector('#reason-completion-button');
  const completionMessage = document.querySelector('#reason-completion-message');
  const modal = document.querySelector('#reason-modal');
  const modalDialog = modal?.querySelector('[role="dialog"]');
  const modalCloseButton = document.querySelector('#reason-modal-close');
  const modalNumber = document.querySelector('#reason-modal-number');
  const modalMessage = document.querySelector('#reason-modal-message');
  const reasonLetter = document.querySelector('#reason-letter');
  const reasonLetterSalutation = document.querySelector('.reason-letter__salutation');
  const reasonLetterAnnouncement = document.querySelector('#reason-letter-announcement');
  const anotherReasonButton = document.querySelector('#reason-another-button');
  const modalFavouriteButton = document.querySelector('#reason-modal-favourite');
  const discoveredKey = 'our-little-forever:reasons:v2:discovered';
  const favouritesKey = 'our-little-forever:reasons:v2:favourites';
  const completionKey = 'our-little-forever:reasons:v2:complete';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const globeShakeDuration = prefersReducedMotion ? 0 : 900;
  const envelopeRevealDelay = prefersReducedMotion ? 0 : 1450;
  const letterCloseDuration = prefersReducedMotion ? 0 : 430;
  const typewriterInterval = 26;
  const reasonById = new Map(reasons.map((reason) => [reason.id, reason]));
  const discovered = new Set(readIds(discoveredKey));
  const favourites = new Set(readIds(favouritesKey));
  let completionWasStored = false;
  try {
    completionWasStored = localStorage.getItem(completionKey) === 'true';
  } catch {
    completionWasStored = false;
  }
  let activeReason = null;
  let activeToken = null;
  let selectedPlanet = null;
  let focusReturnTarget = null;
  let globeBusy = false;
  let closingModal = false;
  let changingReason = false;
  let letterIsReady = false;
  let lastRandomId = '';
  let letterRevealTimer = 0;
  let typewriterTimer = 0;
  let modalTransitionTimer = 0;

  function readIds(key) {
    try {
      const stored = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(stored) ? stored.filter((id) => reasonById?.has(id)) : [];
    } catch {
      return [];
    }
  }

  function saveSet(key, values) {
    try {
      localStorage.setItem(key, JSON.stringify([...values]));
    } catch {
      // Discovery and favourite controls remain available for this visit.
    }
  }

  function updateProgress() {
    const count = discovered.size;
    const milestones = [
      { at: 40, text: 'You found them all, my love!' },
      { at: 30, text: 'Still finding reasons, and still not enough.' },
      { at: 20, text: 'Halfway through, mama. \u2764\ufe0f' },
      { at: 10, text: "You're finding all my little secrets, beautiful." }
    ];
    const milestone = milestones.find((item) => count >= item.at);
    progressCount.innerHTML = `${count} of 40 discovered <span aria-hidden="true">&#9829;</span>`;
    progressbar.setAttribute('aria-valuenow', String(count));
    progressFill.style.width = `${(count / 40) * 100}%`;
    progressMessage.textContent = milestone?.text || 'Every little discovery brings you closer to the whole collection.';
    const isComplete = count === reasons.length;
    completion.hidden = !isComplete;
    if (isComplete && !completionWasStored) {
      try {
        localStorage.setItem(completionKey, 'true');
        completionWasStored = true;
      } catch {
        // The discovered list still keeps the surprise unlocked on this visit.
      }
    }
  }

  function renderFavourites() {
    favouritesList.replaceChildren();
    const selected = reasons.filter((reason) => favourites.has(reason.id));
    if (!selected.length) {
      const empty = document.createElement('p');
      empty.className = 'reason-favourites__empty';
      empty.innerHTML = 'Every little reason has its own place. Save the ones that speak to your heart. <span aria-hidden="true">&#9829;</span>';
      favouritesList.append(empty);
      return;
    }
    selected.forEach((reason) => {
      const button = document.createElement('button');
      button.className = 'favourite-token';
      button.type = 'button';
      button.setAttribute('aria-haspopup', 'dialog');
      button.setAttribute('aria-controls', 'reason-modal');
      button.setAttribute('aria-label', `Open favourite reason ${reason.number}: ${reason.message}`);
      const number = document.createElement('span');
      number.className = 'favourite-token__number';
      number.textContent = String(reason.number).padStart(2, '0');
      const message = document.createElement('span');
      message.className = 'favourite-token__message';
      message.textContent = reason.message;
      button.append(number, message);
      button.addEventListener('click', () => openModal(reason, button, null));
      favouritesList.append(button);
    });
  }

  function syncModalFavourite() {
    const selected = favourites.has(activeReason.id);
    modalFavouriteButton.setAttribute('aria-pressed', String(selected));
    modalFavouriteButton.setAttribute('aria-label', selected ? 'Remove this reason from favourites' : 'Keep this reason');
    modalFavouriteButton.querySelector('.reason-modal__favourite-icon').textContent = selected ? '\u2665' : '\u2661';
    modalFavouriteButton.querySelector('.reason-modal__favourite-label').textContent = selected ? 'Kept close to my heart' : 'Keep this one';
    modalFavouriteButton.classList.toggle('is-selected', selected);
  }

  function clearRevealTimers() {
    window.clearTimeout(letterRevealTimer);
    window.clearTimeout(typewriterTimer);
    window.clearTimeout(modalTransitionTimer);
    letterRevealTimer = 0;
    typewriterTimer = 0;
    modalTransitionTimer = 0;
  }

  function finishTyping(reason) {
    letterIsReady = true;
    anotherReasonButton.disabled = false;
    modalFavouriteButton.disabled = false;
    reasonLetterAnnouncement.textContent = `Reason ${String(reason.number).padStart(2, '0')}: ${reason.message}`;
  }

  function typeReason(reason) {
    const characters = Array.from(reason.message);
    modalMessage.textContent = '';
    if (prefersReducedMotion) {
      modalMessage.textContent = reason.message;
      finishTyping(reason);
      return;
    }

    let position = 0;
    const typeNextCharacter = () => {
      if (!activeReason || activeReason.id !== reason.id || closingModal) return;
      position += 1;
      modalMessage.textContent = characters.slice(0, position).join('');
      if (position < characters.length) {
        typewriterTimer = window.setTimeout(typeNextCharacter, typewriterInterval);
      } else {
        typewriterTimer = 0;
        finishTyping(reason);
      }
    };
    typewriterTimer = window.setTimeout(typeNextCharacter, 180);
  }

  function startEnvelopeSequence() {
    window.clearTimeout(letterRevealTimer);
    window.clearTimeout(typewriterTimer);
    letterIsReady = false;
    reasonLetter.setAttribute('aria-hidden', 'true');
    anotherReasonButton.disabled = true;
    modalFavouriteButton.disabled = true;
    modalMessage.textContent = '';
    reasonLetterAnnouncement.textContent = '';
    modal.classList.remove('is-letter-visible');
    modal.classList.add('is-opening');
    letterRevealTimer = window.setTimeout(() => {
      if (!activeReason || closingModal) return;
      reasonLetter.setAttribute('aria-hidden', 'false');
      modal.classList.add('is-letter-visible');
      reasonLetterSalutation.focus({ preventScroll: true });
      typeReason(activeReason);
      letterRevealTimer = 0;
    }, envelopeRevealDelay);
  }

  function openModal(reason, trigger, token) {
    if (activeReason) return;
    activeReason = reason;
    activeToken = token;
    focusReturnTarget = trigger;
    closingModal = false;
    changingReason = false;
    modalNumber.textContent = `Reason ${String(reason.number).padStart(2, '0')}`;
    syncModalFavourite();
    modal.hidden = false;
    document.body.classList.add('reason-modal-open');
    requestAnimationFrame(() => {
      modal.classList.remove('is-closing', 'is-changing-reason', 'is-opening');
      modal.classList.add('is-open');
      startEnvelopeSequence();
      modalCloseButton.focus({ preventScroll: true });
    });
  }

  function discoverReason(reason) {
    if (!discovered.has(reason.id)) {
      discovered.add(reason.id);
      saveSet(discoveredKey, discovered);
    }
    updateProgress();
    renderFavourites();
  }

  function closeModal() {
    if (!activeReason || closingModal) return;
    closingModal = true;
    letterIsReady = false;
    clearRevealTimers();
    reasonLetter.setAttribute('aria-hidden', 'true');
    modal.classList.remove('is-letter-visible', 'is-opening', 'is-changing-reason');
    modal.classList.remove('is-open');
    modal.classList.add('is-closing');
    window.setTimeout(() => {
      if (!activeReason) return;
      discoverReason(activeReason);
      modal.hidden = true;
      document.body.classList.remove('reason-modal-open');
      if (activeToken) activeToken.disabled = false;
      const restoreFocus = focusReturnTarget;
      activeReason = null;
      activeToken = null;
      focusReturnTarget = null;
      closingModal = false;
      changingReason = false;
      modal.classList.remove('is-closing');
      resetSolarSystem();
      restoreFocus?.focus({ preventScroll: true });
    }, prefersReducedMotion ? 0 : 260);
  }

  function chooseRandomReason(excludedId = '') {
    const undiscovered = reasons.filter((reason) => !discovered.has(reason.id));
    const pool = undiscovered.length ? undiscovered : reasons;
    let choices = pool.filter((reason) => reason.id !== lastRandomId && reason.id !== excludedId);
    if (!choices.length) choices = pool.filter((reason) => reason.id !== excludedId);
    if (!choices.length) choices = pool;
    const reason = choices[Math.floor(Math.random() * choices.length)];
    lastRandomId = reason.id;
    return { reason, allDiscovered: undiscovered.length === 0 };
  }

  function showAnotherReason() {
    if (!activeReason || !letterIsReady || changingReason || closingModal) return;
    const currentReason = activeReason;
    discoverReason(currentReason);
    const { reason, allDiscovered } = chooseRandomReason(currentReason.id);
    surpriseStatus.textContent = allDiscovered
      ? "You've discovered every little reason I've left here, mama. But trust me, I'm still finding more. \u2764\ufe0f"
      : '';
    changingReason = true;
    letterIsReady = false;
    clearRevealTimers();
    modalCloseButton.focus({ preventScroll: true });
    anotherReasonButton.disabled = true;
    modalFavouriteButton.disabled = true;
    reasonLetter.setAttribute('aria-hidden', 'true');
    modal.classList.remove('is-letter-visible', 'is-opening');
    modal.classList.add('is-changing-reason');
    modalTransitionTimer = window.setTimeout(() => {
      if (closingModal) return;
      activeReason = reason;
      activeToken = null;
      modalNumber.textContent = `Reason ${String(reason.number).padStart(2, '0')}`;
      syncModalFavourite();
      modal.classList.remove('is-changing-reason');
      startEnvelopeSequence();
      changingReason = false;
      modalTransitionTimer = 0;
    }, letterCloseDuration);
  }

  function updateOrbitPlaybackRate(rate) {
    orbitRotators.forEach((rotator) => {
      rotator.getAnimations().forEach((animation) => {
        if (typeof animation.updatePlaybackRate === 'function') animation.updatePlaybackRate(rate);
        else animation.playbackRate = rate;
      });
    });
  }

  function selectPlanet(planet) {
    selectedPlanet = planet;
    const selectedOrbit = planet.closest('.reason-orbit');
    selectedOrbit.classList.add('is-selected');
    planet.classList.add('is-selected');
    solarSystem.classList.add('is-selecting-planet');
    solarSystem.setAttribute('aria-busy', 'true');
    updateOrbitPlaybackRate(.3);
  }

  function resetSolarSystem() {
    if (selectedPlanet) {
      selectedPlanet.classList.remove('is-selected');
      selectedPlanet.closest('.reason-orbit').classList.remove('is-selected');
      selectedPlanet = null;
    }
    solarSystem.classList.remove('is-selecting-planet', 'is-star-selecting');
    solarSystem.removeAttribute('aria-busy');
    updateOrbitPlaybackRate(1);
  }

  function selectRandomReason(trigger = surpriseButton, planet = null) {
    if (globeBusy || activeReason || closingModal) return;
    const { reason, allDiscovered } = chooseRandomReason();
    surpriseStatus.textContent = allDiscovered
      ? "You've discovered every little reason I've left here, mama. But trust me, I'm still finding more. \u2764\ufe0f"
      : '';
    globeBusy = true;
    surpriseButton.disabled = true;
    surpriseButton.setAttribute('aria-busy', 'true');
    if (planet) selectPlanet(planet);
    else solarSystem.classList.add('is-star-selecting');
    window.setTimeout(() => {
      if (!planet) solarSystem.classList.remove('is-star-selecting');
      surpriseButton.disabled = false;
      surpriseButton.removeAttribute('aria-busy');
      globeBusy = false;
      openModal(reason, trigger, null);
    }, globeShakeDuration);
  }

  function toggleFavourite() {
    const id = activeReason.id;
    if (favourites.has(id)) favourites.delete(id);
    else favourites.add(id);
    activeReason.favourite = favourites.has(id);
    saveSet(favouritesKey, favourites);
    syncModalFavourite();
    renderFavourites();
  }

  function trapModalFocus(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = [...modalDialog.querySelectorAll('button:not([disabled])')];
    if (!focusable.length) {
      event.preventDefault();
      modalDialog.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  reasons.forEach((reason) => {
    reason.favourite = favourites.has(reason.id);
  });
  renderFavourites();
  updateProgress();

  surpriseButton.addEventListener('click', () => selectRandomReason());
  planetButtons.forEach((planet) => {
    planet.addEventListener('click', () => selectRandomReason(planet, planet));
  });
  anotherReasonButton.addEventListener('click', showAnotherReason);
  modalCloseButton.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
  modalDialog.addEventListener('keydown', trapModalFocus);
  modalFavouriteButton.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (activeReason) toggleFavourite();
  });
  completionButton.addEventListener('click', () => {
    if (!completionMessage.hidden) return;
    completionMessage.hidden = false;
    completionMessage.classList.add('is-visible');
    completionButton.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      completionMessage.focus({ preventScroll: true });
      completionMessage.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
    });
  });
})();
