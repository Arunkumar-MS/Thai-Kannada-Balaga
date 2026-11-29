(function () {
  const site = window.SITE;
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), site);
  const $ = (sel) => document.querySelector(sel);
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };

  // Simple text slots
  document.querySelectorAll("[data-text]").forEach((node) => {
    const value = get(node.dataset.text);
    if (value) node.textContent = value;
  });

  // About
  site.about.text.forEach((p) => $(".about-paras").appendChild(el("p", "", p)));
  site.about.stats.forEach((s) => {
    const card = el("div", "stat");
    card.appendChild(el("strong", "", s.value));
    card.appendChild(el("span", "", s.label));
    $(".stats").appendChild(card);
  });
  site.about.festivals.forEach((f) => {
    const card = el("div", "festival");
    card.appendChild(el("span", "festival-icon", f.icon));
    card.appendChild(el("h3", "", f.name));
    card.appendChild(el("p", "", f.text));
    $(".festivals").appendChild(card);
  });

  // Event status: upcoming until the day ends, then it moves to past events
  const start = new Date(site.event.iso);
  const endOfDay = new Date(start.getTime() + 18 * 3600 * 1000);
  const now = new Date();
  const isPast = now > endOfDay;
  const isToday = !isPast && now >= new Date(start.getTime() - 6 * 3600 * 1000);
  const days = Math.ceil((start - now) / 86400000);
  const status = isPast ? "Recent" : isToday ? "Today" : "Upcoming";
  $(".event-status").textContent = status;
  $(".hero-event-badge").textContent = status;
  if (!isPast) {
    const cd = $(".countdown");
    cd.textContent = isToday ? "Happening today" : days === 1 ? "Tomorrow" : `In ${days} days`;
    cd.hidden = false;
  }
  site.event.text.forEach((p) => $(".event-text").appendChild(el("p", "", p)));

  // Schedule
  site.schedule.forEach((s) => {
    const li = el("li", s.highlight ? "is-highlight" : "");
    li.appendChild(el("span", "time", s.time));
    li.appendChild(el("span", "item", s.item));
    $(".timeline").appendChild(li);
  });
  site.cultural.evening.forEach((p) => {
    const li = el("li");
    li.appendChild(el("span", "time", p.time));
    li.appendChild(el("h4", "", p.item));
    li.appendChild(el("p", "", p.by));
    $(".performances").appendChild(li);
  });

  // Sevas
  site.sevas.forEach((s) => {
    const card = el("article", "seva-card" + (s.highlight ? " is-highlight" : ""));
    card.appendChild(el("h3", "", s.name));
    const meta = el("div", "seva-meta");
    meta.appendChild(el("span", "seva-amount", s.amount || "Contribution on request"));
    meta.appendChild(el("span", "seva-time", s.time));
    card.appendChild(meta);
    card.appendChild(el("p", "", s.about));
    if (s.significance) card.appendChild(el("p", "", s.significance));
    card.appendChild(el("p", "", s.join));
    const btn = el("a", "btn btn-gold", "How to contribute");
    btn.href = "#contribute";
    card.appendChild(btn);
    $(".seva-grid").appendChild(card);
  });

  site.sponsorSevas.forEach((s) => {
    const li = el("li");
    li.appendChild(el("strong", "", s.name));
    li.appendChild(el("span", "", s.time));
    $(".sponsor-seva-list").appendChild(li);
  });

  // Committee
  const initials = (name) =>
    name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  site.committee.officers.forEach((o) => {
    const card = el("article", "officer");
    card.appendChild(el("span", "monogram", initials(o.name)));
    card.appendChild(el("p", "role", o.role));
    card.appendChild(el("h3", "", o.name));
    $(".officers").appendChild(card);
  });
  site.committee.culture.members.forEach((m) => {
    const li = el("li");
    li.appendChild(el("span", "monogram small", initials(m)));
    li.appendChild(el("span", "", m));
    $(".culture-list").appendChild(li);
  });

  // Contribute
  const reg = $(".register-link");
  if (site.contribute.registerUrl) {
    reg.href = site.contribute.registerUrl;
    reg.hidden = false;
  }
  const qrs = [
    [site.contribute.payQr, "Pay by QR", "Scan with your banking app"],
    [site.contribute.registerQr, "Register", "Scan to complete the registration form"],
  ].filter(([src]) => src);
  if (qrs.length) {
    const row = $(".qr-row");
    qrs.forEach(([src, title, hint]) => {
      const fig = el("figure", "qr");
      fig.appendChild(el("figcaption", "", title));
      const img = el("img");
      img.src = src;
      img.alt = `${title} QR code`;
      fig.appendChild(img);
      fig.appendChild(el("p", "", hint));
      row.appendChild(fig);
    });
    row.hidden = false;
  }
  document.querySelectorAll("[data-copy]").forEach((btn) =>
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(get(btn.dataset.copy));
        btn.textContent = "Copied";
        setTimeout(() => (btn.textContent = "Copy"), 1800);
      } catch (e) {}
    })
  );
  const phoneLink = (c) => {
    const a = el("a", "", `${c.name} ${c.phone}`);
    a.href = `tel:${c.tel}`;
    return a;
  };
  const inline = $(".contact-inline");
  site.contacts.forEach((c, i) => {
    if (i) inline.append(i === site.contacts.length - 1 ? " or " : ", ");
    inline.appendChild(phoneLink(c));
  });

  // Sponsors
  site.sponsors.forEach((group) => {
    const card = el("article", "sponsor-group" + (group.featured ? " is-featured" : ""));
    card.appendChild(el("h3", "", group.seva));
    const ul = el("ul");
    group.names.forEach((n) => ul.appendChild(el("li", "", n)));
    card.appendChild(ul);
    $(".sponsor-list").appendChild(card);
  });
  site.gratitude.forEach((g) => {
    const card = el("article", "gratitude-card");
    card.appendChild(el("h3", "", g.title));
    card.appendChild(el("p", "", g.text));
    if (g.people) {
      const ul = el("ul", "people");
      g.people.forEach((p) => ul.appendChild(el("li", "", p)));
      card.appendChild(ul);
    }
    $(".gratitude").appendChild(card);
  });

  // Past events (this seva joins the list once it is over)
  const past = isPast
    ? [{ when: site.event.date, name: site.event.title, text: `${site.event.venue}. ${site.event.presentedBy}.`, recent: true }, ...site.past]
    : site.past;
  past.forEach((p) => {
    const card = el("article", "past-card" + (p.recent ? " is-recent" : ""));
    card.appendChild(el("span", "when", p.when));
    card.appendChild(el("h3", "", p.name));
    card.appendChild(el("p", "", p.text));
    $(".past-grid").appendChild(card);
  });

  // Contact
  site.contacts.forEach((c) => {
    const li = el("li", "contact-card");
    li.appendChild(el("span", "monogram small", initials(c.name)));
    const info = el("div", "contact-info");
    info.appendChild(el("strong", "", c.name));
    info.appendChild(el("span", "contact-role", c.role));
    info.appendChild(el("span", "contact-phone", c.phone));
    li.appendChild(info);
    const actions = el("div", "contact-actions");
    const call = el("a", "pill", "Call");
    call.href = `tel:${c.tel}`;
    const wa = el("a", "pill pill-wa", "WhatsApp");
    wa.href = `https://wa.me/${(c.whatsapp || c.tel).replace(/\D/g, "")}`;
    wa.target = "_blank";
    wa.rel = "noopener";
    actions.append(call, wa);
    li.appendChild(actions);
    $(".contact-cards").appendChild(li);
  });
  $(".fb-link").href = site.facebook;
  $(".ig-link").href = site.instagram;
  $(".group-link").href = site.googleGroup;

  // Map and directions to the venue
  const q = encodeURIComponent(site.event.mapQuery);
  $(".map-frame").src = `https://maps.google.com/maps?q=${q}&z=16&output=embed`;
  document.querySelectorAll(".directions-link").forEach(
    (a) => (a.href = `https://www.google.com/maps/dir/?api=1&destination=${q}`)
  );

  // Hero background loop (muted). Skipped for reduced motion.
  const heroVideo = $(".hero-video");
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroVideo.src = site.hero.video;
    heroVideo.addEventListener("canplay", () => heroVideo.classList.add("is-ready"), { once: true });
  }

  // Live stream in the hero (YouTube). Hidden when no video id is set.
  const live = site.hero.live;
  if (live && live.youtubeId) {
    const id = encodeURIComponent(live.youtubeId);
    const box = $(".hero-live");
    const player = $(".hero-live-player");
    player.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3`;
    player.title = live.title || "Live stream";
    const liveStart = live.start ? new Date(live.start) : null;
    const liveEnd = liveStart && new Date(liveStart.getTime() + 6 * 3600 * 1000);
    const nowTs = new Date();
    let liveText = "Live stream";
    if (liveStart && nowTs < liveStart) liveText = `Live today · ${live.startLabel || "starts soon"}`;
    else if (liveStart && nowTs <= liveEnd) liveText = "Live now";
    $(".hero-live-text").textContent = liveText;
    $(".hero-live-link").href = `https://www.youtube.com/watch?v=${id}`;
    box.hidden = false;
  }

  // Inline film, showing a frame a few seconds in as its poster
  const inlineFilm = $(".film-inline");
  inlineFilm.src = site.hero.film + "#t=4";

  // Full film in a dialog, with sound
  const dialog = $("dialog.film");
  const dialogVideo = dialog.querySelector("video");
  document.querySelectorAll("[data-open-film]").forEach((btn) =>
    btn.addEventListener("click", () => {
      inlineFilm.pause();
      if (!dialogVideo.src) dialogVideo.src = site.hero.film;
      dialog.showModal();
      dialogVideo.currentTime = 0;
      dialogVideo.play().catch(() => {});
    })
  );
  const closeFilm = () => dialog.close();
  dialog.querySelector(".film-close").addEventListener("click", closeFilm);
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) closeFilm();
  });
  dialog.addEventListener("close", () => dialogVideo.pause());

  // Mobile nav
  const nav = $(".nav");
  const toggle = $(".nav-toggle");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".nav-links a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
  const onScroll = () => nav.classList.toggle("is-solid", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();
