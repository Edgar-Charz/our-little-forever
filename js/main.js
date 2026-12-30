(() => {
  const opening = document.querySelector('#opening');
  const starField = document.querySelector('#stars');
  const openButton = document.querySelector('#open-surprise');
  const arrival = document.querySelector('#arrival');
  const homepage = document.querySelector('#home');
  const arrivalContinue = document.querySelector('#arrival-continue');
  const returnHomeKey = 'our-little-forever:return-home';
  const returnTargetKey = 'our-little-forever:return-target';
  const returnScrollKey = 'our-little-forever:return-scroll';
  const returnQuery = new URLSearchParams(window.location.search).get('return') === 'homepage';
  let returnFromFeaturePage = returnQuery;
  let returnTargetId = window.location.hash ? decodeURIComponent(window.location.hash.slice(1)) : '';
  let returnScrollPosition = null;
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    try {
      sessionStorage.removeItem(returnHomeKey);
      sessionStorage.removeItem(returnTargetKey);
      sessionStorage.removeItem(returnScrollKey);
    } catch {
      // Ignore storage restrictions when the page is restored from history.
    }
  });
  if (opening && homepage) {
    try {
      returnFromFeaturePage = returnFromFeaturePage || sessionStorage.getItem(returnHomeKey) === 'true';
      returnTargetId = sessionStorage.getItem(returnTargetKey) || returnTargetId;
      const storedScrollPosition = sessionStorage.getItem(returnScrollKey);
      if (storedScrollPosition !== null) returnScrollPosition = Number(storedScrollPosition);
      sessionStorage.removeItem(returnHomeKey);
      sessionStorage.removeItem(returnTargetKey);
      sessionStorage.removeItem(returnScrollKey);
    } catch {
      // The query parameter remains available if session storage is unavailable.
    }
  }
  if (returnFromFeaturePage && opening && homepage) {
    opening.hidden = true;
    homepage.hidden = false;
    if (returnQuery) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.hash}`);
    }
    window.requestAnimationFrame(() => {
      if (returnScrollPosition !== null && Number.isFinite(returnScrollPosition)) {
        window.scrollTo(0, returnScrollPosition);
        return;
      }
      if (returnTargetId) document.getElementById(returnTargetId)?.scrollIntoView({ block: 'start' });
    });
  }
  const photo = document.querySelector('#couple-photo');
  const photoPlaceholder = document.querySelector('#photo-placeholder');
  const menuButton = document.querySelector('#nav-toggle');
  const navigation = document.querySelector('#site-nav');
  const letterExperience = document.querySelector('#letter-experience');
  const openLetterButton = document.querySelector('#open-letter');
  const closeLetterButton = document.querySelector('#close-letter');
  const loveLetter = document.querySelector('#love-letter');
  const soundtrackList = document.querySelector('#soundtrack-track-list');
  const soundtrackAudio = document.querySelector('#soundtrack-audio');
  const soundtrackPlayButton = document.querySelector('#soundtrack-play');
  const soundtrackSeek = document.querySelector('#soundtrack-seek');
  const soundtrackTitle = document.querySelector('#soundtrack-song-title');
  const soundtrackArtist = document.querySelector('#soundtrack-song-artist');
  const soundtrackMessage = document.querySelector('#soundtrack-song-message');
  const soundtrackArtwork = document.querySelector('#soundtrack-artwork');
  const soundtrackCurrentTime = document.querySelector('#soundtrack-current-time');
  const soundtrackDuration = document.querySelector('#soundtrack-duration');
  const soundtrackStatus = document.querySelector('#soundtrack-status');
  const soundtrackListenLink = document.querySelector('#soundtrack-listen-link');
  const soundtrackListenPlaceholder = document.querySelector('#soundtrack-listen-placeholder');
  const soundtrackPrevious = document.querySelector('#soundtrack-previous');
  const soundtrackNext = document.querySelector('#soundtrack-next');
  const voiceAudio = document.querySelector('#voice-audio');
  const voicePlayButton = document.querySelector('#voice-play');
  const voiceSeek = document.querySelector('#voice-seek');
  const voiceCurrentTime = document.querySelector('#voice-current-time');
  const voiceDuration = document.querySelector('#voice-duration');
  const voiceStatus = document.querySelector('#voice-status');
  const voiceWave = document.querySelector('#voice-wave');
  const secretTrigger = document.querySelector('#secret-trigger');
  const secretOverlay = document.querySelector('#secret-overlay');
  const secretDialog = secretOverlay?.querySelector('[role="dialog"]');
  const secretCloseButton = document.querySelector('#secret-close');
  const secretLetter = document.querySelector('#secret-letter');

  const soundtrackSongs = [
    { title: 'Dance Alone', artist: 'Preston Pablo', audioPath: '', listeningUrl: '', message: "A little reminder that even when we're apart, you're never far from my heart.", artworkPath: '' },
    { title: 'Those Eyes', artist: 'New West', audioPath: '', listeningUrl: '', message: "Some things about you stay with me, even when you're not around.", artworkPath: '' },
    { title: 'Heaven Baby', artist: 'Ayra Starr', audioPath: '', listeningUrl: '', message: 'Because sometimes you make life feel a little more beautiful.', artworkPath: '' },
    { title: 'Wema', artist: 'NK Njoroge', audioPath: '', listeningUrl: '', message: 'A little love, a little gratitude, and a reminder of how special you are to me.', artworkPath: '' }
  ];

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (opening && starField && openButton && arrival && homepage && !returnFromFeaturePage) {
    const particleCount = reducedMotion ? 18 : 42;

    for (let index = 0; index < particleCount; index += 1) {
      const particle = document.createElement('span');
      const isHeart = !reducedMotion && index % 11 === 0;
      particle.className = `particle${isHeart ? ' particle--heart' : ''}`;
      if (isHeart) particle.textContent = '\u2665';
      particle.setAttribute('aria-hidden', 'true');
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.setProperty('--size', `${isHeart ? 9 : 1 + Math.random() * 2}px`);
      particle.style.setProperty('--duration', `${10 + Math.random() * 15}s`);
      particle.style.setProperty('--delay', `${-Math.random() * 24}s`);
      particle.style.setProperty('--sway', `${-18 + Math.random() * 36}px`);
      particle.style.setProperty('--opacity', `${.25 + Math.random() * .5}`);
      starField.append(particle);
    }

    const showHomepage = () => {
      if (homepage.hidden === false) return;
      opening.hidden = true;
      homepage.hidden = false;
      const heroTitle = homepage.querySelector('#hero-title');
      heroTitle.setAttribute('tabindex', '-1');
      heroTitle.focus({ preventScroll: true });
      observeSections();
    };

    openButton.addEventListener('click', () => {
      if (opening.classList.contains('is-opening')) return;
      openButton.disabled = true;
      opening.classList.add('is-opening');
      arrival.setAttribute('aria-hidden', 'false');
      arrival.querySelector('h2').setAttribute('tabindex', '-1');
      arrivalContinue?.focus({ preventScroll: true });
    }, { once: true });
    arrivalContinue?.addEventListener('click', showHomepage);

    // Relationship start date: January 10, 2026. Update this value only if
    // the confirmed date changes; the calendar calculation below stays the same.
    const relationshipStartDate = '2026-01-10';
    const updateArrivalCounter = () => {
      const start = new Date(`${relationshipStartDate}T00:00:00`);
      const now = new Date();
      if (start > now) return;
      let years = now.getFullYear() - start.getFullYear();
      let months = now.getMonth() - start.getMonth();
      let days = now.getDate() - start.getDate();
      if (days < 0) {
        months -= 1;
        days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      }
      if (months < 0) { years -= 1; months += 12; }
      document.querySelector('#arrival-years').textContent = String(years);
      document.querySelector('#arrival-months').textContent = String(months);
      document.querySelector('#arrival-days').textContent = String(days);
    };
    updateArrivalCounter();
    window.setInterval(updateArrivalCounter, 60 * 60 * 1000);
  }

  if (photo && photoPlaceholder) {
    const imageFailed = () => {
      photo.classList.add('is-missing');
    };
    photo.addEventListener('error', imageFailed, { once: true });
    if (photo.complete && photo.naturalWidth === 0) imageFailed();
    photo.addEventListener('load', () => photo.classList.remove('is-missing'), { once: true });
  }

  if (letterExperience && openLetterButton && closeLetterButton && loveLetter) {
    openLetterButton.addEventListener('click', () => {
      if (openLetterButton.disabled || letterExperience.classList.contains('is-opening') || letterExperience.classList.contains('is-open')) return;
      openLetterButton.disabled = true;
      openLetterButton.setAttribute('aria-expanded', 'true');
      letterExperience.classList.add('is-opening');

      window.setTimeout(() => {
        letterExperience.classList.remove('is-opening');
        letterExperience.classList.add('is-open');
        loveLetter.hidden = false;
        openLetterButton.hidden = true;
        window.requestAnimationFrame(() => {
          loveLetter.classList.add('is-revealed');
          loveLetter.focus({ preventScroll: true });
          loveLetter.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
          openLetterButton.disabled = false;
        });
      }, reducedMotion ? 20 : 680);
    });

    closeLetterButton.addEventListener('click', () => {
      if (closeLetterButton.disabled) return;
      closeLetterButton.disabled = true;
      loveLetter.classList.remove('is-revealed');
      loveLetter.classList.add('is-closing');

      window.setTimeout(() => {
        loveLetter.hidden = true;
        loveLetter.classList.remove('is-closing');
        letterExperience.classList.remove('is-open', 'is-opening');
        openLetterButton.hidden = false;
        openLetterButton.setAttribute('aria-expanded', 'false');
        closeLetterButton.disabled = false;
        openLetterButton.focus({ preventScroll: true });
      }, reducedMotion ? 20 : 420);
    });
  }

  if (soundtrackList && soundtrackAudio && soundtrackPlayButton && soundtrackSeek) {
    let selectedSongIndex = 0;
    let soundtrackPlaying = false;
    const soundtrackFeature = soundtrackPlayButton.closest('.soundtrack-feature');
    const soundtrackArtworkNames = ['DANCE\nALONE', 'those\neyes', 'HEAVEN\nBABY', 'WEMA'];

    const formatTime = (time) => {
      if (!Number.isFinite(time)) return '--:--';
      const minutes = Math.floor(time / 60);
      const seconds = Math.floor(time % 60).toString().padStart(2, '0');
      return `${minutes}:${seconds}`;
    };

    const updatePlaybackButton = () => {
      const icon = soundtrackPlayButton.querySelector('.soundtrack-play__icon');
      const label = soundtrackPlayButton.querySelector('.soundtrack-play__label');
      soundtrackFeature?.classList.toggle('is-playing', soundtrackPlaying);
      if (soundtrackPlaying) {
        icon.textContent = String.fromCharCode(0x275A, 0x275A);
        label.textContent = 'Pause';
        soundtrackPlayButton.setAttribute('aria-label', `Pause ${soundtrackSongs[selectedSongIndex].title}`);
      } else if (soundtrackSongs[selectedSongIndex].audioPath && !soundtrackAudio.error) {
        icon.textContent = String.fromCharCode(0x25B6);
        label.textContent = 'Play';
        soundtrackPlayButton.setAttribute('aria-label', `Play ${soundtrackSongs[selectedSongIndex].title}`);
      }
    };

    const renderPlaylist = () => {
      soundtrackList.replaceChildren();
      soundtrackSongs.forEach((song, index) => {
        const row = document.createElement('div');
        row.className = 'soundtrack-track-row';
        row.setAttribute('role', 'listitem');
        const button = document.createElement('button');
        button.className = 'soundtrack-track';
        button.type = 'button';
        button.setAttribute('aria-pressed', String(index === selectedSongIndex));
        button.setAttribute('aria-label', `Select ${song.title} by ${song.artist}`);
        button.innerHTML = `<span class="soundtrack-track__number">${String(index + 1).padStart(2, '0')}</span><span class="soundtrack-track__copy"><strong>${song.title}</strong><small>${song.artist}</small></span><span class="soundtrack-track__mark" aria-hidden="true">${index === selectedSongIndex ? String.fromCharCode(0x2665) : String.fromCharCode(0x2197)}</span>`;
        button.addEventListener('click', () => selectSong(index));
        row.append(button);
        soundtrackList.append(row);
      });
    };

    const setArtwork = (song, index) => {
      soundtrackArtwork.className = `soundtrack-artwork soundtrack-artwork--${index}`;
      soundtrackArtwork.setAttribute('aria-label', song.artworkPath ? `Artwork for ${song.title}` : `Decorative artwork placeholder for ${song.title}`);
      const glow = document.createElement('span');
      glow.className = 'soundtrack-artwork__glow';
      glow.setAttribute('aria-hidden', 'true');
      const title = document.createElement('span');
      title.className = 'soundtrack-artwork__title';
      title.setAttribute('aria-hidden', 'true');
      title.textContent = soundtrackArtworkNames[index];
      const caption = document.createElement('span');
      caption.className = 'soundtrack-artwork__caption';
      caption.textContent = 'A song that feels like you';
      soundtrackArtwork.replaceChildren(glow, title, caption);

      if (song.artworkPath) {
        const image = document.createElement('img');
        image.className = 'soundtrack-artwork__image';
        image.src = song.artworkPath;
        image.alt = '';
        image.addEventListener('error', () => image.remove(), { once: true });
        soundtrackArtwork.prepend(image);
      }
    };

    const updateSelectedTrack = () => {
      const song = soundtrackSongs[selectedSongIndex];
      soundtrackTitle.textContent = song.title;
      soundtrackArtist.textContent = song.artist;
      soundtrackMessage.textContent = song.message;
      setArtwork(song, selectedSongIndex);
      renderPlaylist();
      soundtrackAudio.pause();
      soundtrackAudio.removeAttribute('src');
      soundtrackAudio.load();
      soundtrackPlaying = false;
      soundtrackFeature?.classList.remove('is-playing');
      soundtrackSeek.value = '0';
      soundtrackSeek.disabled = true;
      soundtrackCurrentTime.textContent = '--:--';
      soundtrackDuration.textContent = '--:--';
      soundtrackStatus.textContent = song.audioPath ? 'Checking the selected audio file…' : song.listeningUrl ? 'No local audio file. Use the listening link below.' : 'Add an authorized audio file to enable playback.';
      soundtrackListenLink.hidden = !song.listeningUrl;
      soundtrackListenPlaceholder.hidden = Boolean(song.listeningUrl);
      if (song.listeningUrl) soundtrackListenLink.href = song.listeningUrl;
      soundtrackPlayButton.disabled = !song.audioPath;
      soundtrackPlayButton.querySelector('.soundtrack-play__icon').textContent = String.fromCharCode(0x25B6);
      soundtrackPlayButton.querySelector('.soundtrack-play__label').textContent = song.audioPath ? 'Play' : 'Audio not added';
      soundtrackPlayButton.setAttribute('aria-label', song.audioPath ? `Play ${song.title}` : `Audio file for ${song.title} not added yet`);

      if (song.audioPath) {
        soundtrackAudio.src = song.audioPath;
        soundtrackAudio.load();
      }
    };

    function selectSong(index) {
      if (index < 0 || index >= soundtrackSongs.length) return;
      selectedSongIndex = index;
      updateSelectedTrack();
    }

    soundtrackPlayButton.addEventListener('click', async () => {
      if (soundtrackPlayButton.disabled) return;
      if (soundtrackPlaying) {
        soundtrackAudio.pause();
        return;
      }
      try {
        await soundtrackAudio.play();
      } catch {
        soundtrackPlaying = false;
        soundtrackPlayButton.disabled = true;
        soundtrackStatus.textContent = 'This audio file could not be played. Check the configured file path.';
        updatePlaybackButton();
      }
    });
    soundtrackPrevious.addEventListener('click', () => selectSong((selectedSongIndex - 1 + soundtrackSongs.length) % soundtrackSongs.length));
    soundtrackNext.addEventListener('click', () => selectSong((selectedSongIndex + 1) % soundtrackSongs.length));
    soundtrackAudio.addEventListener('play', () => {
      soundtrackPlaying = true;
      updatePlaybackButton();
      soundtrackStatus.textContent = 'Now playing locally.';
    });
    soundtrackAudio.addEventListener('pause', () => {
      soundtrackPlaying = false;
      updatePlaybackButton();
    });
    soundtrackAudio.addEventListener('loadedmetadata', () => {
      soundtrackDuration.textContent = formatTime(soundtrackAudio.duration);
      soundtrackSeek.disabled = false;
    });
    soundtrackAudio.addEventListener('canplay', () => {
      soundtrackPlayButton.disabled = false;
      soundtrackStatus.textContent = 'Ready when you are.';
      updatePlaybackButton();
    });
    soundtrackAudio.addEventListener('timeupdate', () => {
      soundtrackCurrentTime.textContent = formatTime(soundtrackAudio.currentTime);
      if (Number.isFinite(soundtrackAudio.duration) && soundtrackAudio.duration > 0) {
        soundtrackSeek.value = String((soundtrackAudio.currentTime / soundtrackAudio.duration) * 100);
      }
    });
    soundtrackAudio.addEventListener('ended', () => {
      soundtrackPlaying = false;
      updatePlaybackButton();
    });
    soundtrackAudio.addEventListener('error', () => {
      if (!soundtrackSongs[selectedSongIndex].audioPath) return;
      soundtrackPlaying = false;
      soundtrackPlayButton.disabled = true;
      soundtrackSeek.disabled = true;
      soundtrackStatus.textContent = 'This audio file could not be found. Check the configured file path.';
      updatePlaybackButton();
    });
    soundtrackSeek.addEventListener('input', () => {
      if (!Number.isFinite(soundtrackAudio.duration)) return;
      soundtrackCurrentTime.textContent = formatTime((Number(soundtrackSeek.value) / 100) * soundtrackAudio.duration);
    });
    soundtrackSeek.addEventListener('change', () => {
      if (!Number.isFinite(soundtrackAudio.duration)) return;
      soundtrackAudio.currentTime = (Number(soundtrackSeek.value) / 100) * soundtrackAudio.duration;
    });

    renderPlaylist();
    updateSelectedTrack();
  }

  if (voiceAudio && voicePlayButton && voiceSeek && voiceCurrentTime && voiceDuration && voiceStatus && voiceWave && !document.body.classList.contains('experience-page--voice-message')) {
    const voiceMessagePath = voiceAudio.dataset.source || 'assets/audio/voice-message.mp3';
    let voiceAvailable = false;
    const formatVoiceTime = (time) => {
      if (!Number.isFinite(time) || time < 0) return '0:00';
      const minutes = Math.floor(time / 60);
      const seconds = Math.floor(time % 60).toString().padStart(2, '0');
      return `${minutes}:${seconds}`;
    };
    const setVoicePlaybackState = (isPlaying) => {
      voiceWave.classList.toggle('is-playing', isPlaying && voiceAvailable);
      voicePlayButton.setAttribute('aria-label', isPlaying ? 'Pause voice message' : 'Play voice message');
      voicePlayButton.setAttribute('aria-pressed', String(isPlaying));
      voicePlayButton.querySelector('.voice-play__icon').innerHTML = isPlaying ? '&#10074;&#10074;' : '&#9654;';
    };
    const setVoicePlaceholder = () => {
      voiceAvailable = false;
      voiceAudio.pause();
      voicePlayButton.disabled = true;
      voiceSeek.disabled = true;
      voiceCurrentTime.textContent = '0:00';
      voiceDuration.textContent = '0:00';
      voiceSeek.value = '0';
      voiceSeek.setAttribute('aria-valuetext', '0:00 of 0:00');
      voiceStatus.innerHTML = '<strong>My voice message is waiting here for you. <span aria-hidden="true">&#10084;&#65039;</span></strong><span>A little recording is still on its way.</span>';
      setVoicePlaybackState(false);
    };

    voiceAudio.addEventListener('loadedmetadata', () => {
      voiceDuration.textContent = formatVoiceTime(voiceAudio.duration);
      voiceSeek.setAttribute('aria-valuetext', `${formatVoiceTime(voiceAudio.currentTime)} of ${formatVoiceTime(voiceAudio.duration)}`);
    });
    voiceAudio.addEventListener('canplay', () => {
      voiceAvailable = true;
      voicePlayButton.disabled = false;
      voiceSeek.disabled = false;
      voiceStatus.innerHTML = '<strong>Your message is here whenever you need it. <span aria-hidden="true">&#10084;&#65039;</span></strong><span>Recorded with love, just for you.</span>';
    });
    voiceAudio.addEventListener('play', () => setVoicePlaybackState(true));
    voiceAudio.addEventListener('pause', () => setVoicePlaybackState(false));
    voiceAudio.addEventListener('ended', () => {
      voiceSeek.value = '100';
      voiceCurrentTime.textContent = formatVoiceTime(voiceAudio.duration);
      voiceSeek.setAttribute('aria-valuetext', `${formatVoiceTime(voiceAudio.duration)} of ${formatVoiceTime(voiceAudio.duration)}`);
      setVoicePlaybackState(false);
    });
    voiceAudio.addEventListener('timeupdate', () => {
      if (!Number.isFinite(voiceAudio.duration) || voiceAudio.duration <= 0) return;
      voiceSeek.value = String((voiceAudio.currentTime / voiceAudio.duration) * 100);
      voiceCurrentTime.textContent = formatVoiceTime(voiceAudio.currentTime);
      voiceSeek.setAttribute('aria-valuetext', `${formatVoiceTime(voiceAudio.currentTime)} of ${formatVoiceTime(voiceAudio.duration)}`);
    });
    voiceAudio.addEventListener('error', setVoicePlaceholder);
    voicePlayButton.addEventListener('click', async () => {
      if (!voiceAvailable) return;
      if (!voiceAudio.paused) {
        voiceAudio.pause();
        return;
      }
      try {
        await voiceAudio.play();
      } catch {
        voiceStatus.innerHTML = '<strong>Your recording could not be played just now.</strong><span>Please try again in a moment.</span>';
        setVoicePlaybackState(false);
      }
    });
    voiceSeek.addEventListener('input', () => {
      if (!voiceAvailable || !Number.isFinite(voiceAudio.duration)) return;
      const previewTime = (Number(voiceSeek.value) / 100) * voiceAudio.duration;
      voiceCurrentTime.textContent = formatVoiceTime(previewTime);
      voiceSeek.setAttribute('aria-valuetext', `${formatVoiceTime(previewTime)} of ${formatVoiceTime(voiceAudio.duration)}`);
    });
    voiceSeek.addEventListener('change', () => {
      if (!voiceAvailable || !Number.isFinite(voiceAudio.duration)) return;
      voiceAudio.currentTime = (Number(voiceSeek.value) / 100) * voiceAudio.duration;
    });

    if (window.location.protocol === 'file:') {
      setVoicePlaceholder();
    } else {
      fetch(voiceMessagePath, { method: 'HEAD', cache: 'no-store' })
        .then((response) => {
          if (!response.ok) {
            setVoicePlaceholder();
            return;
          }
          voiceAudio.src = voiceMessagePath;
          voiceAudio.load();
        })
        .catch(setVoicePlaceholder);
    }
  }

  let secretIsOpen = false;
  let secretIsClosing = false;
  let secretRevealTimer = 0;
  let secretCloseTimer = 0;
  let secretReturnFocus = null;
  let secretScrollPosition = 0;
  let savedBodyStyles = null;
  let savedRootOverflow = '';
  let savedRootScrollBehavior = '';

  const restoreSecretScroll = () => {
    if (!savedBodyStyles) return;
    const body = document.body;
    const root = document.documentElement;
    body.style.position = savedBodyStyles.position;
    body.style.top = savedBodyStyles.top;
    body.style.left = savedBodyStyles.left;
    body.style.right = savedBodyStyles.right;
    body.style.width = savedBodyStyles.width;
    root.style.overflow = savedRootOverflow;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, secretScrollPosition);
    root.style.scrollBehavior = savedRootScrollBehavior;
    savedBodyStyles = null;
  };

  const closeSecretOverlay = () => {
    if (!secretIsOpen || secretIsClosing || !secretOverlay) return false;
    secretIsClosing = true;
    window.clearTimeout(secretRevealTimer);
    window.clearTimeout(secretCloseTimer);
    secretOverlay.classList.add('is-closing');
    secretOverlay.classList.remove('is-open');
    secretCloseTimer = window.setTimeout(() => {
      secretOverlay.hidden = true;
      secretOverlay.classList.remove('is-closing');
      secretLetter.hidden = true;
      secretLetter.classList.remove('is-revealed');
      secretTrigger.setAttribute('aria-expanded', 'false');
      restoreSecretScroll();
      secretIsOpen = false;
      secretIsClosing = false;
      secretReturnFocus?.focus({ preventScroll: true });
    }, reducedMotion ? 20 : 360);
    return true;
  };

  if (secretTrigger && secretOverlay && secretDialog && secretCloseButton && secretLetter) {
    secretTrigger.setAttribute('aria-expanded', 'false');
    secretTrigger.addEventListener('click', () => {
      if (secretIsOpen || secretIsClosing) return;
      secretIsOpen = true;
      secretReturnFocus = secretTrigger;
      secretScrollPosition = window.scrollY;
      const body = document.body;
      const root = document.documentElement;
      savedBodyStyles = {
        position: body.style.position,
        top: body.style.top,
        left: body.style.left,
        right: body.style.right,
        width: body.style.width
      };
      savedRootOverflow = root.style.overflow;
      savedRootScrollBehavior = root.style.scrollBehavior;
      body.style.position = 'fixed';
      body.style.top = `${-secretScrollPosition}px`;
      body.style.left = '0';
      body.style.right = '0';
      body.style.width = '100%';
      root.style.overflow = 'hidden';
      secretLetter.hidden = true;
      secretLetter.classList.remove('is-revealed');
      secretOverlay.hidden = false;
      secretOverlay.classList.remove('is-closing');
      secretTrigger.setAttribute('aria-expanded', 'true');
      window.requestAnimationFrame(() => {
        secretOverlay.classList.add('is-open');
        secretDialog.focus({ preventScroll: true });
      });
      secretRevealTimer = window.setTimeout(() => {
        if (!secretIsOpen || secretIsClosing) return;
        secretLetter.hidden = false;
        window.requestAnimationFrame(() => secretLetter.classList.add('is-revealed'));
      }, reducedMotion ? 25 : 760);
    });

    secretCloseButton.addEventListener('click', closeSecretOverlay);
    secretOverlay.addEventListener('click', (event) => {
      if (event.target === secretOverlay) closeSecretOverlay();
    });
    document.addEventListener('keydown', (event) => {
      if (!secretIsOpen || event.key !== 'Tab') return;
      event.preventDefault();
      secretCloseButton.focus();
    });
  }

  const closeMenu = () => {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
  };

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      navigation.classList.toggle('is-open', !isOpen);
    });
    navigation.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (secretIsOpen) {
          closeSecretOverlay();
          return;
        }
        if (menuButton.getAttribute('aria-expanded') !== 'true') return;
        closeMenu();
        menuButton.focus();
      }
    });
    document.addEventListener('click', (event) => {
      if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  function observeSections() {
    const items = (homepage || document).querySelectorAll('.scroll-reveal');
    if (!('IntersectionObserver' in window) || reducedMotion) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        // Toggle the reveal state on every entry/exit so scroll animations replay
        // when someone returns to a section instead of running only once.
        entry.target.classList.toggle('is-visible', entry.isIntersecting);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    items.forEach((item) => observer.observe(item));
  }

  document.querySelectorAll('.timeline-photo').forEach((image) => {
    const figure = image.closest('.timeline-image');
    const card = image.closest('.timeline-card');
    const updatePhotoState = () => {
      const loaded = image.naturalWidth > 0;
      figure?.classList.toggle('has-image', loaded);
      card?.classList.toggle('has-photo', loaded);
    };
    image.addEventListener('load', updatePhotoState, { once: true });
    image.addEventListener('error', updatePhotoState, { once: true });
    if (image.complete) updatePhotoState();
  });

  document.querySelectorAll('[data-return-previous]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (!document.referrer || window.history.length < 2) return;

      try {
        const previousPage = new URL(document.referrer);
        if (previousPage.origin !== window.location.origin) return;
        const homepageUrl = new URL('../index.html', window.location.href);
        const homepagePath = homepageUrl.pathname.replace(/index\.html$/, '');
        const previousIsHomepage = previousPage.pathname === homepageUrl.pathname || previousPage.pathname === homepagePath;
        if (previousIsHomepage) {
          sessionStorage.setItem(returnHomeKey, 'true');
          if (link.dataset.returnTarget) sessionStorage.setItem(returnTargetKey, link.dataset.returnTarget);
        }
        event.preventDefault();
        window.history.back();
      } catch {
        // Keep the homepage link as a safe fallback if the referrer is invalid.
      }
    });
  });

  document.querySelectorAll('[data-store-return-position]').forEach((link) => {
    link.addEventListener('click', () => {
      try {
        sessionStorage.setItem(returnScrollKey, String(window.scrollY));
      } catch {
        // Browser history still restores the position when session storage is unavailable.
      }
    });
  });

  if (!opening || returnFromFeaturePage) observeSections();
})();
