(() => {
  const audio = document.querySelector("#voice-audio");
  const collection = document.querySelector("#voice-recording-list");
  if (!audio) return;
  if (!collection) {
    const playButton = document.querySelector("#voice-play");
    const seek = document.querySelector("#voice-seek");
    const currentTime = document.querySelector("#voice-current-time");
    const duration = document.querySelector("#voice-duration");
    const status = document.querySelector("#voice-status");
    const wave = document.querySelector("#voice-wave");
    const volume = document.querySelector("#voice-volume");
    const invitationButton = document.querySelector("#play-featured-recording");
    if (
      !playButton ||
      !seek ||
      !currentTime ||
      !duration ||
      !status ||
      !wave ||
      !volume
    )
      return;

    let available = false;
    const formatTime = (value) => {
      if (!Number.isFinite(value) || value < 0) return "0:00";
      return `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, "0")}`;
    };
    const setStatus = (ready) => {
      status.innerHTML = ready
        ? '<strong>Your message is here whenever you need it. <span aria-hidden="true">&#10084;&#65039;</span></strong><span>Recorded with love, just for you.</span>'
        : '<strong>My voice message is waiting here for you. <span aria-hidden="true">&#10084;&#65039;</span></strong><span>A little recording is still on its way.</span>';
    };
    const sync = () => {
      const total = Number.isFinite(audio.duration) ? audio.duration : 0;
      const now = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
      currentTime.textContent = formatTime(now);
      duration.textContent = formatTime(total);
      seek.value = total ? String((now / total) * 100) : "0";
      seek.setAttribute(
        "aria-valuetext",
        `${formatTime(now)} of ${formatTime(total)}`,
      );
      seek.disabled = !available;
      volume.disabled = !available;
      playButton.disabled = !available;
      const playing = available && !audio.paused;
      playButton.setAttribute(
        "aria-label",
        `${playing ? "Pause" : "Play"} voice message`,
      );
      playButton.setAttribute("aria-pressed", String(playing));
      playButton.querySelector(".voice-play__icon").textContent = playing
        ? "\u275a\u275a"
        : "\u25b6";
      wave.classList.toggle("is-playing", playing);
    };

    audio.volume = Number(volume.value);
    audio.preload = "metadata";
    audio.addEventListener("loadedmetadata", sync);
    audio.addEventListener("durationchange", sync);
    audio.addEventListener("timeupdate", sync);
    audio.addEventListener("play", sync);
    audio.addEventListener("pause", sync);
    audio.addEventListener("ended", sync);
    audio.addEventListener("canplay", () => {
      available = true;
      setStatus(true);
      sync();
    });
    audio.addEventListener("error", () => {
      available = false;
      setStatus(false);
      sync();
    });
    playButton.addEventListener("click", async () => {
      if (!available) return;
      if (!audio.paused) audio.pause();
      else {
        try {
          await audio.play();
        } catch {
          status.innerHTML =
            '<strong>My voice message is waiting here for you. <span aria-hidden="true">&#10084;&#65039;</span></strong><span>The recording could not be played just now. Please try again.</span>';
        }
      }
    });
    seek.addEventListener("input", () => {
      if (!available || !Number.isFinite(audio.duration)) return;
      audio.currentTime = (Number(seek.value) / 100) * audio.duration;
    });
    volume.addEventListener("input", () => {
      audio.volume = Number(volume.value);
    });
    invitationButton?.addEventListener("click", () => {
      document
        .querySelector("#voice-player")
        ?.scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
          block: "center",
        });
      playButton.focus({ preventScroll: true });
    });
    setStatus(false);
    sync();
    const source = audio.dataset.source;
    if (source) {
      audio.src = source;
      audio.load();
    }
    return;
  }

  const recordings = [
    {
      id: "message-for-becky",
      title: "A Message for My Becky",
      description:
        "Something I have wanted to tell you, straight from my heart.",
      path: "../assets/audio/voice-message.mp3",
      icon: "\u2661",
      color: "rose",
      collection: true,
    },
    {
      id: "miss-me",
      title: "When You Miss Me",
      description:
        "A little reminder that distance doesn't make you any less special to me.",
      path: "../assets/audio/when-you-miss-me.mp3",
      icon: "\u263e",
      color: "moon",
      collection: true,
    },
    {
      id: "need-smile",
      title: "Whenever You Need a Smile",
      description:
        "A little happiness, a little laughter, and something to brighten your day.",
      path: "../assets/audio/need-a-smile.mp3",
      icon: "\u2728",
      color: "sun",
      collection: true,
    },
    {
      id: "something-to-know",
      title: "Something I Want You to Know",
      description: "Some feelings deserve to be heard rather than simply read.",
      path: "../assets/audio/something-to-know.mp3",
      icon: "\u2709",
      color: "letter",
      collection: true,
    },
    {
      id: "just-because",
      title: "Just Because I Love You",
      description:
        "No special occasion. No particular reason. I just wanted you to hear it.",
      path: "../assets/audio/just-because.mp3",
      icon: "\u273f",
      color: "flower",
      collection: true,
    },
    {
      id: "one-last-thing",
      title: "One Last Thing, My Love",
      description: "There's one more little message waiting for you.",
      path: "../assets/audio/one-last-thing.mp3",
      icon: "\u2665",
      color: "gold",
      collection: false,
    },
  ];
  const featured = {
    id: "featured",
    title: "Whenever You Need a Little Piece of Me",
    description:
      "For the days when you miss me, when you need reassurance, or when you simply want to hear my voice. Press play, beautiful. I'm right here.",
    path: "../assets/audio/voice-message.mp3",
    icon: "\u2665",
    collection: false,
  };
  // The first collection card intentionally shares the existing featured recording file.
  const available = new Set();
  const listened = new Set();
  const recentlyPlayed = [];
  const positions = {};
  const storageKey = "our-little-forever:voice-message:v1";
  const list = document.querySelector("#voice-recording-list");
  const modal = document.querySelector("#voice-listening-modal");
  const dialog = modal.querySelector('[role="dialog"]');
  const modalClose = document.querySelector("#voice-modal-close");
  const modalTitle = document.querySelector("#voice-modal-title");
  const modalDescription = document.querySelector("#voice-modal-description");
  const modalArt = document.querySelector("#voice-modal-art");
  const modalPlay = document.querySelector("#voice-modal-play");
  const modalSeek = document.querySelector("#voice-modal-seek");
  const modalCurrent = document.querySelector("#voice-modal-current");
  const modalDuration = document.querySelector("#voice-modal-duration");
  const modalVolume = document.querySelector("#voice-modal-volume");
  const modalStatus = document.querySelector("#voice-modal-status");
  const featuredPlay = document.querySelector("#voice-play");
  const featuredSeek = document.querySelector("#voice-seek");
  const featuredCurrent = document.querySelector("#voice-current-time");
  const featuredDuration = document.querySelector("#voice-duration");
  const featuredStatus = document.querySelector("#voice-status");
  const featuredWave = document.querySelector("#voice-wave");
  const featuredVolume = document.querySelector("#voice-volume");
  const countLabel = document.querySelector("#voice-listen-count");
  const progress = document.querySelector("#voice-listen-progress");
  const progressFill = document.querySelector("#voice-listen-fill");
  const finalButton = document.querySelector("#voice-surprise-envelope");
  const finalLabel = document.querySelector("#voice-surprise-label");
  const finalHint = document.querySelector("#voice-surprise-hint");
  const finalPlayer = document.querySelector("#voice-surprise-player");
  const finalStatus = document.querySelector("#voice-final-status");
  let active = featured;
  let availableForCurrent = false;
  let modalTrigger = null;
  let modalClosing = false;
  let modalCloseTimer = 0;
  let loadToken = 0;
  let lastPlaybackTime = 0;
  let lastPositionSave = 0;
  const realPlaybackSeconds = new Map();
  let storage = { listened: [], recent: [], unlocked: false };

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    if (saved && typeof saved === "object")
      storage = {
        listened: Array.isArray(saved.listened) ? saved.listened : [],
        recent: Array.isArray(saved.recent) ? saved.recent : [],
        positions:
          saved.positions && typeof saved.positions === "object"
            ? saved.positions
            : {},
        unlocked: saved.unlocked === true,
      };
  } catch {
    /* Storage can be disabled; the page still works for this visit. */
  }
  storage.listened.forEach((id) => {
    if (
      recordings.some(
        (recording) => recording.id === id && recording.collection,
      )
    )
      listened.add(id);
  });
  storage.recent.forEach((id) => {
    if (typeof id === "string" && !recentlyPlayed.includes(id))
      recentlyPlayed.push(id);
  });
  Object.assign(positions, storage.positions || {});

  const time = (value) => {
    if (!Number.isFinite(value) || value < 0) return "0:00";
    return `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, "0")}`;
  };
  const save = () => {
    storage.listened = [...listened];
    storage.recent = recentlyPlayed.slice(0, 8);
    storage.positions = positions;
    storage.unlocked = recordings
      .filter((recording) => recording.collection)
      .every(
        (recording) =>
          available.has(recording.id) && listened.has(recording.id),
      );
    try {
      localStorage.setItem(storageKey, JSON.stringify(storage));
    } catch {
      /* Graceful in-memory fallback. */
    }
  };
  const updateSummary = () => {
    const count = recordings.filter(
      (recording) =>
        recording.collection &&
        listened.has(recording.id) &&
        available.has(recording.id),
    ).length;
    countLabel.textContent = `Little Messages Heard: ${count} of 5`;
    progress.setAttribute("aria-valuenow", String(count));
    progressFill.style.width = `${count * 20}%`;
    list.querySelectorAll("[data-recording-id]").forEach((card) => {
      const isHeard =
        listened.has(card.dataset.recordingId) &&
        available.has(card.dataset.recordingId);
      const status = card.querySelector(".voice-recording-card__heard");
      const duration = card.querySelector(".voice-recording-card__duration");
      if (!available.has(card.dataset.recordingId))
        duration.textContent = "Recording coming soon";
      else if (
        card.dataset.recordingId === active.id &&
        Number.isFinite(audio.duration) &&
        audio.duration > 0
      )
        duration.textContent = `Length ${time(audio.duration)}`;
      else duration.textContent = "Duration appears when loaded";
      status.textContent = isHeard
        ? "Heard with love"
        : available.has(card.dataset.recordingId)
          ? "Not yet heard"
          : "Recording coming soon";
      card.classList.toggle("is-heard", isHeard);
    });
    const unlocked = count === 5;
    finalButton.disabled = !unlocked;
    finalButton.setAttribute(
      "aria-expanded",
      String(finalPlayer.hidden === false),
    );
    finalButton.classList.toggle("is-unlocked", unlocked);
    finalLabel.textContent = unlocked
      ? "Your last little message is ready"
      : "A sealed little surprise";
    finalHint.textContent = unlocked
      ? "Tap to open your recording"
      : `Listen to all five collection messages (${count} of 5 heard)`;
    finalStatus.textContent = available.has("one-last-thing")
      ? "Your last little recording is ready to listen to."
      : "Your recording is still on its way. Add one-last-thing.mp3 to the audio folder whenever it is ready.";
    save();
  };
  const renderCards = () => {
    recordings
      .filter((recording) => recording.collection)
      .forEach((recording, index) => {
        const article = document.createElement("article");
        article.className = `voice-recording-card voice-recording-card--${recording.color} scroll-reveal`;
        article.dataset.recordingId = recording.id;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "voice-recording-card__open";
        button.setAttribute("aria-haspopup", "dialog");
        button.setAttribute("aria-label", `Open ${recording.title}`);
        const art = document.createElement("span");
        art.className = "voice-recording-card__art";
        art.setAttribute("aria-hidden", "true");
        art.textContent = recording.icon;
        const number = document.createElement("span");
        number.className = "voice-recording-card__number";
        number.textContent = `0${index + 1}`;
        const title = document.createElement("span");
        title.className = "voice-recording-card__title";
        title.textContent = recording.title;
        const description = document.createElement("span");
        description.className = "voice-recording-card__description";
        description.textContent = recording.description;
        const state = document.createElement("span");
        state.className = "voice-recording-card__heard";
        state.setAttribute("role", "status");
        const play = document.createElement("span");
        play.className = "voice-recording-card__play";
        play.setAttribute("aria-hidden", "true");
        play.textContent = "Listen";
        const duration = document.createElement("span");
        duration.className = "voice-recording-card__duration";
        duration.textContent = "Duration appears when loaded";
        const track = document.createElement("span");
        track.className = "voice-recording-card__progress";
        track.setAttribute("aria-hidden", "true");
        track.append(document.createElement("i"));
        button.append(
          art,
          number,
          title,
          description,
          duration,
          track,
          state,
          play,
        );
        article.append(button);
        list.append(article);
        requestAnimationFrame(() => article.classList.add("is-visible"));
        button.addEventListener("click", () =>
          openRecording(recording, button),
        );
      });
    updateSummary();
  };
  const setPlayButton = (button, playing, label) => {
    button.setAttribute("aria-label", `${playing ? "Pause" : "Play"} ${label}`);
    button.setAttribute("aria-pressed", String(playing));
    button.querySelector(".voice-play__icon").textContent = playing
      ? "\u275a\u275a"
      : "\u25b6";
  };
  const syncPlayer = () => {
    const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
    const current = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    const ratio = duration ? (current / duration) * 100 : 0;
    [featuredSeek, modalSeek].forEach((seek) => {
      seek.max = "100";
      seek.value = String(ratio);
      seek.disabled = !availableForCurrent;
      seek.setAttribute(
        "aria-valuetext",
        `${time(current)} of ${time(duration)}`,
      );
    });
    featuredCurrent.textContent = modalCurrent.textContent = time(current);
    featuredDuration.textContent = modalDuration.textContent = time(duration);
    featuredPlay.disabled = modalPlay.disabled = !availableForCurrent;
    modalVolume.disabled = featuredVolume.disabled = !availableForCurrent;
    setPlayButton(featuredPlay, !audio.paused, active.title);
    setPlayButton(modalPlay, !audio.paused, active.title);
    featuredWave.classList.toggle(
      "is-playing",
      !audio.paused && active.id === featured.id,
    );
    const activeCard = list.querySelector(`[data-recording-id="${active.id}"]`);
    activeCard
      ?.querySelector(".voice-recording-card__progress i")
      ?.style.setProperty("width", `${ratio}%`);
    if (activeCard && duration > 0)
      activeCard.querySelector(".voice-recording-card__duration").textContent =
        `Length ${time(duration)}`;
  };
  const setStatus = (message) => {
    const headline = availableForCurrent
      ? "Your message is here whenever you need it. ❤️"
      : "My voice message is waiting here for you. ❤️";
    featuredStatus.innerHTML = `<strong>${headline}</strong><span>${message}</span>`;
    modalStatus.textContent = message;
  };
  const load = (recording, shouldPlay = false) => {
    const token = ++loadToken;
    audio.pause();
    active = recording;
    availableForCurrent =
      available.has(recording.id) ||
      (recording.id === "featured" && available.has("message-for-becky"));
    audio.src = recording.path;
    audio.load();
    if (!availableForCurrent)
      setStatus("Recording coming soon. A little message is still on its way.");
    else setStatus("Recorded with love, just for you.");
    syncPlayer();
    if (shouldPlay && availableForCurrent) {
      audio
        .play()
        .catch(() =>
          setStatus(
            "Your recording could not be played just now. Please try again.",
          ),
        );
    }
    audio.addEventListener(
      "canplay",
      () => {
        if (token === loadToken) {
          availableForCurrent = true;
          available.add(recording.id);
          updateSummary();
          syncPlayer();
          setStatus("Recorded with love, just for you.");
        }
      },
      { once: true },
    );
    audio.addEventListener(
      "loadedmetadata",
      () => {
        if (token !== loadToken) return;
        const savedPosition = Number(positions[recording.id]);
        if (
          Number.isFinite(savedPosition) &&
          savedPosition > 0 &&
          savedPosition < audio.duration
        )
          audio.currentTime = savedPosition;
        syncPlayer();
      },
      { once: true },
    );
    audio.addEventListener(
      "error",
      () => {
        if (token === loadToken) {
          availableForCurrent = false;
          available.delete(recording.id);
          updateSummary();
          syncPlayer();
          setStatus(
            "Recording coming soon. A little message is still on its way.",
          );
        }
      },
      { once: true },
    );
  };
  const openRecording = (recording, trigger) => {
    window.clearTimeout(modalCloseTimer);
    modalClosing = false;
    modalTrigger = trigger;
    modalTitle.textContent = recording.title;
    modalDescription.textContent = recording.description;
    modalArt.textContent = recording.icon;
    modalArt.dataset.art = recording.color;
    modal.hidden = false;
    requestAnimationFrame(() => {
      modal.classList.add("is-open");
      dialog.focus({ preventScroll: true });
    });
    document.body.classList.add("voice-modal-open");
    load(recording, false);
    modalStatus.textContent = available.has(recording.id)
      ? "Ready when you are. Press play to listen."
      : "Recording coming soon. This little message is still on its way.";
  };
  const closeModal = () => {
    if (modal.hidden || modalClosing) return;
    modalClosing = true;
    audio.pause();
    modal.classList.remove("is-open");
    const finishClose = () => {
      modal.hidden = true;
      document.body.classList.remove("voice-modal-open");
      if (modalTrigger?.isConnected)
        modalTrigger.focus({ preventScroll: true });
      modalTrigger = null;
      modalClosing = false;
      if (active !== featured) load(featured, false);
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) finishClose();
    else modalCloseTimer = window.setTimeout(finishClose, 290);
  };
  const setVolume = (value) => {
    audio.volume = Number(value);
    featuredVolume.value = modalVolume.value = String(audio.volume);
  };
  const playPause = async () => {
    if (!availableForCurrent) return;
    if (!audio.paused) audio.pause();
    else
      try {
        await audio.play();
      } catch {
        setStatus(
          "Your recording could not be played just now. Please try again.",
        );
      }
  };

  renderCards();
  setVolume(0.8);
  load(featured, false);
  recordings.forEach(async (recording) => {
    try {
      const response = await fetch(recording.path, {
        method: "HEAD",
        cache: "no-store",
      });
      const contentType = (
        response.headers.get("content-type") || ""
      ).toLowerCase();
      if (
        response.ok &&
        !contentType.includes("text/html") &&
        !contentType.includes("json")
      )
        available.add(recording.id);
    } catch {
      /* Missing file or offline: leave this recording unavailable. */
    }
    if (recording.id === "message-for-becky" && available.has(recording.id))
      available.add("featured");
    updateSummary();
  });
  featuredPlay.addEventListener("click", playPause);
  modalPlay.addEventListener("click", playPause);
  document
    .querySelector("#play-featured-recording")
    .addEventListener("click", () => {
      if (active !== featured) load(featured, false);
      document
        .querySelector("#voice-player")
        .scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
          block: "center",
        });
      featuredPlay.focus({ preventScroll: true });
    });
  featuredSeek.addEventListener("input", () => {
    if (availableForCurrent && Number.isFinite(audio.duration))
      audio.currentTime = (Number(featuredSeek.value) / 100) * audio.duration;
  });
  modalSeek.addEventListener("input", () => {
    if (availableForCurrent && Number.isFinite(audio.duration))
      audio.currentTime = (Number(modalSeek.value) / 100) * audio.duration;
  });
  featuredVolume.addEventListener("input", () =>
    setVolume(featuredVolume.value),
  );
  modalVolume.addEventListener("input", () => setVolume(modalVolume.value));
  audio.addEventListener("loadedmetadata", syncPlayer);
  audio.addEventListener("durationchange", syncPlayer);
  audio.addEventListener("timeupdate", () => {
    syncPlayer();
    if (!audio.paused && active.collection) {
      const delta = audio.currentTime - lastPlaybackTime;
      if (delta > 0 && delta <= 1.6)
        realPlaybackSeconds.set(
          active.id,
          (realPlaybackSeconds.get(active.id) || 0) + delta,
        );
    }
    if (Number.isFinite(audio.currentTime) && audio.currentTime > 0) {
      positions[active.id] = audio.currentTime;
      if (Date.now() - lastPositionSave > 3500) {
        save();
        lastPositionSave = Date.now();
      }
    }
    lastPlaybackTime = audio.currentTime;
    if (
      active.collection &&
      availableForCurrent &&
      Number.isFinite(audio.duration) &&
      audio.duration > 0 &&
      audio.currentTime / audio.duration >= 0.9 &&
      (realPlaybackSeconds.get(active.id) || 0) >= audio.duration * 0.75 &&
      !listened.has(active.id)
    ) {
      listened.add(active.id);
      updateSummary();
    }
  });
  audio.addEventListener("play", syncPlayer);
  audio.addEventListener("play", () => {
    lastPlaybackTime = audio.currentTime;
    const previousIndex = recentlyPlayed.indexOf(active.id);
    if (previousIndex >= 0) recentlyPlayed.splice(previousIndex, 1);
    recentlyPlayed.unshift(active.id);
    while (recentlyPlayed.length > 8) recentlyPlayed.pop();
    save();
  });
  audio.addEventListener("pause", () => {
    lastPlaybackTime = audio.currentTime;
    if (Number.isFinite(audio.currentTime))
      positions[active.id] = audio.currentTime;
    save();
    syncPlayer();
  });
  audio.addEventListener("ended", () => {
    lastPlaybackTime = audio.currentTime;
    if (
      active.collection &&
      availableForCurrent &&
      Number.isFinite(audio.duration) &&
      audio.duration > 0 &&
      (realPlaybackSeconds.get(active.id) || 0) >= audio.duration * 0.75 &&
      !listened.has(active.id)
    ) {
      listened.add(active.id);
      updateSummary();
    }
    syncPlayer();
  });
  audio.addEventListener("error", () => {
    availableForCurrent = false;
    syncPlayer();
    setStatus("Recording coming soon. A little message is still on its way.");
  });
  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (!modal.hidden && event.key === "Escape") {
      closeModal();
      return;
    }
    if (modal.hidden || modalClosing || event.key !== "Tab") return;
    const focusable = [
      ...dialog.querySelectorAll("button:not(:disabled), input:not(:disabled)"),
    ];
    if (!focusable.length) {
      event.preventDefault();
      dialog.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (
      event.shiftKey &&
      (document.activeElement === first || document.activeElement === dialog)
    ) {
      event.preventDefault();
      last.focus();
    } else if (
      !event.shiftKey &&
      (document.activeElement === last || document.activeElement === dialog)
    ) {
      event.preventDefault();
      first.focus();
    }
  });
  document
    .querySelector("#voice-surprise-envelope")
    .addEventListener("click", () => {
      if (listened.size !== 5) return;
      const isOpen = !finalPlayer.hidden;
      finalPlayer.hidden = isOpen;
      finalButton.setAttribute("aria-expanded", String(!isOpen));
      finalButton.classList.toggle("is-open", !isOpen);
    });
  document
    .querySelector("#voice-final-listen")
    .addEventListener("click", (event) => {
      if (listened.size !== 5) return;
      openRecording(
        recordings.find((recording) => recording.id === "one-last-thing"),
        event.currentTarget,
      );
    });
  window.addEventListener("pagehide", () => {
    if (Number.isFinite(audio.currentTime))
      positions[active.id] = audio.currentTime;
    save();
    audio.pause();
  });
})();
