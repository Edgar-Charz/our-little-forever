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
    { title: 'Dance Alone', artist: 'Preston Pablo', audioPath: 'assets/audio/dance-alone.mp3', listeningUrl: '', message: "A little reminder that even when we're apart, you're never far from my heart.", artworkPath: '' },
    { title: 'Those Eyes', artist: 'New West', audioPath: 'assets/audio/those-eyes.mp3', listeningUrl: '', message: "Some things about you stay with me, even when you're not around.", artworkPath: '' },
    { title: 'Heaven Baby', artist: 'Ayra Starr', audioPath: 'assets/audio/heaven-baby.mp3', listeningUrl: '', message: 'Because sometimes you make life feel a little more beautiful.', artworkPath: '' },
    { title: 'Wema', artist: 'NK Njoroge', audioPath: 'assets/audio/wema.m4a', listeningUrl: '', message: 'A little love, a little gratitude, and a reminder of how special you are to me.', artworkPath: '' },
    { title: 'Photograph', artist: 'Ed Sheeran', audioPath: 'assets/audio/photograph.mp3', listeningUrl: '', message: 'A reminder to hold the moments we share close, and to carry a little piece of you with me wherever I go.', artworkPath: '' },
    { title: 'You Stole the Show', artist: 'Sienna Spiro', audioPath: 'assets/audio/you-stole-the-show.mp3', listeningUrl: '', message: 'Somehow, you always become the part of the story my heart wants to remember most.', artworkPath: '' },
    { title: 'Moyo Mashine', artist: 'Ben Pol', audioPath: 'assets/audio/moyo-mashine.mp3', listeningUrl: '', message: 'A little melody for the way you make my heart feel.', artworkPath: '' },
    { title: 'Unethical', artist: 'Faouzia', audioPath: 'assets/audio/UNETHICAL.mp3', listeningUrl: '', message: 'A song that reminds me how powerfully a feeling can stay with you.', artworkPath: '' },
    { title: 'Unconditionally', artist: 'Katy Perry', audioPath: 'assets/audio/unconditionally.mp3', listeningUrl: '', message: 'A reminder that my love for you is here, wholeheartedly.', artworkPath: '' },
    { title: 'I Wanna Be Yours', artist: 'Arctic Monkeys', audioPath: 'assets/audio/i-wanna-be-yours.mp3', listeningUrl: '', message: 'Because being close to you is one of my favorite places to be.', artworkPath: '' }
  ];
  const soundtrackStateKey = 'our-little-forever:soundtrack-state:v1';
  const soundtrackPositionKey = 'our-little-forever:soundtrack-position:v1';
  let savedSoundtrackState = {};
  try {
    savedSoundtrackState = JSON.parse(sessionStorage.getItem(soundtrackStateKey) || '{}') || {};
  } catch {
    savedSoundtrackState = {};
  }

  const saveSoundtrackState = (index, currentTime = 0, playing = false) => {
    const state = { index, currentTime: Number.isFinite(currentTime) ? currentTime : 0, playing: Boolean(playing) };
    savedSoundtrackState = state;
    try { sessionStorage.setItem(soundtrackStateKey, JSON.stringify(state)); } catch { /* Storage may be unavailable. */ }
  };

  let selectSoundtrackTrack = null;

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
    let selectedSongIndex = Number.isInteger(savedSoundtrackState.index) && savedSoundtrackState.index >= 0 && savedSoundtrackState.index < soundtrackSongs.length ? savedSoundtrackState.index : 0;
    let soundtrackPlaying = false;
    let soundtrackPlaybackIntent = savedSoundtrackState.playing === true;
    const soundtrackFeature = soundtrackPlayButton.closest('.soundtrack-feature');
    const soundtrackArtworkNames = ['DANCE\nALONE', 'those\neyes', 'HEAVEN\nBABY', 'WEMA', 'PHOTOGRAPH', 'YOU STOLE\nTHE SHOW', 'MOYO\nMASHINE', 'UNETHICAL', 'UNCONDITIONALLY', 'I WANNA\nBE YOURS'];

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

    const updateSelectedTrack = (resetPosition = false) => {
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
        if (resetPosition) soundtrackAudio.addEventListener('loadedmetadata', () => { soundtrackAudio.currentTime = 0; }, { once: true });
        soundtrackAudio.src = song.audioPath;
        soundtrackAudio.load();
      }
    };

    function selectSong(index, autoplay = !soundtrackAudio.paused && !soundtrackAudio.ended) {
      if (index < 0 || index >= soundtrackSongs.length) return;
      if (index === selectedSongIndex) return;
      soundtrackPlaybackIntent = autoplay;
      selectedSongIndex = index;
      updateSelectedTrack(true);
      saveSoundtrackState(selectedSongIndex, 0, false);
      window.dispatchEvent(new CustomEvent('olf:soundtrack-track', { detail: { index: selectedSongIndex } }));
      if (autoplay && soundtrackSongs[index].audioPath) {
        soundtrackAudio.play().catch(() => {
          soundtrackPlaying = false;
          soundtrackPlaybackIntent = false;
          soundtrackStatus.textContent = 'This audio file could not be played. Check the configured file path.';
          updatePlaybackButton();
        });
      }
    }
    selectSoundtrackTrack = selectSong;

    soundtrackPlayButton.addEventListener('click', async () => {
      if (soundtrackPlayButton.disabled) return;
      if (soundtrackPlaying) {
        soundtrackPlaybackIntent = false;
        soundtrackAudio.pause();
        return;
      }
      soundtrackPlaybackIntent = true;
      try {
        await soundtrackAudio.play();
      } catch {
        soundtrackPlaying = false;
        soundtrackPlaybackIntent = false;
        soundtrackPlayButton.disabled = true;
        soundtrackStatus.textContent = 'This audio file could not be played. Check the configured file path.';
        updatePlaybackButton();
      }
    });
    soundtrackPrevious.addEventListener('click', () => selectSong((selectedSongIndex - 1 + soundtrackSongs.length) % soundtrackSongs.length));
    soundtrackNext.addEventListener('click', () => selectSong((selectedSongIndex + 1) % soundtrackSongs.length));
    soundtrackAudio.addEventListener('play', () => {
      soundtrackPlaying = true;
      soundtrackPlaybackIntent = true;
      saveSoundtrackState(selectedSongIndex, soundtrackAudio.currentTime, true);
      updatePlaybackButton();
      soundtrackStatus.textContent = 'Now playing locally.';
    });
    soundtrackAudio.addEventListener('pause', () => {
      soundtrackPlaying = false;
      saveSoundtrackState(selectedSongIndex, soundtrackAudio.currentTime, soundtrackPlaybackIntent && !soundtrackAudio.ended);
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
      saveSoundtrackState(selectedSongIndex, soundtrackAudio.currentTime, !soundtrackAudio.paused && !soundtrackAudio.ended);
      if (Number.isFinite(soundtrackAudio.duration) && soundtrackAudio.duration > 0) {
        soundtrackSeek.value = String((soundtrackAudio.currentTime / soundtrackAudio.duration) * 100);
      }
    });
    soundtrackAudio.addEventListener('ended', () => {
      soundtrackPlaying = false;
      selectSong((selectedSongIndex + 1) % soundtrackSongs.length, true);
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
    window.dispatchEvent(new CustomEvent('olf:soundtrack-track', { detail: { index: selectedSongIndex } }));
  }

  const musicController = document.createElement('aside');
  musicController.className = 'music-controller';
  musicController.setAttribute('aria-label', 'Floating soundtrack controller');
  musicController.innerHTML = `
    <button class="music-controller__drag" type="button" aria-label="Move music controller. Use arrow keys to reposition." title="Drag to move; use arrow keys when focused"><span aria-hidden="true">&#8942;&#8942;</span><span class="music-controller__eyebrow">Our little soundtrack</span></button>
    <div class="music-controller__content">
      <div class="music-controller__track"><strong class="music-controller__title"></strong><span class="music-controller__artist"></span></div>
      <div class="music-controller__controls" aria-label="Music controls">
        <button class="music-controller__button" type="button" data-music-action="previous" aria-label="Play previous song" title="Previous song"><span aria-hidden="true">&#124;&#9664;</span></button>
        <button class="music-controller__button music-controller__button--play" type="button" data-music-action="toggle" aria-label="Play selected song" title="Play or pause"><span aria-hidden="true">&#9654;</span></button>
        <button class="music-controller__button" type="button" data-music-action="next" aria-label="Play next song" title="Next song"><span aria-hidden="true">&#9654;&#124;</span></button>
      </div>
    </div>
    <p class="music-controller__status" role="status" aria-live="polite">Choose a song whenever you like.</p>
  `;
  document.body.append(musicController);

  const controllerTitle = musicController.querySelector('.music-controller__title');
  const controllerArtist = musicController.querySelector('.music-controller__artist');
  const controllerStatus = musicController.querySelector('.music-controller__status');
  const controllerPlay = musicController.querySelector('[data-music-action="toggle"]');
  const controllerPlayIcon = controllerPlay.querySelector('span');
  const controllerAudio = soundtrackAudio || document.createElement('audio');
  const controllerIsHomepage = Boolean(soundtrackList && soundtrackAudio && soundtrackPlayButton);
  const initialTrackIndex = Number.isInteger(savedSoundtrackState.index) && savedSoundtrackState.index >= 0 && savedSoundtrackState.index < soundtrackSongs.length ? savedSoundtrackState.index : 0;
  let controllerTrackIndex = initialTrackIndex;
  let controllerPlaybackIntent = savedSoundtrackState.playing === true;
  const shouldResumeControllerTrack = savedSoundtrackState.playing === true;
  const controllerResumeTime = Number.isFinite(savedSoundtrackState.currentTime) ? savedSoundtrackState.currentTime : 0;
  const controllerRestoreTrackIndex = initialTrackIndex;
  let controllerResumeAttempted = false;
  let controllerResetOnLoad = false;

  const updateControllerTrack = (index) => {
    if (index < 0 || index >= soundtrackSongs.length) return;
    controllerTrackIndex = index;
    controllerTitle.textContent = soundtrackSongs[index].title;
    controllerArtist.textContent = soundtrackSongs[index].artist;
    controllerPlay.disabled = !soundtrackSongs[index].audioPath;
    controllerPlay.setAttribute('aria-label', `${controllerAudio.paused ? 'Play' : 'Pause'} ${soundtrackSongs[index].title}`);
    controllerPlayIcon.textContent = controllerAudio.paused ? String.fromCharCode(0x25B6) : String.fromCharCode(0x275A, 0x275A);
    controllerStatus.textContent = soundtrackSongs[index].audioPath ? (controllerAudio.paused ? 'Ready when you are.' : 'Playing for you.') : 'Add an authorized audio file to play this song.';
  };

  const playControllerAudio = () => {
    if (!soundtrackSongs[controllerTrackIndex]?.audioPath) return;
    controllerAudio.play().catch(() => {
      controllerPlaybackIntent = false;
      controllerStatus.textContent = 'Tap play to continue your song.';
      controllerPlay.setAttribute('aria-label', `Play ${soundtrackSongs[controllerTrackIndex].title}`);
      controllerPlayIcon.textContent = String.fromCharCode(0x25B6);
      saveSoundtrackState(controllerTrackIndex, controllerAudio.currentTime, false);
    });
  };

  const controllerSelectTrack = (index, autoplay = !controllerAudio.paused && !controllerAudio.ended) => {
    if (index < 0 || index >= soundtrackSongs.length || index === controllerTrackIndex) return;
    if (controllerIsHomepage) {
      selectSoundtrackTrack?.(index, autoplay);
      return;
    }
    controllerPlaybackIntent = autoplay;
    controllerTrackIndex = index;
    controllerAudio.pause();
    controllerResetOnLoad = true;
    controllerAudio.src = new URL(`../${soundtrackSongs[index].audioPath}`, document.querySelector('script[src$="main.js"]')?.src || window.location.href).href;
    controllerAudio.load();
    updateControllerTrack(index);
    saveSoundtrackState(index, 0, false);
    if (autoplay) playControllerAudio();
  };

  if (!controllerIsHomepage) {
    controllerAudio.preload = 'metadata';
    controllerAudio.setAttribute('aria-hidden', 'true');
    controllerAudio.src = new URL(`../${soundtrackSongs[controllerTrackIndex].audioPath}`, document.querySelector('script[src$="main.js"]')?.src || window.location.href).href;
    controllerAudio.load();
    musicController.append(controllerAudio);
  }

  musicController.querySelector('[data-music-action="previous"]').addEventListener('click', () => {
    controllerSelectTrack((controllerTrackIndex - 1 + soundtrackSongs.length) % soundtrackSongs.length);
  });
  controllerPlay.addEventListener('click', () => {
    if (controllerIsHomepage) {
      soundtrackPlayButton.click();
    } else if (controllerAudio.paused) {
      playControllerAudio();
    } else {
      controllerPlaybackIntent = false;
      controllerAudio.pause();
    }
  });
  musicController.querySelector('[data-music-action="next"]').addEventListener('click', () => {
    controllerSelectTrack((controllerTrackIndex + 1) % soundtrackSongs.length);
  });

  controllerAudio.addEventListener('play', () => {
    controllerPlaybackIntent = true;
    controllerPlay.setAttribute('aria-label', `Pause ${soundtrackSongs[controllerTrackIndex].title}`);
    controllerPlayIcon.textContent = String.fromCharCode(0x275A, 0x275A);
    controllerStatus.textContent = 'Playing for you.';
    saveSoundtrackState(controllerTrackIndex, controllerAudio.currentTime, true);
  });
  controllerAudio.addEventListener('pause', () => {
    controllerPlay.setAttribute('aria-label', `Play ${soundtrackSongs[controllerTrackIndex].title}`);
    controllerPlayIcon.textContent = String.fromCharCode(0x25B6);
    if (!controllerStatus.textContent.includes('Tap play')) controllerStatus.textContent = 'Paused for now.';
    if (!controllerIsHomepage) saveSoundtrackState(controllerTrackIndex, controllerAudio.currentTime, controllerPlaybackIntent && !controllerAudio.ended);
  });
  controllerAudio.addEventListener('timeupdate', () => saveSoundtrackState(controllerTrackIndex, controllerAudio.currentTime, controllerPlaybackIntent && !controllerAudio.ended));
  const restoreControllerAudio = () => {
    if (controllerResetOnLoad) {
      controllerAudio.currentTime = 0;
      controllerResetOnLoad = false;
    } else if (controllerTrackIndex === controllerRestoreTrackIndex && savedSoundtrackState.index === controllerTrackIndex && controllerResumeTime > 0 && controllerAudio.currentTime === 0) {
      controllerAudio.currentTime = Math.min(controllerResumeTime, Math.max(0, controllerAudio.duration - 0.25));
    }
    if (shouldResumeControllerTrack && controllerPlaybackIntent && controllerTrackIndex === controllerRestoreTrackIndex && !controllerResumeAttempted) {
      controllerResumeAttempted = true;
      playControllerAudio();
    }
  };
  controllerAudio.addEventListener('loadedmetadata', restoreControllerAudio);
  if (controllerAudio.readyState >= 1) restoreControllerAudio();
  if (!controllerIsHomepage) {
    controllerAudio.addEventListener('ended', () => controllerSelectTrack((controllerTrackIndex + 1) % soundtrackSongs.length, true));
  }
  controllerAudio.addEventListener('error', () => {
    controllerPlay.disabled = true;
    controllerStatus.textContent = 'This song could not be loaded. Check its audio file.';
  });
  window.addEventListener('olf:soundtrack-track', (event) => updateControllerTrack(event.detail.index));
  window.addEventListener('pagehide', () => saveSoundtrackState(controllerTrackIndex, controllerAudio.currentTime, controllerIsHomepage ? savedSoundtrackState.playing === true : controllerPlaybackIntent && !controllerAudio.ended));
  updateControllerTrack(controllerTrackIndex);

  const moveHandle = musicController.querySelector('.music-controller__drag');
  const positionController = (left, top) => {
    const maxLeft = Math.max(8, window.innerWidth - musicController.offsetWidth - 8);
    const maxTop = Math.max(8, window.innerHeight - musicController.offsetHeight - 8);
    const nextLeft = Math.min(maxLeft, Math.max(8, left));
    const nextTop = Math.min(maxTop, Math.max(8, top));
    musicController.style.left = `${nextLeft}px`;
    musicController.style.top = `${nextTop}px`;
    musicController.style.right = 'auto';
    musicController.style.bottom = 'auto';
    return { left: nextLeft, top: nextTop };
  };
  try {
    const savedPosition = JSON.parse(localStorage.getItem(soundtrackPositionKey) || 'null');
    if (savedPosition && Number.isFinite(savedPosition.left) && Number.isFinite(savedPosition.top)) positionController(savedPosition.left, savedPosition.top);
  } catch { /* Default bottom-right placement is available without storage. */ }
  let dragPointer = null;
  moveHandle.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    const rect = musicController.getBoundingClientRect();
    dragPointer = { id: event.pointerId, x: event.clientX, y: event.clientY, left: rect.left, top: rect.top, moved: false };
    moveHandle.setPointerCapture(event.pointerId);
  });
  moveHandle.addEventListener('pointermove', (event) => {
    if (!dragPointer || dragPointer.id !== event.pointerId) return;
    if (Math.abs(event.clientX - dragPointer.x) + Math.abs(event.clientY - dragPointer.y) > 3) dragPointer.moved = true;
    if (dragPointer.moved) positionController(dragPointer.left + event.clientX - dragPointer.x, dragPointer.top + event.clientY - dragPointer.y);
  });
  const finishControllerDrag = (event) => {
    if (!dragPointer || dragPointer.id !== event.pointerId) return;
    if (dragPointer.moved) {
      const rect = musicController.getBoundingClientRect();
      try { localStorage.setItem(soundtrackPositionKey, JSON.stringify({ left: rect.left, top: rect.top })); } catch { /* Position is still retained until navigation. */ }
    }
    dragPointer = null;
  };
  moveHandle.addEventListener('pointerup', finishControllerDrag);
  moveHandle.addEventListener('pointercancel', finishControllerDrag);
  moveHandle.addEventListener('keydown', (event) => {
    const offsets = { ArrowLeft: [-14, 0], ArrowRight: [14, 0], ArrowUp: [0, -14], ArrowDown: [0, 14] };
    const offset = offsets[event.key];
    if (!offset) return;
    event.preventDefault();
    const rect = musicController.getBoundingClientRect();
    const position = positionController(rect.left + offset[0], rect.top + offset[1]);
    try { localStorage.setItem(soundtrackPositionKey, JSON.stringify(position)); } catch { /* Position remains until navigation. */ }
  });
  window.addEventListener('resize', () => {
    if (musicController.style.left && musicController.style.top) {
      const rect = musicController.getBoundingClientRect();
      positionController(rect.left, rect.top);
    }
  });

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

  window.animatePhotoTransition = (fromImage, toImage, layer, objectFit = 'cover') => {
    const fromRect = fromImage.getBoundingClientRect();
    const toRect = toImage.getBoundingClientRect();
    if (!fromRect.width || !fromRect.height || !toRect.width || !toRect.height) return Promise.resolve(false);

    const clone = document.createElement('img');
    clone.className = 'photo-transition-clone';
    clone.alt = '';
    clone.setAttribute('aria-hidden', 'true');
    clone.src = fromImage.currentSrc || fromImage.src;
    clone.style.objectFit = objectFit;
    clone.style.left = `${fromRect.left}px`;
    clone.style.top = `${fromRect.top}px`;
    clone.style.width = `${fromRect.width}px`;
    clone.style.height = `${fromRect.height}px`;
    if (typeof clone.animate !== 'function') return Promise.resolve(false);
    layer.append(clone);

    const animation = clone.animate([
      { left: `${fromRect.left}px`, top: `${fromRect.top}px`, width: `${fromRect.width}px`, height: `${fromRect.height}px` },
      { left: `${toRect.left}px`, top: `${toRect.top}px`, width: `${toRect.width}px`, height: `${toRect.height}px` }
    ], { duration: 440, easing: 'cubic-bezier(.2,.72,.24,1)' });

    return new Promise((resolve) => {
      const finish = () => {
        clone.remove();
        resolve(true);
      };
      animation.addEventListener('finish', finish, { once: true });
      animation.addEventListener('cancel', finish, { once: true });
    });
  };

  function initializeImageLightbox() {
    const images = [...document.querySelectorAll('img[alt]:not([alt=""])')]
      .filter((image) => !image.closest('a, button, [role="button"], [aria-hidden="true"], [data-no-lightbox]'));
    if (!images.length) return;

    const dialog = document.createElement('dialog');
    dialog.className = 'image-lightbox';
    dialog.setAttribute('aria-label', 'Full-size image preview');

    const closeButton = document.createElement('button');
    closeButton.className = 'image-lightbox__close';
    closeButton.type = 'button';
    closeButton.setAttribute('aria-label', 'Close image preview');
    closeButton.textContent = '\u00d7';

    const expandedImage = document.createElement('img');
    expandedImage.className = 'image-lightbox__image';

    dialog.append(closeButton, expandedImage);
    document.body.append(dialog);

    let activeImage = null;
    let transitionInProgress = false;
    const openImage = (image) => {
      if (dialog.open || transitionInProgress) return;
      activeImage = image;
      expandedImage.src = image.currentSrc || image.src;
      expandedImage.alt = image.alt;
      if (image.naturalWidth && image.naturalHeight) {
        expandedImage.width = image.naturalWidth;
        expandedImage.height = image.naturalHeight;
      }
      transitionInProgress = true;
      dialog.classList.add('is-transitioning');
      dialog.showModal();
      document.body.classList.add('image-lightbox-open');
      window.requestAnimationFrame(async () => {
        dialog.classList.add('is-open');
        if (!reducedMotion && image.naturalWidth) {
          await window.animatePhotoTransition(image, expandedImage, dialog, getComputedStyle(image).objectFit);
        }
        dialog.classList.remove('is-transitioning');
        transitionInProgress = false;
        closeButton.focus();
      });
    };
    const closeImage = async () => {
      if (!dialog.open || transitionInProgress) return;
      transitionInProgress = true;
      dialog.classList.add('is-transitioning');
      dialog.classList.remove('is-open');

      const imageTransition = !reducedMotion && activeImage && expandedImage.naturalWidth
        ? window.animatePhotoTransition(expandedImage, activeImage, dialog, 'cover')
        : Promise.resolve();
      const backdropFade = reducedMotion
        ? Promise.resolve()
        : new Promise((resolve) => window.setTimeout(resolve, 360));
      await Promise.all([imageTransition, backdropFade]);
      dialog.close();
    };

    images.forEach((image) => {
      image.classList.add('is-zoomable');
      image.setAttribute('tabindex', '0');
      image.setAttribute('role', 'button');
      image.setAttribute('aria-haspopup', 'dialog');
      image.setAttribute('aria-label', `Open full-size image: ${image.alt.trim()}`);
      image.addEventListener('click', () => openImage(image));
      image.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        openImage(image);
      });
    });

    closeButton.addEventListener('click', closeImage);
    dialog.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      closeImage();
    });
    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeImage();
    });
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeImage();
    });
    dialog.addEventListener('close', () => {
      dialog.classList.remove('is-open', 'is-transitioning');
      document.body.classList.remove('image-lightbox-open');
      expandedImage.removeAttribute('src');
      expandedImage.removeAttribute('width');
      expandedImage.removeAttribute('height');
      activeImage?.focus();
      activeImage = null;
      transitionInProgress = false;
    });
  }
  initializeImageLightbox();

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
