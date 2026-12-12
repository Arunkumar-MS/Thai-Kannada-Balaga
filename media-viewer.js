// Videos and photos of the recent event, played on the page itself.
(function () {
  const { $, el } = window.TKB;
  const M = window.MEDIA;
  const photoUrl = (id, w) => `https://lh3.googleusercontent.com/d/${id}=w${w}`;
  const driveThumb = (id, w) => `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w${w}`;
  const photoAt = (n) => M.photos[n - 1];

  // Google sometimes refuses an image under load. Try the other address, then once more.
  function setImage(img, id, w) {
    const urls = [photoUrl(id, w), driveThumb(id, w), photoUrl(id, w)];
    let n = 0;
    const next = () => {
      if (n >= urls.length) return;
      const url = urls[n++];
      img.onerror = () => setTimeout(next, 500 * n);
      img.src = url;
    };
    next();
  }

  // ----- Photo viewer (lightbox) -----
  const dlg = $("dialog.lightbox");
  const big = $(".lightbox-img");
  const count = $(".lightbox-count");
  let list = [];
  let at = 0;

  function show() {
    const item = list[at];
    big.classList.add("is-loading");
    big.onload = () => big.classList.remove("is-loading");
    big.alt = item.alt;
    setImage(big, item.id, 1600);
    count.textContent = list.length > 1 ? `${at + 1} / ${list.length}` : "";
    dlg.classList.toggle("is-single", list.length < 2);
    // Warm the next photo so stepping forward feels instant
    if (list[at + 1]) new Image().src = photoUrl(list[at + 1].id, 1600);
  }
  function openViewer(items, i) {
    list = items;
    at = i;
    show();
    dlg.showModal();
  }
  const step = (d) => {
    if (list.length < 2) return;
    at = (at + d + list.length) % list.length;
    show();
  };
  $(".lightbox-prev").addEventListener("click", () => step(-1));
  $(".lightbox-next").addEventListener("click", () => step(1));
  $(".lightbox-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  let touchX = null;
  dlg.addEventListener("touchstart", (e) => (touchX = e.changedTouches[0].clientX), { passive: true });
  dlg.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    touchX = null;
  });
  dlg.addEventListener("close", () => {
    big.onerror = null;
    big.removeAttribute("src");
  });

  // ----- Poster -----
  const posterImg = $(".poster-btn img");
  setImage(posterImg, M.poster, 900);
  $(".poster-btn").addEventListener("click", () =>
    openViewer([{ id: M.poster, alt: posterImg.alt }], 0)
  );

  // ----- Videos: a cover image, then the player replaces it in place -----
  const playIcon = () => {
    const span = el("span", "video-play");
    span.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>';
    return span;
  };
  function embedUrl(v) {
    return v.youtubeId
      ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtubeId)}?autoplay=1&rel=0&modestbranding=1&playsinline=1`
      : `https://drive.google.com/file/d/${encodeURIComponent(v.driveId)}/preview`;
  }
  function setCover(img, v) {
    if (v.posterPhoto) return setImage(img, photoAt(v.posterPhoto), 960);
    if (v.youtubeId) img.src = `https://i.ytimg.com/vi/${encodeURIComponent(v.youtubeId)}/hqdefault.jpg`;
    else img.src = driveThumb(v.driveId, 960);
  }
  function videoCard(v, featured) {
    const fig = el("figure", "video" + (featured ? " is-featured" : ""));
    const stage = el("div", "video-stage");
    if (v.src) {
      // Hosted on the site: a normal video player
      const vid = el("video", "video-native");
      vid.controls = true;
      vid.playsInline = true;
      vid.preload = "metadata";
      vid.poster = v.poster;
      vid.src = v.src;
      vid.setAttribute("aria-label", v.title);
      stage.appendChild(vid);
      return finish(fig, stage, v, false);
    }
    if (v.driveId && !v.youtubeId) {
      // Google's embedded player is unreliable for the public (anonymous viewing limits,
      // large files), so open these in Drive. Add a `youtubeId` to play them on the page.
      const link = el("a", "video-cover");
      link.href = `https://drive.google.com/file/d/${encodeURIComponent(v.driveId)}/view`;
      link.target = "_blank";
      link.rel = "noopener";
      link.setAttribute("aria-label", `Watch ${v.title} on Google Drive`);
      const cover = el("img");
      setCover(cover, v);
      cover.alt = "";
      cover.loading = "lazy";
      cover.referrerPolicy = "no-referrer";
      link.append(cover, playIcon(), el("span", "video-badge", "Watch on Google Drive"));
      stage.appendChild(link);
      return finish(fig, stage, v, false);
    }
    const btn = el("button", "video-cover");
    btn.type = "button";
    btn.setAttribute("aria-label", `Play ${v.title}`);
    const img = el("img");
    setCover(img, v);
    img.alt = "";
    img.loading = "lazy";
    img.referrerPolicy = "no-referrer";
    btn.append(img, playIcon());
    btn.addEventListener("click", () => {
      const frame = el("iframe", "video-player");
      frame.src = embedUrl(v);
      frame.title = v.title;
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      stage.replaceChildren(frame);
    });
    stage.appendChild(btn);
    return finish(fig, stage, v, !!v.driveId);
  }
  function finish(fig, stage, v, driveFallback) {
    fig.appendChild(stage);
    const cap = el("figcaption");
    cap.appendChild(el("strong", "", v.title));
    if (v.sub) cap.appendChild(el("span", "", v.sub));
    if (driveFallback) {
      // Google's embedded player is unreliable on some phones
      const a = el("a", "video-fallback", "Not playing? Open in Google Drive");
      a.href = `https://drive.google.com/file/d/${encodeURIComponent(v.driveId)}/view`;
      a.target = "_blank";
      a.rel = "noopener";
      cap.appendChild(a);
    }
    fig.appendChild(cap);
    return fig;
  }
  $(".media-feature").appendChild(videoCard(M.highlight, true));
  M.sessions.forEach((v) => $(".sessions").appendChild(videoCard(v)));
  M.recordings.forEach((v) => $(".recordings").appendChild(videoCard(v)));

  // ----- Photo gallery: first batch now, the rest on request -----
  const all = M.photos.map((id, i) => ({ id, alt: `Photo ${i + 1} from the Durga Deepa Seva, 29 November 2026` }));
  $(".media-count").textContent = `· ${all.length} photos`;
  const grid = $(".photo-grid");
  const more = $(".photo-more");
  const FIRST = 24;
  const BATCH = 48;
  let shown = 0;
  function addPhotos(n) {
    const end = Math.min(shown + n, all.length);
    for (let i = shown; i < end; i++) {
      const b = el("button", "photo");
      b.type = "button";
      b.setAttribute("aria-label", `Open photo ${i + 1} of ${all.length}`);
      const img = el("img");
      setImage(img, all[i].id, 480);
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      img.referrerPolicy = "no-referrer";
      b.appendChild(img);
      b.addEventListener("click", () => openViewer(all, i));
      grid.appendChild(b);
    }
    shown = end;
    const left = all.length - shown;
    more.hidden = left === 0;
    more.textContent = `Show more photos (${left} left)`;
  }
  more.addEventListener("click", () => addPhotos(BATCH));
  addPhotos(FIRST);
})();
