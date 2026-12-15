// Slide viewer for the presentation page: browse, present full screen, play the film.
(function () {
  const { $, el } = window.TKB;

  const slides = [
    "Cover: Thai Kannada Balaga, the Kannada community of Bangkok, since 2003",
    "About us: a home for Kannadigas in Thailand",
    "Our journey: Kannada life in Bangkok since 2003",
    "Ugadi 2025 and 2026",
    "Deepavali and Rajyotsava 2025 and 2026",
    "Time together beyond the stage: Kanchanaburi getaway, School Leader premiere, Ladies' Meetup",
    "Giving back: donation drives and relief for people in need",
    "Ayyappa Swamy and Bhagavati Seva, 29 November 2026",
    "A day of devotion, in photos",
    "The seva on film: highlights and live streams",
    "Thank you, committee and contact details",
  ];
  const src = (i) => `assets/presentation/slide-${String(i + 1).padStart(2, "0")}.jpg`;
  const FILM_SLIDE = 9; // index of "The seva on film"
  const FILM = { src: "assets/pooja-highlights.mp4", poster: "assets/pooja-highlights-poster.jpg" };

  const viewer = $("#deck-viewer");
  const stage = $("#deck-stage");
  const img = $("#deck-img");
  const play = $("#deck-play");
  const mediaLink = $("#deck-medialink");
  const count = $("#deck-count");
  const thumbs = $("#deck-thumbs");
  let current = 0;
  let video = null;

  // Thumbnails
  slides.forEach((label, i) => {
    const li = el("li");
    const b = el("button", "deck-thumb");
    b.type = "button";
    b.setAttribute("aria-label", `Slide ${i + 1}: ${label}`);
    const t = document.createElement("img");
    t.src = src(i);
    t.alt = "";
    t.loading = i < 4 ? "eager" : "lazy";
    t.width = 320;
    t.height = 180;
    b.appendChild(t);
    b.addEventListener("click", () => go(i));
    li.appendChild(b);
    thumbs.appendChild(li);
  });

  function stopFilm() {
    if (video) {
      video.pause();
      video.remove();
      video = null;
    }
  }

  function go(i) {
    current = Math.max(0, Math.min(slides.length - 1, i));
    stopFilm();
    img.src = src(current);
    img.alt = slides[current];
    count.textContent = `${current + 1} / ${slides.length}`;
    play.hidden = current !== FILM_SLIDE;
    mediaLink.hidden = current !== 1;
    $("#deck-prev").disabled = current === 0;
    $("#deck-next").disabled = current === slides.length - 1;
    thumbs.querySelectorAll(".deck-thumb").forEach((b, n) => {
      b.classList.toggle("is-active", n === current);
      if (n === current) b.setAttribute("aria-current", "true");
      else b.removeAttribute("aria-current");
    });
    // Preload the neighbours so flipping is instant
    [current - 1, current + 1].forEach((n) => {
      if (n >= 0 && n < slides.length) new Image().src = src(n);
    });
  }

  // The film plays inside the slide, over the picture of the film
  play.addEventListener("click", () => {
    stopFilm();
    video = document.createElement("video");
    video.className = "deck-video";
    video.src = FILM.src;
    video.poster = FILM.poster;
    video.controls = true;
    video.playsInline = true;
    video.autoplay = true;
    video.setAttribute("aria-label", "Pooja highlights film");
    stage.appendChild(video);
    play.hidden = true;
    if (audio) audio.pause();
  });

  // Background music: a soft tanpura-style drone, loops quietly. Starts with Present, can be toggled any time.
  const MUSIC_SRC = "assets/presentation-music.mp3";
  const musicBtns = [$("#deck-music"), $("#deck-music-mini")];
  let audio = null;
  let musicOn = false;
  function showMusic() {
    musicBtns.forEach((b) => {
      if (!b) return;
      b.setAttribute("aria-pressed", String(musicOn));
      const label = b.querySelector("span");
      if (label) label.textContent = b.id === "deck-music" ? (musicOn ? "Music: on" : "Music: off") : (musicOn ? "Music on" : "Music off");
    });
  }
  function setMusic(on) {
    musicOn = on;
    if (on) {
      if (!audio) {
        audio = new Audio(MUSIC_SRC);
        audio.loop = true;
        audio.volume = 0.5;
      }
      audio.play().catch(() => { musicOn = false; showMusic(); });
    } else if (audio) {
      audio.pause();
    }
    showMusic();
  }
  musicBtns.forEach((b) => b && b.addEventListener("click", (e) => { e.stopPropagation(); setMusic(!musicOn); }));

  // Present: full screen where the browser allows it, otherwise fill the window
  const presenting = () => viewer.classList.contains("is-presenting");
  function present() {
    setMusic(true);
    viewer.classList.add("is-presenting");
    document.documentElement.classList.add("deck-lock");
    if (viewer.requestFullscreen) {
      viewer.requestFullscreen().catch(() => {});
    }
    viewer.focus();
  }
  function exitPresent() {
    setMusic(false);
    viewer.classList.remove("is-presenting");
    document.documentElement.classList.remove("deck-lock");
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && presenting()) exitPresent();
  });
  $("#deck-present").addEventListener("click", present);
  $("#deck-exit").addEventListener("click", exitPresent);
  $("#deck-prev").addEventListener("click", () => go(current - 1));
  $("#deck-next").addEventListener("click", () => go(current + 1));

  // Keyboard
  document.addEventListener("keydown", (e) => {
    const t = e.target;
    if (t.closest && (t.closest("video") || t.closest("a"))) return;
    if (!presenting() && !viewer.contains(t) && t !== document.body) return;
    const onButton = t.tagName === "BUTTON";
    if (e.key === "ArrowRight" || e.key === "PageDown" || (e.key === " " && !onButton)) {
      e.preventDefault();
      go(current + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      go(current - 1);
    } else if (e.key === "Home") {
      go(0);
    } else if (e.key === "End") {
      go(slides.length - 1);
    } else if (e.key === "Escape" && presenting()) {
      exitPresent();
    } else if ((e.key === "f" || e.key === "F") && !presenting()) {
      present();
    }
  });

  // Swipe
  let x0 = null;
  stage.addEventListener("touchstart", (e) => { x0 = e.changedTouches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 50) go(current + (dx < 0 ? 1 : -1));
  });

  // Hide the controls while presenting and the pointer is still
  let idle;
  const wake = () => {
    viewer.classList.remove("is-idle");
    clearTimeout(idle);
    if (presenting()) idle = setTimeout(() => viewer.classList.add("is-idle"), 2500);
  };
  viewer.addEventListener("mousemove", wake);
  viewer.addEventListener("touchstart", wake, { passive: true });

  go(0);
  // Open straight into a slide: presentation.html#5
  const hash = parseInt(location.hash.slice(1), 10);
  if (hash >= 1 && hash <= slides.length) go(hash - 1);
})();
