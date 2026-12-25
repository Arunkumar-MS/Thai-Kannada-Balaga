// Full-screen photo viewer, shared by every page with photos.
//   TKB.openViewer(items, i)            open a set of photos at number i
//   TKB.photoButton(img, {...}, cls)    wrap an <img> so tapping it opens the viewer; the page's
//                                       photos form one set, in the order they are added
// An item has: src (or a Google Drive id), alt, and optionally caption, thumb (an <img> already on
// the page, shown while the large photo loads) and link { href, text }.
(function () {
  const { el } = window.TKB;
  const dlg = el("dialog", "lightbox");
  dlg.setAttribute("aria-label", "Photo viewer");
  dlg.innerHTML = `
    <div class="lightbox-view"><img class="lightbox-img" alt="" referrerpolicy="no-referrer" /></div>
    <button class="lightbox-close" type="button" aria-label="Close">&times;</button>
    <button class="lightbox-zoom" type="button" aria-label="Zoom in" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21M7.5 10.5h6" /><path class="plus" d="M10.5 7.5v6" /></svg></button>
    <button class="lightbox-nav lightbox-prev" type="button" aria-label="Previous photo">&#8249;</button>
    <button class="lightbox-nav lightbox-next" type="button" aria-label="Next photo">&#8250;</button>
    <div class="lightbox-info"><p class="lightbox-caption"></p><p><span class="lightbox-count"></span> <a class="lightbox-link"></a></p></div>`;
  document.body.appendChild(dlg);
  const $ = (sel) => dlg.querySelector(sel);
  const view = $(".lightbox-view");
  const big = $(".lightbox-img");
  const zoomBtn = $(".lightbox-zoom");
  const link = $(".lightbox-link");
  let list = [];
  let at = 0;

  // Google sometimes refuses an image under load. Try the other address, then once more.
  const driveUrls = (id, w) => {
    const photo = `https://lh3.googleusercontent.com/d/${id}=w${w}`;
    return [photo, `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w${w}`, photo];
  };
  const urlsOf = (item) => (item.id ? driveUrls(item.id, 1600) : [item.src]);
  function load(img, urls) {
    let n = 0;
    const next = () => {
      if (n >= urls.length) return;
      const url = urls[n++];
      img.onerror = () => setTimeout(next, 500 * n);
      img.src = url;
    };
    next();
  }
  const setImage = (img, id, w) => load(img, driveUrls(id, w));

  const isReady = (img) => img && img.complete && img.naturalWidth > 0;
  function put(img, isFinal) {
    big.src = img.currentSrc || img.src;
    // The stylesheet sizes the photo from its shape, so nothing jumps when the large one arrives
    big.style.setProperty("--ratio", img.naturalWidth / img.naturalHeight);
    big.style.setProperty("--natural", isFinal ? img.naturalWidth : 9999);
    big.classList.remove("is-loading");
  }

  // Zoom towards the tapped point; drag or scroll to look around
  function zoom(on, x = view.clientWidth / 2, y = view.clientHeight / 2) {
    const box = big.getBoundingClientRect();
    const fx = (x - box.left) / box.width;
    const fy = (y - box.top) / box.height;
    dlg.classList.toggle("is-zoomed", on);
    zoomBtn.setAttribute("aria-pressed", String(on));
    zoomBtn.setAttribute("aria-label", on ? "Zoom out" : "Zoom in");
    if (on) view.scrollTo(big.offsetLeft + fx * big.offsetWidth - x, big.offsetTop + fy * big.offsetHeight - y);
  }

  function show() {
    const item = list[at];
    zoom(false);
    big.alt = item.alt;
    if (isReady(item.thumb)) put(item.thumb, false);
    else big.classList.add("is-loading");
    const large = new Image();
    large.referrerPolicy = "no-referrer";
    large.onload = () => {
      if (dlg.open && list[at] === item) put(large, true);
    };
    load(large, urlsOf(item));
    $(".lightbox-caption").textContent = item.caption || "";
    $(".lightbox-count").textContent = list.length > 1 ? `${at + 1} / ${list.length}` : "";
    link.hidden = !item.link;
    if (item.link) {
      link.href = item.link.href;
      link.textContent = item.link.text;
    }
    dlg.classList.toggle("is-single", list.length < 2);
    // Warm the next photo so stepping forward feels instant
    if (list[at + 1]) new Image().src = urlsOf(list[at + 1])[0];
  }
  function openViewer(items, i) {
    list = items;
    at = i;
    const open = () => {
      dlg.showModal();
      show();
    };
    // Where the browser can, the photo grows out of its place on the page
    const from = items[i].thumb;
    if (!document.startViewTransition || !isReady(from) || matchMedia("(prefers-reduced-motion: reduce)").matches) return open();
    from.style.viewTransitionName = "photo";
    const grow = document.startViewTransition(() => {
      from.style.viewTransitionName = "";
      open();
      big.style.viewTransitionName = "photo";
      return big.decode().catch(() => {});
    });
    grow.finished.finally(() => (big.style.viewTransitionName = ""));
  }
  const step = (d) => {
    if (list.length < 2) return;
    at = (at + d + list.length) % list.length;
    show();
  };

  $(".lightbox-prev").addEventListener("click", () => step(-1));
  $(".lightbox-next").addEventListener("click", () => step(1));
  $(".lightbox-close").addEventListener("click", () => dlg.close());
  link.addEventListener("click", () => dlg.close());
  zoomBtn.addEventListener("click", () => zoom(!dlg.classList.contains("is-zoomed")));
  big.addEventListener("click", (e) => zoom(!dlg.classList.contains("is-zoomed"), e.clientX, e.clientY));
  view.addEventListener("click", (e) => {
    if (e.target === view) dlg.close();
  });
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  // Swipe to the next photo, unless the visitor is zoomed in or pinching
  let touchX = null;
  dlg.addEventListener("touchstart", (e) => {
    const pinched = window.visualViewport && window.visualViewport.scale > 1.05;
    const free = e.touches.length === 1 && !pinched && !dlg.classList.contains("is-zoomed");
    touchX = free ? e.touches[0].clientX : null;
  }, { passive: true });
  dlg.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    touchX = null;
  });
  dlg.addEventListener("close", () => big.removeAttribute("src"));

  // Photos on the page itself
  const pagePhotos = [];
  function photoButton(img, item, cls) {
    const btn = el("button", `zoomable ${cls || ""}`.trim());
    btn.type = "button";
    btn.setAttribute("aria-label", `Open photo: ${img.alt}`);
    if (img.parentNode) img.replaceWith(btn);
    btn.appendChild(img);
    const i = pagePhotos.push({ alt: img.alt, caption: img.alt, thumb: img, src: img.getAttribute("src"), ...item }) - 1;
    btn.addEventListener("click", () => openViewer(pagePhotos, i));
    return btn;
  }

  Object.assign(window.TKB, { openViewer, setImage, photoButton });
})();
