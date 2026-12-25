(function () {
  const { site, $, el, initials, photoButton } = window.TKB;

  // About. Every photo on the page opens in the full-screen viewer (lightbox.js).
  photoButton($(".about-photo img"));
  site.about.text.forEach((p) => $(".about-paras").appendChild(el("p", "", p)));
  site.about.stats.forEach((s) => {
    const item = el("div", "stat");
    item.append(el("dt", "", s.label), el("dd", "", s.value));
    $(".stats").appendChild(item);
  });
  const photo = (src, alt) => {
    const img = el("img");
    img.loading = "lazy";
    img.alt = alt;
    img.src = src;
    return img;
  };
  site.about.festivals.forEach((f) => {
    const card = el("article", "festival");
    const kannada = el("p", "festival-kn", f.kannada);
    kannada.lang = "kn";
    const text = el("div", "festival-text");
    text.append(kannada, el("h3", "", f.name), el("p", "", f.text));
    card.append(photoButton(photo(f.photo, f.alt), {}, "festival-photo"), text);
    $(".festivals").appendChild(card);
  });

  // Recent event: a short summary; the full write-up is on its own page
  $(".event-text").appendChild(el("p", "", site.event.text[0]));

  // Photo strip: a native sideways scroller, with buttons for mouse users
  const strip = $(".moments-strip");
  const gallery = { href: `${site.event.page}#media`, text: "See all photos and videos" };
  site.moments.photos.forEach((m) => {
    const fig = el("figure");
    fig.append(photoButton(photo(m.src, m.caption), { src: m.full, link: gallery }), el("figcaption", "", m.caption));
    const li = el("li");
    li.appendChild(fig);
    strip.appendChild(li);
  });
  const more = el("li", "moments-more");
  const link = el("a", "", gallery.text);
  link.href = gallery.href;
  more.appendChild(link);
  strip.appendChild(more);
  const buttons = document.querySelectorAll(".moments-nav button");
  const updateButtons = () => {
    buttons[0].disabled = strip.scrollLeft < 8;
    buttons[1].disabled = strip.scrollLeft > strip.scrollWidth - strip.clientWidth - 8;
  };
  buttons.forEach((b) =>
    b.addEventListener("click", () => strip.scrollBy({ left: b.dataset.dir * strip.clientWidth * 0.7, behavior: "smooth" }))
  );
  strip.addEventListener("scroll", updateButtons, { passive: true });
  window.addEventListener("resize", updateButtons);
  updateButtons();

  // Committee
  const officer = (role, names) => {
    const row = el("div", "officer");
    row.appendChild(el("dt", "", role));
    names.forEach((n) => row.appendChild(el("dd", "", n)));
    $(".officers").appendChild(row);
    return row;
  };
  site.committee.officers.forEach((o) => officer(o.role, [o.name]));
  officer(site.committee.culture.title, site.committee.culture.members).classList.add("is-group");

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

  // Hero: the lamps light up on load (CSS). With a mouse, the light then follows the pointer.
  const hero = $(".hero");
  const lit = $(".hero-lit");
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const rest = { x: 58, y: 66 };
    const now = { ...rest };
    let goal = rest;
    let raf = 0;
    const step = () => {
      now.x += (goal.x - now.x) * 0.09;
      now.y += (goal.y - now.y) * 0.09;
      lit.style.setProperty("--x", `${now.x}%`);
      lit.style.setProperty("--y", `${now.y}%`);
      const moving = Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) > 0.1;
      raf = moving ? requestAnimationFrame(step) : 0;
    };
    const moveTo = (point) => {
      goal = point;
      if (!raf) raf = requestAnimationFrame(step);
    };
    hero.addEventListener("pointermove", (e) => {
      const box = lit.getBoundingClientRect();
      moveTo({ x: ((e.clientX - box.left) / box.width) * 100, y: ((e.clientY - box.top) / box.height) * 100 });
    });
    hero.addEventListener("pointerleave", () => moveTo(rest));
  }
})();
